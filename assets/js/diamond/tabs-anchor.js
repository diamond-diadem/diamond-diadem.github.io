// Keeps the clicked tab where it is under the pointer. The tab groups of a
// page are synced (doks-core's tabs.js): choosing "Docker" in one switches
// every group, and Docker and Apptainer panes differ in height. The groups
// above the clicked one change the height of everything over it, so the text
// the reader was following jumped. Scrolling by the shift of the clicked tab
// restores its place; the groups below it never move it.
//
// Runs for a short while, not once: Bootstrap's fade can change the panes
// after the click has been handled. Any scroll the reader makes, with wheel,
// touch or keys, ends it at once so it never fights them.
(() => {
    const SETTLE_MS = 400;
    let following = 0;

    const stopFollowing = () => {
        following += 1;
    };

    document.addEventListener(
        'click',
        (event) => {
            const tab = event.target.closest?.('[data-toggle-tab]');
            if (!tab) return;

            const token = (following += 1);
            const startedAt = performance.now();
            const top = tab.getBoundingClientRect().top;

            const follow = () => {
                if (token !== following) return;
                const shift = tab.getBoundingClientRect().top - top;
                if (shift) window.scrollBy({ top: shift, behavior: 'instant' });
                if (performance.now() - startedAt < SETTLE_MS) requestAnimationFrame(follow);
            };
            requestAnimationFrame(follow);
        },
        true,
    );

    for (const type of ['wheel', 'touchmove', 'keydown']) {
        window.addEventListener(type, stopFollowing, { passive: true });
    }
})();
