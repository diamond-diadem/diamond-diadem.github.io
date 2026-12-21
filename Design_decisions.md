A record of the investigations behind the design decisions.

## Font size and number of characters in a line

**Decision.** Reading text (articles, documentation, code pages) is set in
Source Serif 4 at 18px (`1.125rem`), with a line height of 1.6, in a column
48.6rem wide (`$content-measure`), which gives about 90 characters per line.
Headings and the interface use Source Sans 3. The width is statamic.dev's (see
"Content pages take statamic.dev's grid" below), adopted on request in
November 2026; it replaced a 36rem column of about 66 characters, which the
research below supports. The font and its size did not change.

**What the wider column costs.** Measured the same way as below, statamic.dev
itself sets about 100 characters a line (Lexend 300 at 16px in 48.6rem); our
serif at 18px gives about 90. Both are past the 45–75 range and past the 80
characters of WCAG 1.4.8 (AAA, not part of the AA target). To return to the
classic measure, set `$content-measure` back to 36rem: the grid keeps working,
with more air around the text.

**Line length.**

- Bringhurst's *The Elements of Typographic Style* gives 45–75 characters
  (letters and spaces) as a satisfactory measure for a single column of serif
  text, with 66 as the ideal. Baymard's research summary gives 50–75 for web
  body text: shorter lines break the reading rhythm, longer ones make it
  hard to find the start of the next line.
- WCAG 1.4.8 (AAA) caps lines at 80 characters.
- The research is not unanimous: some studies find faster reading on longer
  lines (Viget reports the fastest reading at 95 characters). Speed is not
  the only measure, though: comprehension and comfort favour the classic
  range, and a reading site has no reason to push the limit.

**Measured on this site.** I measured the width of the actual font file
(`source-serif-4-latin-wght-normal.woff2`) on every paragraph of the built
site, about 280,000 characters in English and 320,000 in French:

|    | Average width | Characters in 36rem at 18px | Lines once wrapped (median, 10th–90th percentile) |
|----|---------------|-----------------------------|---------------------------------------------------|
| EN | 0.476 em/char | 67.2                        | 64 (57–68)                                        |
| FR | 0.473 em/char | 67.6                        | 64 (58–68)                                        |

So 36rem gave 64 characters on a typical wrapped line, and nine lines in ten
fall between 57 and 68: inside both recommended ranges and close to the 66
ideal. French text, despite its longer words, comes out the same. (The
measurement uses the font's default weight; the site uses 450, which barely
changes the widths.)

**Font size.** In Rello, Pielot and Marcos's study (CHI 2016, "Make It
Big!"), readability and comprehension on the web kept improving as font size
grew up to 18 points, and comprehension suffered at 10–12. An earlier study
by the same group (2013, readers with dyslexia) found gains up to 18 and none
beyond. 18px also suits screens read at arm's length better than the
browser's default of 16px. Interface text (menus, the contents rail, cards)
stays smaller, in the sans-serif, so it does not compete with the text.

**Line height.** WCAG 1.4.8 asks for at least 1.5 within paragraphs. The
longer the line, the more space the eye needs to find the start of the next
one, so body text uses 1.6. Headings keep a tighter 1.25.

**Where in the code.** `$content-measure` in
`assets/scss/common/_variables-custom.scss`; size, line height and column
widths in `assets/scss/diamond/_article-layout.scss`; fonts in
`_variables-custom.scss` and `_typography.scss`.

**Sources.**
[Bringhurst's measure, at webtypography.net](https://webtypography.net/2.1.2) ·
[Baymard: Line length readability](https://baymard.com/blog/line-length-readability) ·
[W3C: Understanding SC 1.4.8 Visual Presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation) ·
[Viget: The Line Length Misconception](https://viget.com/inspire/the-line-length-misconception) ·
[Rello, Pielot, Marcos: Make It Big! (CHI 2016)](https://researchr.org/publication/RelloPM16) ·
[Rello et al.: Size Matters (Spacing Not) (2013)](https://unpaywall.org/10.1145%2F2461121.2461125)

## Codes's catalog using square cells sharing borders, or separate rounded cards

**Decision.** The catalogs (Codes page and Documentation page, both built by
`layouts/_partials/main/scale-catalog.html`) lay their items out as square
cells sharing their borders (`.home-grid--table`), with no gaps, rather than
as separate rounded cards.

**What the catalog is for.** It is an index of about 30 items of the same kind
(icon, name, tagline, type), which readers scan to find one. Design-system
guidance keeps separate cards for independent pieces of varied content: Red
Hat advises grouping only cards of similar style or content, and warns that
cards with uneven content make a group harder to scan.

**Grouping.** A boundary around an area is the strongest grouping cue (the
Gestalt principle of common region, used when "groups must be unmistakable").
With separate cards, each of the 9–12 cells of a scale group is a region of
its own, competing with the group heading. With shared borders, the scale
group is the region and the codes are cells inside it, which matches the
page's structure: scale, then code.

**Visual noise and density.** Every separate card draws four edges and four
rounded corners, plus a gap on each side. Shared borders halve the lines and
drop the gaps, so more of the catalog fits on screen with less clutter. On a
phone, where the grid has one column, shared cells read as a plain list,
while cards become a stack of floating boxes with wasted space between them.

**Consistency.** The home page's codes grid and the team grid already use
shared cells, and so did the former tutorials table. Rounded cards are used
for the news, which is varied editorial content with images. This gives the
site a simple rule: indexes use cells, articles use cards.

**What is given up, and how it is made up for.**

- The lift and shadow of a hovered card, which signals that it is clickable.
  A cell instead tints its background and its title takes the accent colour
  (lifting one cell would break the shared lines), and the whole cell is the
  link.
- A clean outer edge: when the last row is incomplete, the grid ends with a
  step. Each cell draws its own four borders and overlaps its neighbours by
  one pixel, so inner lines stay single and the step stays neat.
- Optional, not applied: rounding only the outer corners of each group's grid
  would bring back the site's rounded style without separating the cells.

**Limits of the evidence.** No source found compares the two layouts directly
for catalogs. The decision rests on general card and grouping guidance,
applied to this content.

**Sources.**
[NN/g: Card View vs. List View](https://www.nngroup.com/videos/card-view-vs-list-view/) ·
[Red Hat Design System: Card guidelines](https://ux.redhat.com/elements/card/guidelines) ·
[USWDS: Card landscape analysis](https://github-redirect.dependabot.com/uswds/uswds/wiki/Card-Landscape-Analysis) ·
[Uxcel: Law of common region](https://uxcel.com/blog/law-of-the-common-region-in-ux) ·
[UX Planet: The Basics, Common Region](https://uxplanet.org/the-basics-common-region-bc235675a3e1) ·
[Carbon: Cards usage](https://carbon-website-git-fork-vpicone-icon-lib-action-bar.carbon-design-system.vercel.app/experimental/cards/usage)

## The title and the text keep the same place in every section

**Decision.** Content pages of every section (including Data and About, which
have no sidebar) go through `main/content-page.html`: same page header (title
size, weight and spacing), same text size, same column, same grid. The
sidebar column and the breadcrumb row are there in every section, set by the
screen width alone (never by the entries), and left empty where a section has
no sidebar or a page no trail.

**Why.** Moving from Workflows to Data used to shift the title and the text,
because they used different layouts (a plain `h1` against the page header) and
the sidebar was as wide as its longest entry, so even two sidebar sections
differed. A reader who changes section reads that as the page jumping. Codes
pages keep their own centred header on purpose.

## Content pages take statamic.dev's grid

**Decision.** From `lg` (1000px) up, content pages are a grid copied from
statamic.dev's documentation (for example
[Control Panel Translations](https://statamic.dev/control-panel/cp-translations)):

- At most 105rem wide, centred, 1.55rem from the page edges; columns
  18fr / 64fr / 18fr (sidebar, text, contents rail) from `xl` (1220px), and
  19fr / 73fr / 8fr between `lg` and `xl`, where the rail is hidden and its
  column shrinks to a margin. Columns 1.55rem apart.
- Two rows: 2.5rem for the breadcrumb trail, then the page, 1.9rem apart. The
  sidebar and the rail span both, so their labels line up with the trail.
- The text is padded 2.2rem inside its column and capped at 48.6rem (a 53rem
  box), centred; the trail is aligned on it.
- The sidebar sits at the start of its column, at most 15rem wide; longer
  entries wrap. The rail starts 2rem into its column (3rem from `xxl`), at
  most 15rem wide.
- Below `lg` nothing changes: one column, the sidebar in the header drawer.

statamic.dev switches at 1000, 1100 and 1250px; the site keeps its own
breakpoints (1000 and 1220px) for the same steps. Only the geometry was
taken: fonts, colours and behaviours stay the site's. The sidebar and the
rail still scroll or stick as before, and still fade while reading (30%
opacity, greyscale; pointing at them, tabbing into them or returning to the
top brings them back), only where hovering exists, as a touch screen has no
gesture to undo it. Wide figures and `.content-wide` blocks grow into what
the text column leaves beside the text, never into the sidebars.

**Breadcrumb trail.** Pages inside the Services sections (sections the main
menu lists under a parent entry; not the sections' own pages, where the trail
would repeat the title) open with the trail from their section to themselves,
in the row above the title: the steps' titles in their own case (capital
first letter, as statamic.dev writes them), in the interface font at the
sidebar's size, the current page bolder, steps parted by the chevron the
sidebar's branches use. Other pages keep the row empty, so the title stays
put. The trail was first set in small capitals, like the sidebar and rail
labels; on phones, where it wraps over three lines, the capitals read as
shouting, and they hid the titles' own case (FEniCS, n2p2). A step with no
page of its own (a codes category) is named, not linked.

Below `md` the trail gives way to one muted link back to the nearest
ancestor with a page ("‹ FEniCS"), as GOV.UK's breadcrumbs do on small
screens: the full trail wrapped over three lines there and outweighed the
page's own title or logo.

**Replaces** "The sidebar flanks the text and steps back while reading": the
article block centred on the screen, a sidebar up to 22rem wide set 5rem from
the text at the end of its column, and a 36rem text column. That layout was
built on NN/g's finding that readers rarely look at the leftmost part of a
wide screen; the new grid keeps the sidebar at the edge of a 105rem block
rather than of the screen, which on a 1920px screen puts it about 140px from
the left.

**Where in the code.** `assets/scss/diamond/_article-layout.scss` (grid),
`_section-sidebar.scss`, `_content-breadcrumb.scss`, `_content-images.scss`;
`main/content-page.html`, `codes/single.html`, `main/breadcrumb-trail.html`,
`main/has-breadcrumb-trail.html`, `main/breadcrumb.html`.

## The catalogs filter their tags with switches

**Decision.** Under the scale ruler, one on/off switch per tag (icon, name,
count), all on at first, chosen among chips, switches, a segmented bar and a
dropdown checklist. Turning one off hides its cells, the groups left empty
and their stops on the ruler, and updates the counts. The ruler, the filter
and the first group sit close together (1.25rem and 1.75rem), as one block
acting on the groups, which keep 2.75rem between them.

**Why.** The user's own picture of the control was a toggle, and a switch
says on/off without explanation. A segmented bar reads as a single choice;
a dropdown hides the options while there are only two tags. Switches wrap
onto a second line from about six tags; past about ten, a dropdown checklist
would scale better.

**Where in the code.** `main/catalog-filter.html`, `_catalog-filter.scss`,
`catalog-filter.js`. Without JS the filter is not shown and everything is
listed. Groups left with one or two cells take half the width, as when built.

## The codes catalog has a forgiving, ranked search before the switches

**Decision.** On the codes page only, a search field (16rem, magnifier
icon, the switches' 3:1 edge) opens the filter line, before "Show" and the
tag switches; on a narrow screen it takes a line of its own, full width.
Typing keeps the cards whose name or one-line description match, combined
with the switches, and ranks them: whole name, start of the name, a word of
the name, a piece of the name, a word of the description, the start of one,
then a typo of a word. The best matches come first inside each group, and
groups are ordered by their best match, back to scale order once cleared.
Accents and case are ignored, Escape clears, and one "Show all" resets
both search and switches.

**Why.** Exact matches must lead, but people misspell code names and type
words halfway, so looser matches follow rather than being dropped. They are
capped so they do not flood the list: one letter only looks at names, a
piece of a description word never counts, and typos need four letters (one
edit; two from eight letters). Leading with the field keeps it in place as
tags are added, since the switches wrap after it. The DOM nodes are moved,
not just painted in order, so keyboard and screen-reader order match.
Doks' FlexSearch was not reused: it powers the site-wide search modal,
and ranking a few dozen visible cards this way needs no index.

**Where in the code.** `main/catalog-search.html`, asked for by
`codes-catalog.html` through `searchLabel` in `main/scale-catalog.html`;
`catalog-filter.js` (filtering, ordering), `catalog-search-rank.js`
(ranking), `_catalog-filter.scss`. Without JS the field is not shown.

## The Services menu opens a panel of two columns, after statamic.com

**Decision.** Codes, Workflows, Data and ML notebooks sit under one header
entry, Services, which opens a rounded panel whose entries (icon, name, a
one-line description) fill two columns row by row, so a fifth service starts
a third row. It copies statamic.com's menus: 1rem corners, 0.75rem padding,
a soft shadow ringed by a faint border, entries 14rem wide with 0.375rem
corners and a tinted background on hover, and a 150ms opening that fades in
while growing from 85% of its size. It opens on click, as there, not on
hover. In the small-screen drawer the entries keep their icon and drop their
description, as statamic.com does.

**Why.** Four of the seven header entries were services of the same kind;
grouping them leaves a shorter header and room for more services. Names
alone ("Data") say little to a first visitor, so the panel adds what each
service is. Two columns keep the panel short; filling rows first keeps the
reading order the same in the panel and in the drawer.

**Where in the code.** `header/nav-dropdown.html`,
`_section-dropdown-navbar.scss` and `nav-disclosure.js` (closing transition).
The panel is a native `<details>`, so it works without JS; only the closing
animation and the "close on outside click / Escape / focus out" need it.

## The home hero fills the first screen on wide screens

**Decision.** From `lg` (1000px) up, the hero is at least as tall as the
screen below the header, minus the air it keeps above itself, capped at 64rem;
the text and logo are centred in it and the services strip sits at its foot.

**Why.** The hero was sized by its content, which fills a laptop screen but
leaves it squeezed at the top of a large monitor, with the next section
showing under it. Filling the screen changes nothing where the content is
already taller than the screen (laptops, phones, where it is not applied at
all). The cap stops a portrait or very tall monitor from pulling the text and
the strip so far apart that they stop reading as one block. `100svh` is used
where supported, so mobile browser bars are not counted; `100vh` is the
fallback.

**Where in the code.** `.home-hero` in `assets/scss/diamond/_home.scss`.

## The home hero lattice crystallises

**Decision.** The honeycomb behind the home hero is animated, chosen in
November 2026 among five prototypes (light pulses, lattice vibrations,
crystallisation, hexagonal flakes, Stone–Wales defects). A patch of the
lattice melts every 3.5 to 8 seconds, at random: its atoms leave their sites
and drift as a gas, and the bonds break. Then it grows back from a nucleus,
each atom flashing as it locks into its site. Every fourth melt takes the
whole visible lattice and regrows it from three nuclei. It always ends as
the perfect honeycomb. The cursor acts as heat: moving it pushes atoms aside
and melts a trail, which recrystallises behind it from its edges inward. A
click or tap outside links and buttons melts a patch.

The logo stays still. A twist of its hexagon frame around the gem was
tried and dropped: a second moving element made the hero too busy, and
turning a flat frame reads as a rotation, not a torsion. The lattice is
the hero's only motion.

**Why.** The lattice is the site's image of a material. Melting and
regrowing shows what DIAMOND's users simulate, and it settles back to the
still lattice, so most of the time the hero looks as it did before.

**Progressive enhancement and accessibility.** The still CSS lattice
(`.home-hero::after`) is unchanged. It stays for visitors without
JavaScript, in browsers that cannot intersect two masks, and under
`prefers-reduced-motion: reduce`. If that setting is turned on while the
page is open, the animation stops and the CSS lattice returns. The script
adds a canvas, hidden from assistive technologies, under the same mask. It
hides the CSS lattice only after its first frame, so nothing flashes. The
canvas reads `--home-accent`, so it follows the theme toggle. It draws only
where the mask lets it show, and stops drawing while the crystal is still,
while the hero is off screen and while the tab is hidden. The cursor
effects apply only to mouse and pen pointers, so scrolling on touch screens
is never blocked.

**Custom over Doks.** Doks has no canvas animation, so this is custom.

**Where in the code.** `assets/js/diamond/hero-lattice.js` (timings in
`RHYTHM`, `MELT`, `HEAT`), loaded on the home page only from
`footer/script-footer-custom.html`; `.home-hero__lattice` and
`.home-hero--animated` in `_home.scss`. The script's `MASK` copies the
mask's stops: change both together.

## Home services are introduced by a schema, not a paragraph

**Decision.** Each service on the home page (Codes, Data, Workflows, ML
notebooks) shows a small diagram where its introduction paragraph was,
chosen in November 2026 among options tried in a prototype:

- Codes: the libraries a code needs when installed by hand, against one
  container image giving the same result on a laptop, a lab server and a
  supercomputer.
- Data: the platform's three stages (injection, management and processing,
  consultation), from the Data page's architecture. Data has no featured
  pages, so the schema takes their place beside the introduction.
- Workflows: the MOFLearning workflow as an AiiDA provenance graph, in AiiDA's
  own terms: data nodes (rounded) go in, a WorkChain (dashed frame) calls its
  calculations (square) in turn, and returns new data; a legend names the
  shapes.
- ML notebooks: a notebook cell from the Raman denoising pipeline and its
  plot.

**Why.** The paragraphs restated the section titles at length; a diagram
shows the same thing faster, and shows what the service does rather than
claiming it.

**A caption, not a paragraph.** A diagram alone leaves a newcomer guessing
what it shows, so each one comes with a caption of one or two lines under
the heading (`schema.caption`), which says what the diagram is about.

**No frames.** The schemas and the FAIR list sit on the page without a card
of their own. In a card they made each section a row of boxes, with boxes
(chips, calculations) inside boxes: the section already groups them, so the
frame only added lines. Frames are kept where they mean something: the
WorkChain's dashed frame (AiiDA's notation, named in the legend) and the
notebook's code cell. The links to featured pages stay cards, as cards
there signal something to click.

**Accessibility and progressive enhancement.** The schemas are HTML and CSS
only (no script), from the home tokens, so they follow the colour mode. They
are hidden from assistive technologies, and the paragraph stays in the page
as visually hidden text, so screen readers and search engines read the prose
instead of a list of disconnected labels. On a narrow screen every schema
stacks into one column, its arrows pointing down.

**Where in the code.** `schema` in each section of the home front matter
(with its `caption`; Data's stages under `stages`),
`home/schema-<section>.html`, `_home-schemas.scss`; the spectrum is
`assets/svgs/home/raman-spectrum.svg`.

**Layout.** Every service follows the codes section: the introduction and
its schema side by side, then the featured pages in a row below, then the
link. With the schema in the introduction's column and the two featured
pages beside it, one column was three times the height of the other, and
centring or top-aligning the short one only moved the empty space around.
Text and diagram are of similar height, so the columns now balance.

**Band tint.** Services alternate band tint (Workflows and Data tinted)
and side (ML notebooks mirrored); untinted sections that follow each other
share a single gap.

## The home shortcuts scroll down the page

**Decision.** The four shortcuts under the home hero lead to the section of
the home page presenting each service (`#home-<section>`), not to the
service's own page; each section's closing link goes there. Databases comes
last, both among the shortcuts and among the sections, so the two read in the
same order.

**No script.** They are plain anchors, and the visible scroll is Bootstrap's
smooth scrolling, already part of the theme: it works without JavaScript, and
visitors who ask for reduced motion jump straight to the section.

**Where in the code.** `section` of each entry of `hero.services` in the home
front matter, `home/hero.html`; the ids are set in `home/codes.html` and
`home/service.html`.

## Authors link to the team, forgiving how their name is written

**Decision.** A page's `author` front matter links to the matching member's
page, found by name or team slug with case and spacing ignored, and shown
under the spelling `data/team.yaml` gives. A name that matches no member
still links, to the team page, and the build warns about it.

**Why.** Linking straight to `/team/<slug>` from the name as typed would
break on the first misspelling, accent or middle name left out; linking
everyone to the team page loses the direct route to the person. Resolving at
build time gets both: a working link whatever happens, and a warning that
turns a typo into something to fix rather than a silent dead end.

**Where in the code.** `layouts/_partials/main/page-meta.html`,
`author-link.html`, `team-member-page.html` and `normalize-name.html`, same
folder; styles in `assets/scss/diamond/_page-meta.scss`.

## Cookie consent asks in a floating card, with refusal as easy as consent

**Decision.** The first-visit banner is a card in the bottom left corner
(full width on phones), built from the home page's raised card, accent
top border and pill buttons, with the diamond mark beside its title.
"Accept all" and "Decline all" are equal-width buttons side by side;
"Customize" is a text button under them; the legal details fold into a
"More details" toggle. The preferences and video dialogs share the card,
over a blurred veil, with one switch per service; the switches start off.
On phones and short screens (below `sm`, or under 40rem high, as a laptop
zoomed to 200%) the card tightens: smaller title and text, less padding,
the two choices always side by side. The banner comes first in the page,
right after the skip link, and while it shows the page's bottom scroll
padding matches its height. The dialogs keep Tab inside them.

**Why.** The full-width bar of long text and three identical buttons read
as a foreign pop-up. A corner card leaves the page usable and clear of the
back-to-top button; equal weight for accepting and refusing is what GDPR
consent requires, and so are switches left off (a pre-ticked box is not
consent: CJEU, *Planet49*, 2019); folding the details keeps the first read to one sentence.
At full size the card covered 36 to 70% of a phone's first screen (320 to
390px wide); compact, 31 to 49%. Placed last in the page, a keyboard user
reached it only after the footer while it hid the links they tabbed
through; first in the page they can answer it at once, and the scroll
padding makes the browser keep focused links above it (WCAG 2.4.11).

**Where in the code.** `layouts/_partials/main/consent-*.html`,
`assets/scss/diamond/_cookies-consent.scss`,
`assets/js/diamond/cookies-consent.js`, `layouts/_partials/main/page-top.html`;
texts in `i18n/*.yaml`.

## Search sits in the small-screen bar; the languages give way on narrow phones

**Decision.** Below the `lg` breakpoint the header bar shows, after the
brand: a search button, the section menu button (on pages with a section
sidebar, drawn as a side-panel icon rather than "⋮"), the FR/EN switch and
the main menu button. The FR/EN switch leaves the bar below 360px, and below
420px on pages with a section menu; the main menu drawer still offers it,
next to a second search button.

**Why.** On a documentation site search is the main way to a page, and in
the drawer it took two taps. The bar is where Doks itself puts it (the
commented-out `searchToggleMobile` block). Five controls do not fit one row
on common phones; the language is changed once per visit, search many times,
so the language is the one to fold away. "⋮" read as a second main menu;
the side-panel icon says what opens.

**Where in the code.** `layouts/_partials/header/header.html`,
`header/search-toggle.html` (`data-search-toggle`, read by
`assets/js/search-modal.js`), `header/drawer-toggle.html` (`sidebar` icon);
the breakpoints in `assets/scss/common/_custom.scss`.

## Codes page: lead, folded explanations, catalog, then a "not on the list?" slot

**Decision.** The page opens with one lead paragraph, then two folded
`details` (container form, how to use), then the catalog, closed by a
dashed band (`code-request` shortcode) inviting the visitor to suggest a missing code.

**Why.** Someone looking for a code should reach the cards after one
paragraph; the explanations stay one click away for newcomers. The request
is not a sentence buried in the lead: it sits where the search ends, dashed
like an empty cell of the catalog, so it reads as "your code would go here"
and carries the one action (contact).

**Where in the code.** `layouts/_shortcodes/code-request.html`,
`.catalog-request` in `assets/scss/diamond/_home.scss`, texts in
`i18n/*.yaml` (`code_request_*`).

## Keyboard focus: a skip link, and one ring for every control

**Decision.** Every page opens with a "Skip to content" link (Bootstrap's
`.visually-hidden-focusable`), shown as a pill over the header's corner
when focused, leading to `<main id="main-content">`. Every focusable
control shows the site's ring: a 2px outline in the link color, offset
2px, Bootstrap buttons, close buttons and text fields included. The search
modal gives focus back to the button that opened it. ScrollSpy's
attributes sit on the text of pages showing a contents rail, not on
`<body>`.

**Why.** Doks has no skip link, and sets `$input-btn-focus-box-shadow:
none` and `.btn-link:focus { outline: 0 }`: the search and theme buttons,
the contact form's fields and button showed no focus at all (WCAG 2.4.7).
Code and documentation pages put a 30-link sidebar before the text, hence
the skip link. On `<body>`, ScrollSpy added an invisible first tab stop
(`tabindex="0"`), and on pages without a `#toc` it fell back to the whole
body and caught every in-page link, the skip link included, scrolling
without moving focus.

**Where in the code.** `layouts/_partials/main/page-top.html`,
`assets/scss/diamond/_focus.scss`, `main/scroll-spy.html` and
`main/has-contents-rail.html`, `assets/js/search-modal.js`.


## A code's own pages are tabs on the code page, not sidebar entries

**Decision.** The codes sidebar lists each code once, as a link to its
description. A code's own pages (Usage, and any later one) keep the code's
centred header, and under it tabs (Description, Usage) switch between them,
drawn after statamic.dev's tabs: small capitals in the interface font,
each with an icon, the current one filled with a tint of the
link colour and its icon in that colour. They sit in one rounded tray,
centred on a hairline that parts the header from the text. On phones the
tray takes the whole width, its tabs sharing it equally, and below 360px
the icons give way so the French labels fit. The markup is plain links in
Bootstrap's `.nav-pills`, styled through its variables, the current one
marked `aria-current="page"`. A code with a single page shows no tray. In the sidebar, the code stays marked (bold,
`aria-current="true"`) on its Usage page.

**Why.** When the tutorials moved under their codes, every code became a
branch of three rows (name, Description, Usage): about 90 rows for 30
codes, the same two words repeated down the list, and the code names, what
readers scan for, lost among them. Four options were weighed: only the
current code unfolded, a Usage link on the code's row, these tabs, and a
sidebar swapping to the open code's pages. Tabs keep the sidebar a plain
catalog, put the code's pages where the reader already is once a code is
chosen, and take more pages (installation, examples) without growing the
sidebar. They are links, not ARIA tabs, so they work without JS. The page's
name is added to the logo heading for screen readers, as the header no
longer shows the tutorial's title. A first version reused Doks' underlined
`.nav-tabs`: it looked like the Apptainer/Docker tabs in the text below, so
a page switch and an in-text switch could not be told apart, and the thin
underline was lost under the large logo.

**Where in the code.** `main/code-tabs.html`, `main/code-of.html`,
`main/code-header.html`, `main/code-page.html`, `sidebar/menu-item.html`
(a branch with no listed children is a link), the `cascade` in
`content/codes/_index.*.md`, `assets/scss/diamond/_code-tabs.scss`.

## Phones: lighter page meta, smaller titles, French spaces that hold

**Decision.** The meta line says "Updated Dec 9, 2026" / "Mis à jour le
9 déc. 2026" (medium date, in a `<time>`); on phones its labels are kept for
screen readers only, the calendar and globe icons standing for them, so the
date and the language pill share one line. Page and hero titles step down
to about 27px on a 360px phone (up to the same 46px and 52px on desktops).
Code logos keep at least 5.5rem. French titles, headings, details summaries
and FAQ questions get a no-break space before ? ! : ; » and after «
(`main/french-spacing.html`); the body text is left as written, so code
blocks are never touched.

**Why.** On a phone, "Dernière mise à jour le 9 décembre 2026" took a line
of its own, titles at 32px held one long word per line, the breadcrumb and
meta outweighed a square logo, and "Qu'est-ce qu'un conteneur ?" left its
question mark alone on the second line.

**Where in the code.** `main/page-meta.html`, `_page-meta.scss`,
`_page-header.scss`, `_home.scss` (`.page-hero__title`),
`_code-header.scss`, `main/french-spacing.html` and its callers.

## Audience is measured by Google Analytics only, on consent

**Decision.** Production loads Google Analytics only after consent. Copying an
image pull command sends `copy_apptainer_pull` or `copy_docker_pull`, with the
code's name, as an event. Umami, added in December 2026, was removed the same
month.

**Why.** A copy shows interest in a code, not a download: only the registry
sees actual pulls. Umami counted visitors who decline cookies, but it ran on
a team member's personal server, as the project has none: that put a person,
rather than the project, between the visitors and any data protection
request. Bring it back only on a server the project or a partner institution
operates.

**Where in the code.** `assets/js/clipboard.js`, `config/production/params.yaml`,
`assets/js/diamond/cookies-consent.js`.

## Legal pages: a fourth footer column, and consent that can be withdrawn

**Decision.** A "Legal" footer column ("Informations légales") lists the
legal notice and terms of use (`content/terms.*.md`, one page: French
practice puts the *mentions légales* beside the terms), the privacy policy
(`content/privacy.*.md`) and a "Cookie preferences" button, styled as a link,
that reopens the consent dialog. The privacy policy has the same button
(`cookie-preferences` shortcode); the banner's details and the contact form
link to the policy. Reopened, the dialog's switches show the recorded choice;
withdrawing Google Analytics sets Google's opt-out flag and erases the `_ga`
cookies at once. The `_ga` cookies last 13 months, not Google's default 2
years. A choice made in the banner or the dialog is dated
(`consentRecordedAt`) and forgotten after 6 months, so the banner asks again;
choices recorded before the date existed are asked again once. For now the publisher and data controller is "the DIAMOND
project", reached through the contact page or the coordinator's team page:
no institution or person is named yet (the LCEN expects a legal entity and a
director of publication; see the decision's open points).

**Why.** The LCEN (art. 6 III) requires every site to name its publisher,
director of publication and host; the GDPR (art. 13) requires the privacy
information, and art. 7(3) that consent be as easy to withdraw as to give:
before, an accepted Google Analytics could not be turned off. The CNIL caps
audience cookies at 13 months and recommends asking again after about 6,
for a refusal as for an acceptance. A column of its own keeps legal links out of
Contact, where they are not looked for, and the footer's auto-fit grid takes
a fourth column without a breakpoint. The button only exists with JavaScript
(`requires-js`): without it nothing needing consent loads. Doks has no
consent management, so this extends ours.

**Open points.** The project has no legal personality: naming a partner
institution as publisher and controller, and a director of publication, is
left until the partners agree: see `TODO.md`, "Legal compliance".

**Keep in step.** The policy names every third party and storage key, and
the retention periods promised there (contact messages 3
years, Google Analytics 14 months): update it when adding a service, an
embed, a storage key or changing a retention setting.

**Where in the code.** `content/privacy.*.md`, `content/terms.*.md`,
`config/_default/menus/menus.*.yaml` (`params.action: cookie-preferences`),
`layouts/_partials/footer/nav-column.html`,
`layouts/_shortcodes/cookie-preferences.html`,
`assets/js/diamond/cookies-consent.js`, `assets/scss/diamond/_site-footer.scss`.

## The documentation starts from results, not from tools

**Decision.** The Documentation landing page opens with calculations to run,
then intentions ("I want to…"); the tools (Apptainer, Guix) come last. How
the calculations are shown is the next section. Two groups precede the technologies in the
sidebar: *Get started* (the first calculation, running on a cluster or at a
computing center, reproducibility, troubleshooting) and *End-to-end
tutorials* (the other textbook examples). Every page shows its result early
and ends with the next step.

**The first calculation sits in one place only.** It is a tutorial in form
but onboarding in purpose, so it opens *Get started*, where a newcomer looks
first. A second sidebar entry under *End-to-end tutorials* would show the
reader the same page twice; the three tutorials meet instead on the landing
page's example cards (the first marked "Start here"), and the first
calculation's "What next?" leads into the other two.

**Why.** A user reported in December 2026 that the design led them to the right
page, but that the text there was vague and explanatory, and their momentum
stopped. The pages described the tools at length and never showed what they
produce. The tone stays institutional: the interest comes from real results,
with their limits stated, not from enthusiastic wording.

**One page for the computing centers.** Each has a few lines of its own, so
separate pages would be nearly empty and harder to compare.

**Where in the code.** `content/documentation/_index.*.md`,
`getting-started/`, `tutorials/`; writing rules in the `write-content` skill.

## The documentation opens with a map of the platform, and shows what checks each example

**Decision.** In December 2026 the Documentation landing page took a design of
its own, replacing its Doks link cards and table:

- **A map of the platform** opens it, after a paragraph that says what it
  shows: DIAMOND's three topics for the materials community (codes and
  workflows, data and databases, machine learning) as three cards joined by
  the research loop: results feed the data, data trains the models,
  predictions point to the next calculations. The loop back carries only its
  symbol: the paragraph and the arrows' labels already say it. Each card links to
  its topic, with two or three shortcuts. The three are drawn alike, none
  marked as the current one: the map shows the platform as a whole, and the
  paragraph before it already says this page covers the first topic, whose
  card leads to its section below.
- **The page then focuses on codes and workflows**, opened by what a
  container is and how the examples guide the reader. Its examples are cards
  with the result figure, the codes, the run time and, at the foot, *what the
  result is checked against*. They are **textbook examples**: classic
  calculations whose answer is well known. The cards are listed by group, so
  another kind of example can get its own heading later.
- **The intentions** ("Run on a cluster", "Use a GPU"…) are a grid of cells.

**Why.** The maintainer could not tell whether the first worked examples were
right. Showing each one's reference answers that for every reader: the
textbook value is on the card before they click. The map answers a second need: the landing page of the
documentation is where newcomers arrive from the header, and it should say
what the whole platform covers, not only the part documented here. A loop
rather than three separate tiles shows why the three topics belong together.

**No ReScience reproductions.** A second group, studies whose reproduction
was published in ReScience C, was planned and dropped in December 2026: the
journal has few articles near materials science, none uses a code DIAMOND
packages, and of the three chosen one is about parallel speed-up, one is a
failed reproduction with no numbers, and only one has a result we could
check.

**Cards for examples, cells for intentions.** The site's rule (see *Codes's
catalog…*) holds: examples are varied content with pictures, so cards; the
intentions are an index, so cells sharing borders.

**Why not Doks.** Doks' link cards carry a title, a line and an icon. The map
needs arrows and a loop, and the example cards a picture, code icons, facts
and a reference: none of which a link card can hold.

**Accessibility and progressive enhancement.** HTML and CSS only, from the
home tokens (both colour modes, measured contrast). The map's arrows and loop
are hidden from assistive technologies; a visually hidden sentence says the
same. Without the stylesheet the map reads as a caption and three linked
paragraphs. The introduction is body text, not part of the drawing, so it
reads and translates as the rest of the page. The map and the grids keep to
the text's width, like images: at the column's full width they stuck out on
the right only. The map lays out by its own width (container query), as the
page's sidebar and rail take room the viewport does not show; the loop under
the row needs subgrid, and browsers without it show its label as a line under
the last topic, as phones do. The drifting dashes and the picture zoom only
run for visitors who have not asked for reduced motion.

**Examples in a row.** Once a script runs, a group's cards line up in one
row, the next card peeking in, slid by two round arrow buttons over its
edges; the edges fade where cards are hidden, and the scrollbar is hidden,
as these already say there is more. Touch, trackpad and Tab still scroll it,
and cards snap into place. Without the script (or `ResizeObserver`) the
cards stay a grid, all in view, and the buttons stay hidden. Not Bootstrap's
carousel, which Doks bundles: it shows one slide at a time and hides the
rest without its script, while this row shows several cards and needs none.

**Where in the code.** Shortcodes `platform-map`, `examples` and `next-steps`;
partials `docs/*.html`; `_docs-landing.scss`; `js/diamond/example-carousel.js`. The map and the intentions are in the front matter of
`content/documentation/_index.*.md`; each runnable example declares itself in
its own `example` front matter (see the `write-content` skill).
