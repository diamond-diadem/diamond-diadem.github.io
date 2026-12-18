/*!
 * Search modal for Bootstrap based Thulite sites
 * Copyright 2021-2024 Thulite
 * Licensed under the MIT License
 */

import { Modal } from 'bootstrap';

(() => {
    'use strict';

    const searchModal = document.getElementById('searchModal');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('query');
    const searchResults = document.getElementById('searchResults');

    if (!searchModal || !searchForm || !searchInput || !searchResults) {
        return;
    }

    const flexSearchModal = new Modal(searchModal, {
        focus: true
    });

    // One button per place search is offered: desktop bar, mobile bar, menu drawer
    document.querySelectorAll('[data-search-toggle]').forEach((toggle) => {
        toggle.addEventListener('click', showModalOnClick);
    });

    function showModalOnClick() {
        flexSearchModal.toggle();
        triggerSearchRefresh();
    }

    // Another search of the page hands its words over (solution-finder.js)
    document.addEventListener('site-search', (event) => {
        searchModal.addEventListener(
            'shown.bs.modal',
            () => {
                searchInput.value = event.detail.query;
                triggerSearchRefresh();
            },
            { once: true }
        );
        flexSearchModal.show();
    });

    function triggerSearchRefresh() {
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    }

    document.addEventListener('keydown', onKeyDownHandler);

    function onKeyDownHandler(event) {
        if (event.ctrlKey && event.key === 'k') {
            event.preventDefault();
            flexSearchModal.show();
            searchForm.reset();
            searchResults.textContent = '';
            triggerSearchRefresh();
        }

        if (event.key === 'Escape') {
            searchForm.reset();
            searchResults.textContent = '';
            if (searchResultSelected) {
                removeClass(searchResultSelected, 'selected');
                index = -1;
            }
            document.querySelector('.search-no-results').classList.add('d-none');
            triggerSearchRefresh();
        }
    }

    document.addEventListener('click', function (event) {
        const modalElement = searchModal.contains(event.target);
        if (!modalElement) {
            searchForm.reset();
            searchResults.textContent = '';
            document.querySelector('.search-no-results').classList.add('d-none');
            triggerSearchRefresh();
        }

        if (searchResultSelected) {
            removeClass(searchResultSelected, 'selected');
            index = -1;
        }
    });

    // Bootstrap gives focus back only to data-bs-toggle triggers, and these
    // buttons and Ctrl+K open the modal from script
    let opener = null;

    searchModal.addEventListener('show.bs.modal', () => {
        opener = document.activeElement;
    });

    searchModal.addEventListener('hidden.bs.modal', () => {
        opener?.focus();
        opener = null;
    });

    searchModal.addEventListener('shown.bs.modal', () => {
        searchInput.focus();
        triggerSearchRefresh();
    });

    let searchResultSelected;
    let index = -1;

    document.addEventListener(
        'keydown',
        function (event) {
            const articles = searchResults.getElementsByTagName('article');
            const len = articles.length - 1;

            if (len < 0) {
                if (searchResultSelected) {
                    removeClass(searchResultSelected, 'selected');
                    searchResultSelected = undefined;
                    index = -1;
                }
                return;
            }

            if (event.key === 'ArrowDown') {
                index++;
                if (searchResultSelected) {
                    removeClass(searchResultSelected, 'selected');
                    const next = articles[index];
                    if (typeof next !== 'undefined' && index <= len) {
                        searchResultSelected = next;
                    } else {
                        index = 0;
                        searchResultSelected = articles[0];
                    }
                    addClass(searchResultSelected, 'selected');
                } else {
                    index = 0;
                    searchResultSelected = articles[0];
                    addClass(searchResultSelected, 'selected');
                }
            } else if (event.key === 'ArrowUp') {
                if (searchResultSelected) {
                    removeClass(searchResultSelected, 'selected');
                    index--;
                    const next = articles[index];
                    if (typeof next !== 'undefined' && index >= 0) {
                        searchResultSelected = next;
                    } else {
                        index = len;
                        searchResultSelected = articles[len];
                    }
                    addClass(searchResultSelected, 'selected');
                } else {
                    index = 0;
                    searchResultSelected = articles[len];
                    addClass(searchResultSelected, 'selected');
                }
            }
        },
        false
    );

    function removeClass(el, className) {
        if (el.classList) {
            el.classList.remove(className);
        } else {
            el.className = el.className.replace(
                new RegExp('(^|\\b)' + className.split(' ').join('|') + '(\\b|$)', 'gi'),
                ' '
            );
        }
        searchResultSelected.querySelector('a').blur();
    }

    function addClass(el, className) {
        if (el.classList) {
            el.classList.add(className);
        } else {
            el.className += ' ' + className;
        }
        searchResultSelected.querySelector('a').focus();
    }

    searchResults.addEventListener(
        'mouseover',
        () => {
            if (searchResultSelected) {
                removeClass(searchResultSelected, 'selected');
            }
        },
        false
    );
})();
