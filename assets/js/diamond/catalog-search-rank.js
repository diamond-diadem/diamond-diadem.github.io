/*!
 * Ranking of the catalog search (catalog-filter.js): how well a card, known
 * by its name and its one-line description, answers what was typed. A lower
 * rank is a better match; null means no match at all.
 *
 * Matches go from the strictest to the loosest, so exact ones always come
 * first: the whole name, then the start of the name, a word of the name,
 * a piece of the name, a word of the description, the start of one, and
 * last a typo of one word. Loose matches are only tried on words long enough
 * not to flood the results: a single letter only looks at names, a piece of
 * a description word ("at" in "materials") is never a match, a typo needs
 * four letters or more, and a typo in the start of a word five.
 * Every typed word must match; the weakest one sets the rank.
 */

export const Tier = Object.freeze({
    wholeName: 0,
    nameStart: 1,
    nameWord: 2,
    nameWordStart: 3,
    namePiece: 4,
    textWord: 5,
    textWordStart: 6,
    nameTypo: 7,
    textTypo: 8,
});

// Beyond the weakest word, the other words only break ties
const TIER_WEIGHT = 100;

const MIN_NAME_PIECE = 2;
const MIN_TEXT_WORD = 2;
const MIN_TEXT_WORD_START = 3;
const MIN_NAME_TYPO = 4;
const MIN_TEXT_TYPO = 5;
const LONG_WORD = 8;

function normalize(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// "+" is kept because it belongs to names such as DFTB+ or Zeo++
function wordsOf(text) {
    return normalize(text).split(/[^a-z0-9+]+/).filter(Boolean);
}

/**
 * Prepares a card's name and description once, so typing only ranks them.
 */
export function searchEntry(name, text) {
    const nameWords = wordsOf(name);
    return {
        nameWords,
        name: nameWords.join(''),
        textWords: wordsOf(text),
    };
}

/**
 * The words of a query, or an empty list when there is nothing to search.
 */
export function searchQuery(text) {
    return wordsOf(text);
}

/**
 * @returns {number|null} The rank of the entry for the query, lower first.
 */
export function rank(entry, query) {
    const joined = query.join('');
    if (joined === entry.name) {
        return Tier.wholeName;
    }
    if (entry.name.startsWith(joined)) {
        return Tier.nameStart;
    }

    const tiers = query.map((word) => wordTier(entry, word));
    if (tiers.includes(null)) {
        return null;
    }
    const weakest = Math.max(...tiers);
    const total = tiers.reduce((sum, tier) => sum + tier, 0);
    return weakest * TIER_WEIGHT + total;
}

/**
 * @returns {number|null} How well one word of a query matches the entry.
 */
export function wordTier(entry, word) {
    if (entry.nameWords.includes(word)) {
        return Tier.nameWord;
    }
    if (entry.nameWords.some((nameWord) => nameWord.startsWith(word))) {
        return Tier.nameWordStart;
    }
    if (word.length >= MIN_NAME_PIECE && entry.name.includes(word)) {
        return Tier.namePiece;
    }
    if (word.length >= MIN_TEXT_WORD && entry.textWords.includes(word)) {
        return Tier.textWord;
    }
    if (word.length >= MIN_TEXT_WORD_START
        && entry.textWords.some((textWord) => textWord.startsWith(word))) {
        return Tier.textWordStart;
    }
    if (word.length >= MIN_NAME_TYPO && hasTypoOf(entry.nameWords, word)) {
        return Tier.nameTypo;
    }
    if (word.length >= MIN_TEXT_TYPO && hasTypoOf(entry.textWords, word)) {
        return Tier.textTypo;
    }
    return null;
}

// A word still being typed is compared with the start of each word as well,
// so "visualis" finds "visualization"
function hasTypoOf(words, word) {
    const allowed = word.length >= LONG_WORD ? 2 : 1;
    return words.some((candidate) => isTypo(candidate, word, allowed)
        || (word.length >= MIN_TEXT_TYPO && isTypo(candidate.slice(0, word.length), word, 1)));
}

function isTypo(candidate, word, allowed) {
    return Math.abs(candidate.length - word.length) <= allowed
        && editDistance(candidate, word) <= allowed;
}

// Letters added, removed, replaced or swapped with their neighbour, each
// counting as one edit (optimal string alignment distance)
function editDistance(a, b) {
    let beforePrevious = [];
    let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i += 1) {
        const current = [i];
        for (let j = 1; j <= b.length; j += 1) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                current[j] = Math.min(current[j], beforePrevious[j - 2] + 1);
            }
        }
        beforePrevious = previous;
        previous = current;
    }
    return previous[b.length];
}
