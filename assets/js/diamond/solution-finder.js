/*!
 * Solution finder: the dialog of the home page (home/finder.html) that leads
 * from a need to the page answering it. Typing replaces the buttons with
 * the best matches (solution-finder-match.js); Enter opens the first one.
 *
 * It is a native <dialog>: the browser keeps focus inside, closes it on
 * Escape and gives focus back to the button. Without this script, or where
 * dialogs are unknown, the button's link shows it through :target.
 */

import { bestMatches, finderEntry, meaningfulWords } from './solution-finder-match.js';

(() => {
    'use strict';

    const dialog = document.getElementById('solution-finder');

    if (!dialog || typeof dialog.showModal !== 'function') {
        return;
    }

    const find = (name) => dialog.querySelector(`[data-finder-${name}]`);
    const input = dialog.querySelector('#solution-finder-query');
    const body = find('body');
    const needs = find('needs');
    const results = find('results');
    const list = find('list');
    const empty = find('empty');
    const status = find('status');
    const items = [...list.children];
    const entries = items.map((item) => finderEntry(
        item.querySelector('[data-finder-title]').textContent,
        item.dataset.labels,
        `${item.querySelector('[data-finder-text]').textContent} ${item.dataset.words}`,
    ));
    const pluralRules = new Intl.PluralRules(document.documentElement.lang || 'en');
    const hash = `#${dialog.id}`;

    // Takes over from the :target fallback
    dialog.dataset.enhanced = '';

    function open() {
        if (dialog.open) {
            return;
        }
        dialog.showModal();
        // On a touch screen focusing the field would raise the keyboard over
        // the buttons
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            input.focus();
            input.select();
        } else {
            dialog.querySelector('.solution-finder__title').focus();
        }
    }

    function showMatches(matches) {
        const shown = new Set(matches);
        items.forEach((item, index) => {
            item.hidden = !shown.has(index);
            item.classList.toggle('is-first', index === matches[0]);
        });
        // The nodes move, so keyboard and reading order follow the ranking
        matches.forEach((index) => list.append(items[index]));
        empty.hidden = matches.length > 0;
        status.textContent = matches.length === 0 ? empty.textContent : countText(matches.length);
    }

    function countText(count) {
        const template = pluralRules.select(count) === 'one' ? status.dataset.countOne : status.dataset.countOther;
        return template.replace('{count}', String(count));
    }

    function update() {
        const query = input.value.trim();
        // "How do I" says nothing yet: the buttons are the better help
        const isSearching = meaningfulWords(query).length > 0;

        needs.hidden = isSearching;
        results.hidden = !isSearching;
        body.scrollTop = 0;
        if (isSearching) {
            find('query').textContent = query;
            showMatches(bestMatches(entries, query));
        } else {
            status.textContent = '';
        }
    }

    function visibleLinks() {
        return [...list.querySelectorAll('.finder-result:not([hidden]) .finder-result__link')];
    }

    function openFirstResult(event) {
        event.preventDefault();
        if (!results.hidden) {
            visibleLinks()[0]?.click();
        }
    }

    function clearOnEscape(event) {
        if (event.key === 'Escape' && input.value) {
            event.preventDefault();
            input.value = '';
            update();
        }
    }

    // Arrows go through the field and the suggestions, as in the site search
    function moveWithArrows(event) {
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (!step || results.hidden) {
            return;
        }
        const stops = [input, ...visibleLinks()];
        const current = stops.indexOf(document.activeElement);
        if (current === -1) {
            return;
        }
        event.preventDefault();
        stops[(current + step + stops.length) % stops.length].focus();
    }

    // The dialog must be gone first: it would cover the search modal
    function searchWholeSite() {
        const query = input.value.trim();
        dialog.addEventListener('close', () => {
            document.dispatchEvent(new CustomEvent('site-search', { detail: { query } }));
        }, { once: true });
        dialog.close();
    }

    // The contact form starts from these words (contact-form.js)
    function handQueryToContactForm() {
        try {
            if (input.value.trim()) {
                window.sessionStorage.setItem('solutionFinderQuery', input.value.trim());
            } else {
                window.sessionStorage.removeItem('solutionFinderQuery');
            }
        } catch {
            // Storage is blocked: the form starts empty
        }
    }

    document.querySelectorAll(`a[href="${hash}"]`).forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            open();
        });
    });
    find('close').addEventListener('click', (event) => {
        event.preventDefault();
        dialog.close();
    });
    // The panel fills the dialog, so only its backdrop is the dialog itself
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
    dialog.addEventListener('keydown', moveWithArrows);
    input.addEventListener('input', update);
    input.addEventListener('keydown', clearOnEscape);
    find('form').addEventListener('submit', openFirstResult);
    find('site-search').addEventListener('click', searchWholeSite);
    find('help').addEventListener('click', handQueryToContactForm);
    // Ctrl+K opens the site search, which the dialog would cover
    document.addEventListener('show.bs.modal', () => dialog.close());

    // A query the browser restored on going back
    if (input.value) {
        update();
    }
    // A shared link to the finder
    if (window.location.hash === hash) {
        open();
    }
})();
