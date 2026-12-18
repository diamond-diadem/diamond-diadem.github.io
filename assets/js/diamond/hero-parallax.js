/*!
 * Hero parallax: the mountains behind the home hero drift a few pixels with
 * the mouse, the near ones more than the far ones, which gives the scene its
 * depth. The shift itself is in _home.scss; without this script, on touch
 * screens and under prefers-reduced-motion the scene simply stays still.
 */

(() => {
    'use strict';

    const hero = document.querySelector('.home-hero');
    const motionAllowed = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');

    if (!hero) {
        return;
    }

    let pendingFrame = null;
    let pointerX = 0;

    // From -0.5 at the left edge of the screen to 0.5 at the right one
    function shiftScene() {
        pendingFrame = null;
        hero.style.setProperty('--home-scene-shift', (pointerX / window.innerWidth - 0.5).toFixed(3));
    }

    hero.addEventListener('pointermove', (event) => {
        if (!motionAllowed.matches) {
            return;
        }

        pointerX = event.clientX;
        // Pointer events outpace the screen: one update per frame is enough
        pendingFrame = pendingFrame || window.requestAnimationFrame(shiftScene);
    });
})();
