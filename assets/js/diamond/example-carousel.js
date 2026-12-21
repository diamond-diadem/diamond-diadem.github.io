// Turns each grid of example cards into a single row that the arrow buttons
// slide. The scrollbar is hidden, but touch, trackpad and Tab still scroll
// the row, since focusing a card brings it into view. The grid, and every
// card with it, stays in view until this script runs (see _docs-landing.scss).
(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const setUp = (carousel) => {
        const track = carousel.querySelector('.example-grid');
        const buttons = [...carousel.querySelectorAll('[data-carousel-step]')];
        const [previous, next] = buttons;

        // Sub-pixel widths leave a remainder of a pixel at the far end
        const update = () => {
            const atStart = track.scrollLeft <= 1;
            const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
            carousel.toggleAttribute('data-at-start', atStart);
            carousel.toggleAttribute('data-at-end', atEnd);

            // A button disabled under focus would drop it to the page body
            const focused = buttons.find((button) => button === document.activeElement);
            previous.disabled = atStart;
            next.disabled = atEnd;
            if (focused?.disabled) buttons.find((button) => !button.disabled)?.focus();
        };

        // One step shows the cards hidden on that side, keeping the edge card
        // half-seen before as a landmark; snapping aligns the first card
        const slide = (direction) => {
            track.scrollBy({
                left: direction * track.clientWidth * 0.85,
                behavior: reducedMotion.matches ? 'instant' : 'smooth',
            });
        };

        for (const button of buttons) {
            button.hidden = false;
            button.addEventListener('click', () => slide(Number(button.dataset.carouselStep)));
        }
        track.addEventListener('scroll', update, { passive: true });
        new ResizeObserver(update).observe(track);
        carousel.classList.add('example-carousel--ready');
        update();
    };

    if (!('ResizeObserver' in window)) return;
    document.querySelectorAll('[data-example-carousel]').forEach(setUp);
})();
