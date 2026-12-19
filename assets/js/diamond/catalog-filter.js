/*!
 * Filters of the catalogs (main/scale-catalog.html): the tag switches
 * (main/catalog-filter.html) and the search field (main/catalog-search.html),
 * either of which may be absent. A cell shows when its tag is on and it
 * matches the search. Groups left without a visible cell are hidden too,
 * their stop on the scale ruler turns hollow, and the counts follow, so the
 * page never shows an empty heading or a stale number.
 *
 * While a search is typed, the best matches come first: inside each group,
 * and between groups, each led by its best match (catalog-search-rank.js).
 * A link can open the catalog on one tag (?tag=visualisation), as the
 * breadcrumb trail of the codes does (main/step-url.html).
 * Cleared, the scale order and the names' order come back. The nodes
 * themselves move, not just their painting, so keyboard and screen-reader
 * order follows what is seen.
 */

import { rank, searchEntry, searchQuery } from './catalog-search-rank.js';

(() => {
    'use strict';

    const SMALL_GROUP = 2;
    const pluralRules =new Intl.PluralRules(document.documentElement.lang || 'en');

    function countText(catalog, count) {
        const template = pluralRules.select(count) === 'one'
            ? catalog.dataset.countOne
            : catalog.dataset.countOther;
        return template.replace(/\d+/, String(count));
    }

    function checkedTags(filter) {
        if (!filter) {
            return null;
        }
        return new Set(
            Array.from(filter.querySelectorAll('input[name="tag"]:checked'), (input) => input.value),
        );
    }

    function cellRank(cell, tags, query) {
        if (tags && !tags.has(cell.cell.dataset.tag)) {
            return null;
        }
        return query.length === 0 ? 0 : rank(cell.entry, query);
    }

    // Ties, and every cell when nothing is searched, keep the build order
    function byRank(a, b) {
        return a.rank - b.rank || a.index - b.index;
    }

    function updateGroup(catalog, group) {
        group.cells.forEach((cell) => {
            cell.cell.hidden = cell.rank === null;
        });
        const shown = group.cells.filter((cell) => cell.rank !== null).sort(byRank);
        shown.forEach((cell) => group.list.append(cell.cell));

        const visible = shown.length;
        group.rank = visible === 0 ? Infinity : shown[0].rank;
        group.section.hidden = visible === 0;
        // As built (scale-catalog.html), so filtered groups share rows too
        group.section.classList.toggle('catalog-group--small', visible <= SMALL_GROUP);
        group.section.querySelector('[data-count]').textContent = countText(catalog, visible);

        const stop = catalog.querySelector(`.scale-ruler__link[href="#${group.section.id}"]`);
        if (stop) {
            stop.closest('li').classList.toggle('is-empty', visible === 0);
            stop.toggleAttribute('aria-disabled', visible === 0);
            stop.tabIndex = visible === 0 ? -1 : 0;
        }
        return visible;
    }

    function apply(state) {
        const { catalog, filter, search, groups } = state;
        const tags = checkedTags(filter);
        const query = search ? searchQuery(search.value) : [];

        let total = 0;
        groups.forEach((group) => {
            group.cells.forEach((cell) => {
                cell.rank = cellRank(cell, tags, query);
            });
            total += updateGroup(catalog, group);
        });
        groups.slice().sort(byRank).forEach((group) => state.groupList.append(group.section));

        catalog.querySelector('[data-filter-empty]').hidden = total > 0;
        catalog.querySelector('[data-filter-status]').textContent = countText(catalog, total);
    }

    function reset(state) {
        state.filter?.querySelectorAll('input[name="tag"]').forEach((input) => {
            input.checked = true;
        });
        if (state.search) {
            state.search.value = '';
        }
        apply(state);
    }

    // A tag the filter does not know leaves every switch on
    function checkOnlyLinkedTag(filter) {
        const linkedTag = new URLSearchParams(window.location.search).get('tag');
        const inputs = Array.from(filter.querySelectorAll('input[name="tag"]'));
        if (!inputs.some((input) => input.value === linkedTag)) {
            return false;
        }
        inputs.forEach((input) => {
            input.checked = input.value === linkedTag;
        });
        return true;
    }

    function readGroups(catalog) {
        return Array.from(catalog.querySelectorAll('.catalog-group'), (section, index) => ({
            section,
            index,
            list: section.querySelector('ul'),
            cells: Array.from(section.querySelectorAll('[data-tag]'), (cell, cellIndex) => ({
                cell,
                index: cellIndex,
                entry: searchEntry(
                    cell.querySelector('.home-card__title').textContent,
                    cell.querySelector('.home-card__text')?.textContent || '',
                ),
            })),
        }));
    }

    function clearOnEscape(event, state) {
        if (event.key === 'Escape' && state.search.value) {
            event.preventDefault();
            state.search.value = '';
            apply(state);
        }
    }

    document.querySelectorAll('[data-catalog]').forEach((catalog) => {
        const state = {
            catalog,
            filter: catalog.querySelector('[data-tag-filter]'),
            search: catalog.querySelector('[data-catalog-search]'),
            groupList: catalog.querySelector('.catalog-groups'),
            groups: readGroups(catalog),
        };
        if (!state.filter && !state.search) {
            return;
        }
        if (state.filter) {
            state.filter.addEventListener('change', () => apply(state));
            if (checkOnlyLinkedTag(state.filter)) {
                apply(state);
            }
        }
        if (state.search) {
            state.search.addEventListener('input', () => apply(state));
            state.search.addEventListener('keydown', (event) => clearOnEscape(event, state));
            // A query the browser restored on going back must filter at once
            if (state.search.value) {
                apply(state);
            }
        }
        catalog.querySelector('[data-filter-reset]').addEventListener('click', () => reset(state));
    });
})();
