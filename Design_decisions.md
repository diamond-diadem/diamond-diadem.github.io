A record of the investigations behind the design decisions.

## Font size and number of characters in a line

**Decision.** Reading text (articles, documentation, code pages) is set in
Source Sans 3 at 20px (`1.25rem`; 18px below `md`), with a line height of 1.65
and 1.25em between paragraphs, in a column 42rem wide (`$content-measure`),
which gives about 80 characters per line.

**How it got there.** Until December 2026 the text was in Source Serif 4 at
18px, first in a 36rem column (about 66 characters), then, on request in
November 2026, in statamic.dev's 48.6rem (about 90). The sans-serif came with a
42rem column, at first still at 18px with a line height of 1.6: 89 characters a
line. The user found dense paragraphs hard to read. The letters were smaller
than in the rest of the site (20.25px), and long lines close together made blocks
of them. Larger text in the same column shortens the lines as well.

**What it costs.** Pages are about 10% longer. 80 characters are about the
limit of WCAG 1.4.8 (AAA, not part of the AA target), but still a little past the 45–75
range. To go further, narrow `$content-measure`: 36rem gives 69 characters.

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

**Measured on this site.** Width of the font the browser draws (Source Sans 3,
weight 450, 20px) on the paragraphs of the built content pages, about 210,000
characters in English and 236,000 in French, December 2026:

|    | Average width | Characters in 42rem | Lines once wrapped (median, 10th–90th percentile) |
|----|---------------|---------------------|---------------------------------------------------|
| EN | 0.419 em/char | 80                  | 76 (70–81)                                        |
| FR | 0.417 em/char | 80                  | 76 (70–81)                                        |

French text, despite its longer words, comes out the same. Source Serif 4,
measured the same way in November 2026, took 0.476 em/char in English and 0.473
in French.

**Font size.** In Rello, Pielot and Marcos's study (CHI 2016, "Make It
Big!"), readability and comprehension on the web kept improving as font size
grew up to 18 points, and comprehension suffered at 10–12. An earlier study
by the same group (2013, readers with dyslexia) found gains up to 18 and none
beyond. Those are points: 18 of them are 24px, so 20px is still on the side
where larger helped. Phones keep 18px, or too few words fit on a line. Interface text (menus, the contents rail, cards)
stays smaller, so it does not compete with the text.

**Line height.** WCAG 1.4.8 asks for at least 1.5 within paragraphs. The
longer the line, the more space the eye needs to find the start of the next
one, so body text uses 1.65. Headings keep a tighter 1.25.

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
- The text is padded 2.2rem inside its column and capped at `$content-measure`
  (42rem; statamic.dev's 48.6rem until December 2026), centred; the trail is aligned on it.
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
shouting, and they hid the titles' own case (FEniCS, n2p2). Every step is a
link. A codes category has no page of its own, so its step opens the codes
catalog with only its tag switched on (`/codes/?tag=visualisation`,
`main/step-url.html`); without JavaScript the catalog lists every code.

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
the text is centred in it and the services panel sits at its foot.

**Why.** The hero was sized by its content, which fills a laptop screen but
leaves it squeezed at the top of a large monitor, with the next section
showing under it. Filling the screen changes nothing where the content is
already taller than the screen (laptops, phones, where it is not applied at
all). The cap stops a portrait or very tall monitor from pulling the text and
the panel so far apart that they stop reading as one block. `100svh` is used
where supported, so mobile browser bars are not counted; `100vh` is the
fallback.

**Where in the code.** `.home-hero` in `assets/scss/diamond/_home.scss`.

## The home hero is a crystal landscape

**Decision.** The hero shows a short title and one sentence, centred in front
of a drawn landscape: faceted mountains at both sides, a graphene sheet as the
valley floor, and crystals growing from behind the services panel. Chosen in
December 2026 among ten prototypes (index, demonstration, mosaic, polycrystal,
diffraction pattern, journal plate, energy landscape...). The composition
follows statamic.com's hero: scenery framing the title, light behind the text,
objects meeting the panel, a slight parallax. The subject is ours, and
soberer.

**Why.** The eye went to the large logo before the title, though the header
already shows the gem, and the paragraph repeated the services listed right
below it. Management also found the title too long and the logo too loaded.
So the title loses "research in" (French: "la recherche en"), the logo
leaves, the paragraph becomes one sentence, and the note on who may use what
becomes two labelled entries under the panel (`hero.access`).

An earlier title, "You focus on the research. We take care of the technical
side", was dropped for sounding too commercial for a public project.

**It replaces the animated lattice** (a canvas honeycomb that melted and
recrystallised, November 2026): motion behind the text competed with it. The
only motion left is the parallax, a few pixels following the mouse.

**Progressive enhancement and accessibility.** The scene is inline SVG
colored by CSS custom properties, so it follows the theme toggle, loads no
image and is hidden from assistive technologies. Without JavaScript, on touch
screens and under `prefers-reduced-motion: reduce` it stays still. The light
behind the text keeps its contrast where the mountains pass.

**Custom over Doks.** Doks has no illustrated hero, so this is custom.

**Where in the code.** `home/hero.html`; `assets/svgs/home/hero-landscape.svg`
and `hero-crystals.svg`; colors in the `home-scene-skin` mixin of
`_home.scss`; `assets/js/diamond/hero-parallax.js`.

## Who may use what sits under the hero's panel, on the page

**Decision.** "Open to everyone" and "Priority to PEPR DIADEM members" are no
longer a second row of the services panel (December 2026): they stand under
it, on the plain page, on either side of a small diamond on a fading hairline.
Below `md` they stack, without the diamond. The landscape fades out behind the
panel, so nothing passes behind the text.

**Why.** Everything in the panel is a link except this row, which looked like
two more. Outside, it reads as a note, and the panel holds only the services.

**Custom over Doks.** Doks has no such pair of notes, so this is custom.

**Where in the code.** `.home-access` and `$home-access-room` (what the
landscape leaves clear) in `assets/scss/diamond/_home.scss`; `home/hero.html`.

## The header is only words on the sky

**Decision.** The header has no background, edge or shadow of its own. Every
page opens under the sky of the home hero, which dissolves into the page over
15rem, so it is nearly gone at the title (24rem at first, which tinted the
text below). The menu is set at 17px, smaller than the text, with
lighter icons and brand. The colored strip above the header is off
(`headerBar: false`, a Doks option), and the titles of the FAQ and the news
stand on the sky instead of in a tinted panel.

**Why.** The header was a lavender band with a honeycomb and a shadow, from
before the home page was redesigned: going from the home page to another one
looked like changing sites. The model is Apple's restraint: one soft light
ties the pages together, and the content comes first.

**Tried and dropped (December 2026).** The sky in a band standing on the low
ridge of the home page's sections: more decoration, where less was needed.

**Progressive enhancement and accessibility.** One CSS gradient on `body`: no
request, script or animation. Menu links have at least 8:1 on the sky, the
muted text of the pages at least 5.3:1.

**Custom over Doks.** Doks' header is a plain opaque bar, so this is custom.

**Where in the code.** `assets/scss/diamond/_site-header.scss`, `.page-hero`
in `_home.scss`; the sky's colors in `_scenery.scss`.

## A stalactite drips in the header of content pages

**Decision.** From `xl` (1220px) up, a small, uneven cluster of crystals hangs
from the top of every page but the home page, between the menu and the header actions
(December 2026). Every 14 seconds a drop swells at its tip, falls into the
empty sky above the title and leaves a ripple.

**Why.** The header is only words on the sky: this brings the crystals of the
home hero to the other pages, in the same colors, in room nothing else uses.

**Progressive enhancement and accessibility.** Inline SVG moved by CSS alone,
hidden from assistive technologies, and it takes no clicks. The drop moves for
under four seconds, then rests for ten. Under `prefers-reduced-motion: reduce`
it stays hanging from the tip.

**Custom over Doks.** Doks has no header illustration, so this is custom.

**Where in the code.** `assets/svgs/header-stalactite.svg`,
`assets/scss/diamond/_header-stalactite.scss`, `header/header.html`.

## The hero's first button finds a solution, not a page

**Decision.** The hero's buttons are "Find my solution", which opens a dialog,
and "Ask for help", which leads to the contact page. "Read the docs" left the
hero; the header keeps it. The dialog says "Tell us what brings you here" and
offers, in this order: a search field, the services as square buttons worded as
needs ("I'm looking for a code"), and a person to ask.

**Why.** Visitors found that the page caught their attention, then turned
informative and left them nothing to do. The dialog keeps the initiative with
them. An assistant was the first idea, but the site is static and runs no AI.

**It must evolve with the site.** A first version unfolded each question into
hand-picked answers (codes by scale, guides by machine, workflows by subject).
It was dropped the same day: every new page meant revisiting it. A list of quick
questions went too, as it led to the same four pages as the buttons. Now the
buttons come from `hero.services`, and the search lists pages
by itself; only synonyms are written by hand, and they are optional.

**A search that takes sentences.** The site search looks for words in pages; this
one looks for the page that answers. It drops empty words ("how do I"), weighs
rare words more, tolerates typos, and knows synonyms in both languages
(`data/finder.yaml`). It only suggests codes, workflows, notebooks, guides, FAQ
and service pages, six at most, and a code comes with its tutorial. Enter
opens the first one.

**No dead end.** The dialog always offers to search every page (the site search
opens with the same words) and to ask for help: the words typed then open the
message of the contact form, through session storage (listed in the privacy
policy).

**Progressive enhancement and accessibility.** Without JavaScript the button's
link shows the dialog through `:target`, without the search field. With it, a native `<dialog>` holds the focus,
closes on Escape and gives the focus back. Touch screens do not focus the field,
whose keyboard would cover the buttons. Text is at least 4.5:1 in both color
modes. `#solution-finder` opens it
from a shared link.

**Custom over Doks.** Doks' search modal only does full-text search. The dialog is
native rather than Bootstrap's modal: the browser provides the same behavior, where
a script importing that modal would load a second copy of Bootstrap, next to
the one of the site search.

**Where in the code.** `finder` and `hero.services` in the home front matter.
`home/finder*.html`, `_solution-finder.scss`, `solution-finder.js` (dialog),
`solution-finder-match.js` (matching, on top of `catalog-search-rank.js`).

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
stacks into one column, its arrows pointing down. Since December 2026 the
items that open a popup are exposed too (next section).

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

**Side.** ML notebooks is mirrored, so consecutive services swap sides.

## The items of the home schemas open a popup

**Decision.** Eight items of the schemas open a small popup: a title, two or
three sentences, and two buttons, like those of the solution finder, to the
pages that go further. They are "lammps.sif", Workstation, Supercomputer and
"Full reproducibility" (codes), "WorkChain" and "Diffusion coefficient"
(workflows), the plot (notebooks) and Database (data). The buttons open a new
tab, so readers keep their place in the page, and say so.

**Few items, no repetition.** A first version made every item that looked like
a control clickable, fifteen popups in all: they soon led to the same pages,
all four of Data to the Data page. An item now opens a popup only if it leads
where no other popup does, so no two buttons share a destination. Data has a
single page, hence a single popup.

**Why.** Visitors were drawn to click on them and nothing happened. The popups
answer the question the item raises, and lead there.

**How they are told apart.** A plus sign, always there, which needs neither
motion, color nor a mouse. On top of it a glow runs along the border of each
item in turn, when the schema comes into view and every 18 seconds after that,
until a first popup has been opened. One round stays under five seconds, as
motion that starts by itself must (WCAG 2.2.2): four items take 3 s, and nine
would break it. None with reduced motion.

**Progressive enhancement.** Each item is a link to its popup, which CSS shows
through `:target` without JavaScript or popovers. With them it is a native
popover, closed by Escape or a click elsewhere, which gives the focus back. It
opens beside its item where CSS anchors exist, else in the middle of the screen,
and as a sheet at the foot on phones. `#tip-container` opens it from a shared link.

**Custom over Doks.** Doks has no popover of its own. Bootstrap's takes its
content from an attribute or a script, needs Popper, and shows nothing without
JavaScript.

**Where in the code.** `tip` on an item and `tips` in each `schema` of the home
front matter, `home/schema-trigger.html`, `home/schema-tip*.html`,
`home/need-buttons.html` (shared with the finder), `_home-schemas.scss` (items,
glow), `_schema-tips.scss`, `schema-tips.js`.

## Home services alternate with a band of the hero's sky

**Decision.** Every other service of the home page (Workflows, Data) lies on
a pale blue band (deep green in dark mode). The band rises from the section
above it as a low faceted ridge and ends on one long, shallow facet, like the
underside of a cut stone. News and FAQ are not services and stay on the page
color, sharing a single gap. Every section opens on its icon and name, the
same as in the hero panel. The last one, the call to contact, has no panel:
its title is set like the hero's, on a sky running down behind the mountains
of the footer.

**Why.** Readers could not tell when they had moved from one service to the
next: the beige tint was barely visible in light mode and invisible in dark
mode, and the name of each section was a small line of capitals. The ridge and the sky also tie the sections to the
hero above and the footer below.

**One palette, not a color per service.** Suggested and not kept (December
2026): four hues would compete with the logos of the codes, the diagrams and
the news pictures, mean nothing to a newcomer, and need a checked pair for
each color mode. Tone, ridge and icon mark the change without relying on hue.

**One ridge per band, at its top.** One at every boundary was tried: six in a
page turned a landmark into a pattern. At the foot, a straight edge looked
like a cut, and a fade into the page left no break before the next section;
the facet is a clear edge that does not repeat the ridge.

**Progressive enhancement.** The ridge and the facet are backgrounds drawn
in the stylesheet: no request, script or animation.

**Custom over Doks.** Doks has no section dividers or bands, so this is custom.

**Where in the code.** `assets/scss/diamond/_home-sections.scss`; `icon` of
each section in the home front matter, `home/section-header.html`.

## One voice: the serif is for large titles only

**Decision.** On every page, the large titles (page titles, home sections,
calls to act, the "Find my solution" dialog) are in Source Serif 4 at weight
500. Everything else is in Source Sans 3: reading text, the headings inside a
page, cards, menus and the footer.

**Why.** The home page took this pairing first (December 2026): bold
sans-serif titles over serif paragraphs under sans-serif labels changed voice
three times in a few lines, and readers found the combination unattractive.
Contact followed. Content pages kept the reverse, sans-serif headings over
serif text, so going from one to the other looked like changing sites; the
user chose one voice for the whole site. The sans-serif also sits closer to the
code, tabs and tables that fill the tutorials.

**A design choice, not a finding.** The research in "Font size and number of
characters in a line" is about size, line length and leading; it does not
compare serif with sans-serif.

**Headings inside a page stay sans-serif.** Readers scan for them in
tutorials, and at their size the light serif stands out less from the text.

**Where in the code.** `$font-family-display` (titles) and `$font-family-base`
in `_variables-custom.scss`; the `display-type` mixin in `_mixins.scss`,
applied to every `h1` in `_typography.scss`.

## The home shortcuts lead to the services' pages

**Decision.** The four shortcuts in the home hero lead to each service's own
page (`/codes`, `/workflows`, `/notebooks`, `/data`). Until December 2026 they
scrolled down to the home section presenting the service. Data comes last,
both among the shortcuts and among the sections, so the two read in the same
order.

**Why.** A visitor who already knows what they want gets there in one click;
the others meet the sections by scrolling.

**Where in the code.** `page` of each entry of `hero.services` in the home
front matter, `home/hero.html`.

## The home shortcuts follow the reader as a dock

**Decision.** Once the four shortcuts of the hero scroll off the screen, their
icons fly to a dock that stays in view, and fly back when the visitor returns.
From `xl` (1220px) up the dock stands on the left edge; below, it lies at the
bottom left. The icon of the service being read is filled, like the one opening
its section. Labels show on hover and keyboard focus. The links are the
shortcuts' own, to the services' pages.

**Why.** The home page is long and the header scrolls away with it, so the main
sections were out of reach after the first screen. The flight shows that the
dock is the same four buttons, not a new menu.

**A lane, not an overlap.** On a 1280px laptop the margin beside the text is
33px, narrower than the dock: from `xl` up the sections and the footer of the
home page leave it a lane on each side. Under that a lane would squeeze the
text, hence the bottom, where the footer has room under its last line.

**Two sets of icons.** The shortcuts stay in the hero and the dock has its own
copies; only the set in use is visible and focusable. Nothing on the page
shifts, and each icon is animated in the place it reaches, so it lands exactly
even while the page scrolls or the flight is interrupted.

**Progressive enhancement and accessibility.** Without JavaScript the dock
stays hidden, as it would only repeat the hero. Under
`prefers-reduced-motion: reduce` the icons change place without flying.
Keyboard focus in the dock goes to the matching shortcut when the dock hides.
Icons on their tiles: at least 6.2:1 in both color modes.

**Custom over Doks.** Doks has no dock, and Bootstrap's scrollspy only follows
links to anchors of the same page, so this is custom.

**Where in the code.** `home/dock.html`, `assets/scss/diamond/_home-dock.scss`,
`assets/js/diamond/home-dock.js`; links from `hero.services` in the home front
matter.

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

## The footer is the home landscape at dusk

**Decision.** Every page ends on a faceted mountain skyline whose foot is the
dark ground holding the footer: the summary, the four link columns and the
supporters strip, unchanged in content. The ground is navy in light mode and
deep green in dark mode, with a honeycomb lattice fading in on the right.
The France 2030 logo is larger (6rem) so its small print can be read. The
back-to-top button has a light ring that sets it off from the ground.

**Why.** The footer was a pale tint of the page with nothing to look at. The
skyline takes up the home hero's mountains, so the first and last things seen
belong together, and a dark ground marks clearly where the page ends. Doks
only offers a one-line footer with no illustration, so this stays custom. It
is one inline SVG (1.2 KB compressed) colored by CSS: no image request,
no script, no animation.

**Keep in step.** The footer carries a fixed `data-bs-theme="dark"`, since
its ground is dark in both modes: logos there always show their `logoDark`
variant. Give every new supporter one if its logo is dark.

**Where in the code.** `layouts/_partials/footer/footer.html`,
`assets/svgs/footer/skyline.svg`, `assets/scss/diamond/_site-footer.scss`,
`data/supporters.yaml`.

## The contact page is built from the home page's pieces

**Decision.** Since December 2026 the form of the contact page lies in the hero's
panel, with its ring and one cluster of crystals growing from behind it, and
the page ends on the closing sky running behind the footer's mountains. The
crystals stand at the left corner of the panel: at the right one they faced
the stalactite of the header, as if the two were one drawing. Who
may use what is the hero's pair of notes, read from the home front matter
(`hero.access`), instead of a sentence in the introduction.

**Why.** "Ask for help" in the hero leads here, and the page looked like
another site: serif labels, a warm grey consent box, a square button. It is a
short page to act on, so it takes the home page's scenery, which content pages
do without. No mountains behind the title: the sky and the
crystals are enough, and the form stays the first thing seen.

**Accessibility.** The edges of the fields are darker than the site's borders,
at least 3:1 on the card in both modes, since nothing else shows where a field
is. The crystals are hidden from assistive technologies.

**Custom over Doks.** Doks has no contact page or form, so this is custom. The
fields and the checkbox are still Bootstrap's.

**Where in the code.** `layouts/contact/list.html`, `contact/form.html`,
`home/access.html`, `assets/scss/diamond/_contact-form.scss`; the mixins
`home-scene-panel` (`_home.scss`) and `home-closing-sky` (`_home-sections.scss`).
