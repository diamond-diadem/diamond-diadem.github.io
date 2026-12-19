/*!
 * Popups of the home page diagrams (home/schema-tip.html): an item of a
 * diagram opens a short explanation with links to the pages that go further.
 *
 * They are native popovers: the browser lays them over the page and closes
 * them on Escape or a click elsewhere. CSS places them beside their item.
 * Without this script, or where popovers are unknown, the item's link shows
 * its popup through :target.
 *
 * A glow also runs along the border of each clickable item in turn, when its
 * diagram comes into view and from time to time after that, until a popup
 * has been opened: by then the visitor knows.
 */

(() => {
    'use strict';

    const ANCHOR_NAME = '--schema-tip';
    const GLOW_INTERVAL = 18000;
    const GLOW_CLASS = 'is-glowing';

    const triggers = [...document.querySelectorAll('[data-schema-tip]')];

    if (triggers.length === 0 || !('popover' in HTMLElement.prototype)) {
        return;
    }

    const tipOf = (trigger) => document.getElementById(trigger.dataset.schemaTip);
    const stopGlowing = startGlowing();

    triggers.forEach(setUpTrigger);
    openSharedTip();

    function setUpTrigger(trigger) {
        const tip = tipOf(trigger);
        // A press on the item closes its open popup before the click arrives
        let wasOpen = false;

        trigger.setAttribute('role', 'button');
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.addEventListener('pointerdown', () => {
            wasOpen = tip.matches(':popover-open');
        });
        trigger.addEventListener('click', (event) => {
            event.preventDefault();
            if (!wasOpen) {
                open(trigger);
            }
            wasOpen = false;
        });
        // Buttons answer to Space, links do not
        trigger.addEventListener('keydown', (event) => {
            if (event.key === ' ') {
                event.preventDefault();
                trigger.click();
            }
        });
        setUpTip(tip, trigger);
    }

    function open(trigger) {
        const tip = tipOf(trigger);

        if (tip.matches(':popover-open')) {
            return;
        }
        releaseAnchors();
        trigger.style.anchorName = ANCHOR_NAME;
        trigger.setAttribute('aria-expanded', 'true');
        // Safari does not focus a clicked link, and the popover gives the
        // focus back to whatever had it
        trigger.focus({ preventScroll: true });
        tip.showPopover();
        tip.focus({ preventScroll: true });
        stopGlowing();
    }

    function releaseAnchors() {
        triggers.forEach((trigger) => trigger.style.removeProperty('anchor-name'));
    }

    function setUpTip(tip, trigger) {
        // Takes over from the :target fallback
        tip.dataset.enhanced = '';
        tip.querySelector('[data-schema-tip-close]').addEventListener('click', (event) => {
            event.preventDefault();
            tip.hidePopover();
        });
        tip.addEventListener('toggle', (event) => {
            if (event.newState === 'closed') {
                trigger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    function openSharedTip() {
        const trigger = triggers.find((item) => item.hash === window.location.hash);

        if (trigger) {
            trigger.scrollIntoView({ block: 'center', behavior: 'instant' });
            open(trigger);
        }
    }

    /**
     * @returns {Function} Ends the glow for good.
     */
    function startGlowing() {
        if (!('IntersectionObserver' in window)) {
            return () => {};
        }

        const timers = new Map();
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(({ target, isIntersecting }) => {
                window.clearInterval(timers.get(target));
                if (isIntersecting) {
                    glow(target);
                    timers.set(target, window.setInterval(glow, GLOW_INTERVAL, target));
                }
            });
        }, { threshold: 0.6 });

        document.querySelectorAll('[data-schema]').forEach((schema) => {
            schema.querySelectorAll('[data-schema-tip]').forEach((trigger, index) => {
                trigger.style.setProperty('--glow-order', index);
            });
            observer.observe(schema);
        });

        return () => {
            observer.disconnect();
            timers.forEach((timer) => window.clearInterval(timer));
        };
    }

    function glow(schema) {
        schema.classList.remove(GLOW_CLASS);
        // Reading the layout makes the browser start the animation over
        void schema.offsetWidth;
        schema.classList.add(GLOW_CLASS);
    }
})();
