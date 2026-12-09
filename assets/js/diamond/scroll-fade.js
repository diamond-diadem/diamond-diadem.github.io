// Blocks marked .scroll-fade fade in as they scroll into view. They start
// hidden only once this script runs and sets .scroll-fade-ready on the root
// (see _custom.scss): if it never loads, nothing is left hidden.
const fadeElements = document.querySelectorAll('.scroll-fade');

if (fadeElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            root: null,
            threshold: 0.1
        }
    );

    fadeElements.forEach((el) => observer.observe(el));
    document.documentElement.classList.add('scroll-fade-ready');
}
