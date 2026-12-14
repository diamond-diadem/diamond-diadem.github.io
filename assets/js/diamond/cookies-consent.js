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

    // 13 months of 30.44 days
    const GA_COOKIE_LIFETIME_SECONDS = 13 * 30.44 * 24 * 60 * 60;

    // The CNIL recommends asking again after about 6 months, whatever the
    // answer was, so a choice made in the banner or the preferences dialog
    // is dated and forgotten once it is older. A video's own Accept/Decline
    // keeps an existing date, so it never extends the analytics choice made
    // with it; it dates a first choice only, which would otherwise be
    // forgotten at the next page.
    const CHOICE_LIFETIME_MS = 6 * 30.44 * 24 * 60 * 60 * 1000;
    const CHOICE_DATE_KEY = 'consentRecordedAt';

    function forgetExpiredChoices() {
        const hasChoice = ['analyticsConsent', 'youtubeConsent'].some((key) => localStorage.getItem(key) !== null);
        if (!hasChoice) return;

        // A choice recorded before dates were kept counts as expired
        const recordedAt = Number(localStorage.getItem(CHOICE_DATE_KEY));
        if (recordedAt && Date.now() - recordedAt < CHOICE_LIFETIME_MS) return;

        ['analyticsConsent', 'youtubeConsent', CHOICE_DATE_KEY].forEach((key) => localStorage.removeItem(key));
        stopGoogleAnalytics();
    }

    function dateChoice() {
        localStorage.setItem(CHOICE_DATE_KEY, String(Date.now()));
    }

    function dateFirstChoice() {
        if (!localStorage.getItem(CHOICE_DATE_KEY)) dateChoice();
    }

    forgetExpiredChoices();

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
            cookie_domain: window.location.hostname,
            // The CNIL caps audience cookies at 13 months; Google's default is 2 years.
            cookie_expires: GA_COOKIE_LIFETIME_SECONDS
        });
    }

    // Withdrawing consent must take effect at once (GDPR art. 7(3)): the
    // opt-out flag silences a tag already loaded in this page, and the
    // cookies it set are erased rather than left to expire.
    function stopGoogleAnalytics() {
        const gaId = window.analyticsSettings?.gaId;
        if (gaId) window[`ga-disable-${gaId}`] = true;

        document.cookie.split(';')
            .map((cookie) => cookie.split('=')[0].trim())
            .filter((name) => name === '_ga' || name.startsWith('_ga_'))
            .forEach((name) => {
                [window.location.hostname, ''].forEach((domain) => {
                    const domainAttribute = domain ? `; domain=${domain}` : '';
                    document.cookie = `${name}=; max-age=0; path=/${domainAttribute}`;
                });
            });
    }

    function recordAnalyticsChoice(allowed) {
        localStorage.setItem('analyticsConsent', allowed ? 'true' : 'false');
        if (allowed) {
            loadGoogleAnalytics();
        } else {
            stopGoogleAnalytics();
        }
    }

    // The switches show the choice already recorded, so that a visitor coming
    // back through "Cookie preferences" sees what they agreed to; with no
    // choice yet they stay off, as a pre-ticked box is not consent.
    function openPreferences() {
        const form = document.getElementById('cookie-preferences');
        if (form) {
            form.analyticsConsent.checked = localStorage.getItem('analyticsConsent') === 'true';
            form.youtubeConsent.checked = localStorage.getItem('youtubeConsent') === 'true';
        }
        openDialog(popupCustomization);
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
        recordAnalyticsChoice(true);
        localStorage.setItem('youtubeConsent', 'true');
        dateChoice();
        hideCookieBanner();
        initializePlaceholders();
    });

    declineAllButton?.addEventListener('click', () => {
        recordAnalyticsChoice(false);
        localStorage.setItem('youtubeConsent', 'false');
        dateChoice();
        hideCookieBanner();
    });

    customizeButton?.addEventListener('click', openPreferences);

    // "Cookie preferences" in the footer and in the privacy policy
    document.querySelectorAll('.open-cookie-preferences').forEach((button) => {
        button.addEventListener('click', openPreferences);
    });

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

        recordAnalyticsChoice(analyticsConsent);
        localStorage.setItem('youtubeConsent', youtubeConsent ? 'true' : 'false');
        dateChoice();

        closeDialog(popupCustomization);
        hideCookieBanner();

        if (youtubeConsent) initializePlaceholders();
    });

    // Actions sur le popup pour cliquer sur la vidéo (popupOverlay)
    acceptPopupButton?.addEventListener('click', () => {
        localStorage.setItem('youtubeConsent', 'true');
        dateFirstChoice();
        closeDialog(popupOverlay);
        initializePlaceholders();
    });

    declinePopupButton?.addEventListener('click', () => {
        localStorage.setItem('youtubeConsent', 'false');
        dateFirstChoice();
        closeDialog(popupOverlay);
    });

    closePopupButton?.addEventListener('click', () => closeDialog(popupOverlay));

    // Initialisation
    if (hasAnalyticsConsented) loadGoogleAnalytics();
    initializePlaceholders();
    showCookieBanner();
});
