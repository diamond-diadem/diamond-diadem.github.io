/*!
 * Matching of the solution finder (solution-finder.js): which pages answer
 * what a visitor typed, often a whole sentence ("how do I run LAMMPS on
 * Windows?") rather than a name.
 *
 * The catalog search (catalog-search-rank.js) wants every word to match;
 * here words that say nothing are dropped, the rest weigh more the fewer
 * pages they match, and the pages matching the most weight come first. An
 * unknown word is left out instead of emptying the list.
 */

import { rank, searchEntry, searchQuery, Tier, wordTier } from './catalog-search-rank.js';

const MAX_RESULTS = 6;
// A page far behind the best one is noise
const MIN_SHARE_OF_BEST = 0.45;
// Above any sum of word scores: typing a name always leads to it
const NAMED_SCORE = 100;

const WORD_SCORES = new Map([
    [Tier.nameWord, 1],
    [Tier.nameWordStart, 0.8],
    [Tier.textWord, 0.75],
    [Tier.textWordStart, 0.5],
    [Tier.nameTypo, 0.5],
    [Tier.textTypo, 0.25],
]);

// Words of a question that carry no subject, in both languages since many
// visitors mix them. Without accents, as searchQuery() returns them.
const EMPTY_WORDS = new Set(`
    a about am an and any are as at be by can could do does for from get give
    have how i in into is it its like looking me my need of on or our please
    some something that the them there this to use using want we what when
    where which who why will with would you your find make
    ai-je au aux avec avoir ce ces cet cette chercher cherche comment d dans de
    des dois du elle en est et etre faire fais faut il j je l la le les leur
    ma mes moi mon n ne nos notre nous ou par pas peut peux plus pour pourquoi
    qu que quel quelle quelles quels qui quoi s sa sans se ses si son sont sur
    ton trouver un une utiliser veux voudrais vos votre vous y c m t besoin
`.trim().split(/\s+/));

// One spelling for singular and plural, which is enough for both languages
function singular(word) {
    return word.length > 3 && !word.endsWith('ss') ? word.replace(/[sx]$/, '') : word;
}

/**
 * @param {string} title  Name of the page.
 * @param {string} labels Other wordings of what it is for, worth as much as its name.
 * @param {string} text   Its description and keywords.
 */
export function finderEntry(title, labels, text) {
    const entry = searchEntry(title, text);
    const { nameWords } = searchEntry(`${title} ${labels}`, '');
    return {
        title: entry,
        // No joined name: a piece of a long title is never a meaningful match
        words: {
            name: '',
            nameWords: nameWords.map(singular),
            textWords: entry.textWords.map(singular),
        },
    };
}

export function meaningfulWords(text) {
    const words = searchQuery(text).filter((word) => !EMPTY_WORDS.has(word)).map(singular);
    // A lone letter matches the start of anything; alone, it is a name begun
    return words.length > 1 ? words.filter((word) => word.length > 1) : words;
}

function wordScores(entries, word) {
    return entries.map((entry) => WORD_SCORES.get(wordTier(entry.words, word)) || 0);
}

// Rare words tell pages apart better than common ones
function weightOf(scores) {
    const matching = scores.filter((score) => score > 0).length;
    return matching === 0 ? 0 : Math.log(1 + scores.length / matching);
}

function isNamed(entry, text) {
    const query = searchQuery(text);
    const entryRank = rank(entry.title, query);
    return entryRank === Tier.wholeName
        || (entryRank === Tier.nameStart && query.join('').length >= 3);
}

/**
 * @returns {number[]} Indexes of the entries answering the text, best first.
 */
export function bestMatches(entries, text) {
    const totals = entries.map((entry) => (isNamed(entry, text) ? NAMED_SCORE : 0));
    meaningfulWords(text).forEach((word) => {
        const scores = wordScores(entries, word);
        const weight = weightOf(scores);
        scores.forEach((score, index) => {
            totals[index] += score * weight;
        });
    });

    // A named page does not push out the pages matching the same words
    const best = Math.max(...totals.map((total) => total % NAMED_SCORE));
    return totals
        .map((total, index) => ({ total, index }))
        .filter(({ total }) => total > 0 && total >= best * MIN_SHARE_OF_BEST)
        .sort((a, b) => b.total - a.total || a.index - b.index)
        .slice(0, MAX_RESULTS)
        .map(({ index }) => index);
}
