/*!
 * Home dock: once the hero's shortcuts scroll off the top of the screen, their
 * icons fly to a dock at its edge, and back when the visitor returns. The look
 * is in _home-dock.scss; without this script the dock stays hidden. Under
 * prefers-reduced-motion the icons change place without flying.
 */

(() => {
    'use strict';

    const FLIGHT_MS = 800;
    // Between one icon's departure and the next
    const STAGGER_MS = 45;
    const FLIGHT_STEPS = 32;
    // The shortcuts leave while a sliver of them still shows, so the eye
    // catches the departure
    const DEPARTURE_LINE_PX = 16;

    const dock = document.querySelector('.home-dock');
    const shortcuts = document.querySelector('.home-shortcuts');

    if (!dock || !shortcuts) {
        return;
    }

    const landingArea = shortcuts.closest('.home-hero__services');
    const lastShortcut = shortcuts.lastElementChild;
    const shortcutIcons = [...shortcuts.querySelectorAll('.home-shortcut__icon')];
    const shortcutLinks = [...shortcuts.querySelectorAll('.home-shortcut__link')];
    const dockIcons = [...dock.querySelectorAll('.home-dock__icon')];
    const dockLinks = [...dock.querySelectorAll('.home-dock__link')];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let docked = false;
    let flights = [];
    let pendingFrame = null;

    // Share of the way covered at time t, both from 0 to 1. Sideways the icon
    // glides to a stop; vertically it is slower to start and settles like a
    // spring. The difference between the two bends the path into an arc.
    function glide(t) {
        return 1 - (1 + 9 * t) * Math.exp(-9 * t);
    }

    function spring(t) {
        return 1 - Math.exp(-7 * t) * (Math.cos(6 * t) + (7 / 6) * Math.sin(6 * t));
    }

    function flightPath(from, to) {
        const scale = from.width / to.width;
        // An icon left far above the screen would cross it too fast to be seen
        const startTop = Math.min(Math.max(from.top, -from.height), window.innerHeight);
        const offsetX = from.left + from.width / 2 - (to.left + to.width / 2);
        const offsetY = startTop + from.height / 2 - (to.top + to.height / 2);

        return Array.from({ length: FLIGHT_STEPS + 1 }, (_, step) => {
            const t = step / FLIGHT_STEPS;

            if (t === 1) {
                return { transform: 'none' };
            }

            const x = offsetX * (1 - glide(t));
            const y = offsetY * (1 - spring(t));
            return { transform: `translate(${x}px, ${y}px) scale(${1 + (scale - 1) * (1 - glide(t))})` };
        });
    }

    // Animates the icons of the place they reach, starting from where the
    // others were: the page may keep scrolling, they still land exactly
    function fly(departures, icons) {
        flights.forEach((flight) => flight.cancel());
        flights = icons.map((icon, index) =>
            icon.animate(flightPath(departures[index], icon.getBoundingClientRect()), {
                duration: FLIGHT_MS,
                delay: index * STAGGER_MS,
                fill: 'backwards',
            })
        );

        const lastFlight = flights[flights.length - 1];
        lastFlight.onfinish = () => landingArea.classList.remove('is-landing');
    }

    function setDocked(nextDocked, { animated }) {
        const [leaving, reaching] = nextDocked ? [shortcutIcons, dockIcons] : [dockIcons, shortcutIcons];
        // Read before any change: mid-flight icons turn back from where they are
        const departures = leaving.map((icon) => icon.getBoundingClientRect());
        const focusedIndex = dockLinks.indexOf(document.activeElement);

        docked = nextDocked;
        dock.classList.toggle('is-docked', docked);
        shortcuts.classList.toggle('is-docked', docked);
        landingArea.classList.toggle('is-landing', !docked);

        // The dock is about to hide: keyboard focus follows its icon
        if (!docked && focusedIndex !== -1) {
            shortcutLinks[focusedIndex].focus({ preventScroll: true });
        }

        if (animated && !reducedMotion.matches && 'animate' in Element.prototype) {
            fly(departures, reaching);
        } else {
            landingArea.classList.remove('is-landing');
        }
    }

    function markCurrentSection() {
        const middle = window.innerHeight / 2;

        dockLinks.forEach((link) => {
            const section = document.getElementById(link.dataset.homeSection);
            const bounds = section && section.getBoundingClientRect();
            link.classList.toggle('is-current', Boolean(bounds) && bounds.top <= middle && bounds.bottom > middle);
        });
    }

    function update({ animated }) {
        const passed = lastShortcut.getBoundingClientRect().top < DEPARTURE_LINE_PX;

        if (passed !== docked) {
            setDocked(passed, { animated });
        }

        markCurrentSection();
    }

    function scheduleUpdate() {
        pendingFrame =
            pendingFrame ||
            window.requestAnimationFrame(() => {
                pendingFrame = null;
                update({ animated: true });
            });
    }

    dock.hidden = false;
    // A page reloaded halfway down opens with its dock in place
    update({ animated: false });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
})();
