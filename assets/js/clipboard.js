import Clipboard from 'clipboard';

// The name comes from the registry path, not the local .sif file, so that both
// tools and multi-line commands report a code the same way.
const IMAGE_PULL = /^(apptainer|docker) pull [^]*?\/apptainer-singularity-projects\/([\w-]+)/m;

function trackImagePull(codeBlock) {
    const command = codeBlock.querySelector('pre')?.textContent ?? '';
    const match = command.match(IMAGE_PULL);
    if (!match) return;

    const [, tool, image] = match;
    const eventName = `copy_${tool}_pull`;
    // gtag only exists once the visitor accepts analytics cookies.
    window.gtag?.('event', eventName, {
        event_category: 'copy',
        event_label: image,
        send_to: window.analyticsSettings?.gaId || undefined
    });
    window.umami?.track(eventName, { code: image });
}

(() => {
    'use strict';

    var cb = document.getElementsByClassName('highlight');

    for (var i = 0; i < cb.length; ++i) {
        var element = cb[i];
        element.insertAdjacentHTML(
            'afterbegin',
            '<div class="copy"><button title="Copy to clipboard" class="btn-copy" aria-label="Clipboard button"><div></div></button></div>'
        );
    }

    var clipboard = new Clipboard('.btn-copy', {
        target: function (trigger) {
            return trigger.parentNode.nextElementSibling;
        }
    });

    clipboard.on('success', function (e) {
        const codeBlock = e.trigger.closest('.highlight');
        if (codeBlock) trackImagePull(codeBlock);
        e.clearSelection();
    });

    clipboard.on('error', function (e) {
        console.error('Action:', e.action);
        console.error('Trigger:', e.trigger);
    });
})();
