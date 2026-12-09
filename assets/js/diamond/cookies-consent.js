// cookies-consent-final.js

document.addEventListener('DOMContentLoaded', function () {
    // Elements
    const popupOverlay = document.querySelector('.popup-overlay');
    const popupCustomization = document.querySelector('.popup-customization-overlay');
    const cookieBanner = document.querySelector('.cookie-banner');

    // Buttons
    const closeBannerButton = cookieBanner?.querySelector('.close-banner');
    const acceptAllButton = document.querySelector('.accept-all');
    const declineAllButton = document.querySelector('.decline-all');
    const customizeButton = document.querySelector('.customize');
    const acceptPopupButton = popupOverlay?.querySelector('.accept');
    const declinePopupButton = popupOverlay?.querySelector('.decline');
    const closePopupButton = popupOverlay?.querySelector('.close-popup');
    const validatePreferencesButton = document.querySelector('.validate-preferences');
    const cancelPreferencesButton = document.querySelector('.cancel-preferences');
    const closePopupCustomizationButton = document.querySelector('.close-popup-customization');

    // Consent status
    const hasYouTubeConsented = localStorage.getItem('youtubeConsent') === 'true';
    const hasYouTubeRefused = localStorage.getItem('youtubeConsent') === 'false';
    const hasAnalyticsConsented = localStorage.getItem('analyticsConsent') === 'true';

    // Functions

    // The dialogs are modal: focus moves into them on opening, goes back to
    // whatever opened them on closing, and Escape or a click on the veil
    // around them closes them.
    let dialogOpener = null;

    function openDialog(overlay) {
        if (!overlay) return;
        dialogOpener = document.activeElement;
        overlay.hidden = false;
        overlay.querySelector('input, button')?.focus();
    }

    function closeDialog(overlay) {
        if (!overlay || overlay.hidden) return;
        overlay.hidden = true;
        if (dialogOpener?.isConnected) dialogOpener.focus();
        dialogOpener = null;
    }

    // While the banner floats over the bottom of the page, the scroll padding
    // matches the room it takes, so the browser scrolls whatever gets focus
    // above it instead of leaving it hidden underneath. The observer also
    // sees the banner open its details, and close (its size drops to zero).
    function reserveRoomForBanner() {
        const room = cookieBanner.hidden ? 0 : window.innerHeight - cookieBanner.getBoundingClientRect().top;
        document.documentElement.style.scrollPaddingBottom = room > 0 ? `${room}px` : '';
    }

    if (cookieBanner && 'ResizeObserver' in window) {
        new ResizeObserver(reserveRoomForBanner).observe(cookieBanner);
    }

    function hideCookieBanner() {
        if (cookieBanner) cookieBanner.hidden = true;
    }

    [popupOverlay, popupCustomization].forEach((overlay) => {
        overlay?.addEventListener('click', (event) => {
            if (event.target === overlay) closeDialog(overlay);
        });
    });

    function openOverlay() {
        return [popupCustomization, popupOverlay].find((overlay) => overlay && !overlay.hidden);
    }

    // Tab and Shift+Tab go round the dialog instead of onto the page under its veil
    function keepFocusInside(event, overlay) {
        const focusables = overlay.querySelectorAll('a[href], button, input');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement;

        if (!overlay.contains(current) || (event.shiftKey ? current === first : current === last)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
        }
    }

    document.addEventListener('keydown', (event) => {
        const overlay = openOverlay();
        if (!overlay) return;
        if (event.key === 'Escape') closeDialog(overlay);
        if (event.key === 'Tab') keepFocusInside(event, overlay);
    });
    function loadYouTubeVideo(container, videoId, siteLanguage) {
        if (container.querySelector('iframe')) return;

        container.innerHTML = `
      <iframe
        class="tuto-video"
        src="https://www.youtube-nocookie.com/embed/${videoId}?hl=${siteLanguage}&cc_lang_pref=${siteLanguage}&cc_load_policy=1"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
      </iframe>
    `;
    }

    function loadGoogleAnalytics() {
        if (window.gtagLoaded) return;
        if (!window.analyticsSettings?.enabled || !window.analyticsSettings?.gaId) return;

        window.gtagLoaded = true;

        const script = document.createElement('script');
        script.src = `https://www.googletagmanager.com/gtag/js?id=${window.analyticsSettings.gaId}`;
        script.async = true;
        document.head.appendChild(script);

        window.dataLayer = window.dataLayer || [];
        function gtag() {
            dataLayer.push(arguments);
        }
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', window.analyticsSettings.gaId, {
            // GitHub Pages runs on a public suffix; pin the cookie domain to the current host.
            cookie_domain: window.location.hostname
        });
    }

    function adjustFontSize(placeholder) {
        if (!placeholder) return;

        const button = placeholder.querySelector('.popup-button');
        if (button) {
            const containerWidth = placeholder.offsetWidth;
            const fontSize = Math.max(containerWidth * 0.04, 14);
            button.style.fontSize = `${fontSize}px`;
            button.style.padding = `${fontSize * 0.4}px ${fontSize * 0.8}px`;
        }
    }

    function getVideoContainers() {
        return document.querySelectorAll('.youtube-video');
    }

    function resizePlaceholders() {
        getVideoContainers().forEach((container) => {
            adjustFontSize(container.querySelector('.youtube-placeholder'));
        });
    }

    function initializePlaceholders() {
        getVideoContainers().forEach((container) => {
            const videoId = container.getAttribute('data-video-id');
            const language = container.getAttribute('language') || 'en';
            const placeholder = container.querySelector('.youtube-placeholder');
            const popupButton = placeholder?.querySelector('.popup-button');

            adjustFontSize(placeholder);

            if (localStorage.getItem('youtubeConsent') === 'true') {
                loadYouTubeVideo(container, videoId, language);
            } else if (popupButton && popupButton.dataset.consentBound !== 'true') {
                popupButton.addEventListener('click', () => openDialog(popupOverlay));
                popupButton.dataset.consentBound = 'true';
            }
        });
    }

    function showCookieBanner() {
        if (cookieBanner && !hasYouTubeConsented && !hasYouTubeRefused) {
            cookieBanner.hidden = false;
        }
    }

    window.addEventListener('resize', resizePlaceholders);

    // Actions sur la bannière
    acceptAllButton?.addEventListener('click', () => {
        localStorage.setItem('analyticsConsent', 'true');
        localStorage.setItem('youtubeConsent', 'true');
        hideCookieBanner();
        loadGoogleAnalytics();
        initializePlaceholders();
    });

    declineAllButton?.addEventListener('click', () => {
        localStorage.setItem('analyticsConsent', 'false');
        localStorage.setItem('youtubeConsent', 'false');
        hideCookieBanner();
    });

    customizeButton?.addEventListener('click', () => openDialog(popupCustomization));

    closeBannerButton?.addEventListener('click', hideCookieBanner);

    // Recorded like the banner's own button: the label promises a refusal
    cancelPreferencesButton?.addEventListener('click', () => {
        declineAllButton?.click();
        closeDialog(popupCustomization);
    });

    closePopupCustomizationButton?.addEventListener('click', () => closeDialog(popupCustomization));

    validatePreferencesButton?.addEventListener('click', (e) => {
        e.preventDefault();
        const form = document.getElementById('cookie-preferences');
        const analyticsConsent = form.analyticsConsent.checked;
        const youtubeConsent = form.youtubeConsent.checked;

        localStorage.setItem('analyticsConsent', analyticsConsent ? 'true' : 'false');
        localStorage.setItem('youtubeConsent', youtubeConsent ? 'true' : 'false');

        closeDialog(popupCustomization);
        hideCookieBanner();

        if (analyticsConsent) loadGoogleAnalytics();
        if (youtubeConsent) initializePlaceholders();
    });

    // Actions sur le popup pour cliquer sur la vidéo (popupOverlay)
    acceptPopupButton?.addEventListener('click', () => {
        localStorage.setItem('youtubeConsent', 'true');
        closeDialog(popupOverlay);
        initializePlaceholders();
    });

    declinePopupButton?.addEventListener('click', () => {
        localStorage.setItem('youtubeConsent', 'false');
        closeDialog(popupOverlay);
    });

    closePopupButton?.addEventListener('click', () => closeDialog(popupOverlay));

    // Initialisation
    if (hasAnalyticsConsented) loadGoogleAnalytics();
    initializePlaceholders();
    showCookieBanner();
});
