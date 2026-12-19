# CLAUDE.md

Context for working on the DIAMOND website (PEPR DIADEM digital platform), published at https://diamond-diadem.github.io/.

## Conventions to strictly follow

- If this file grows past about 60 lines, tell me and suggest which lines to cut or move into a skill.
- Accessibility is part of "done": AA contrast (the palette comments record measured ratios — verify before adding colours), visible `:focus-visible`, skip link, `.visually-hidden` for screen-reader-only text, `prefers-reduced-motion` guards on transitions.
- Comments explain *why*, not what.
- The website MUST follow a progressive enhancement approach, providing basic features to users with basic browser CSS and JS support, and increasing features as the supported features increase in the browser used.
- The website MUST be responsive under all circumstances.
- ALL MODIFICATIONS must be in agreement with the design of the website, unless specifically asked to design something on a new way.
- Use `hugo` and `clean-code` skills when writing code.
- Prefer to use solutions already provided by the Doks theme, and not custom ones, as long as the former are enough to achieve our objectives. And report each time you chose a custom solution over a Doks one, specifying why the choice.
- Other than this "Conventions" section, which you should not touch, you must update the rest of this document as pertinent: to fix inconsistencies or legacy issues introduced all along the way with the modifications, update the website structure, record my preferences, etc.

Read `Design_decisions.md` before changing a design choice it records; add a section for any new one.

## Branches: the most important thing to know

- **`main`** is the old website: in production (GitHub Pages deploys on every
  push), protected (PRs only), still receiving colleagues' content.
  **Never modify it** (commits, merges, rebases) unless asked explicitly.
- **`dev`** is the reworked website, where all the work happens; it will be
  fast-forward merged into `main` one day. The two diverged structurally:
  **never `git merge main` into dev**; port main's content by hand (skill
  `port-main-into-dev`).
- Commits read as written by the user alone: no `Co-Authored-By`, no "Generated
  with Claude Code". Never commit `package*.json` changes made by `npm install`.

## Stack and commands

- Hugo **extended** (0.172.2: mise here, both CI files) + Thulite Doks theme from
  `node_modules/@thulite/*`. Bootstrap 5, SCSS in `assets/scss/`.
- `npm run dev` serves http://localhost:1313. Build check, no WARN lines
  allowed: `PATH=$PWD/node_modules/.bin:$PATH hugo --gc -d <scratch dir>`
  (`sass` comes from `node_modules/.bin`; without it Hugo silently reuses the
  cached CSS, so add `--ignoreCache` when in doubt). A running `hugo server`
  holds the build lock: add `--noBuildLock`, and drop `--gc`, which deletes
  `resources/_gen` images the server still uses (it then fails until restarted).
- `npm run lint` is **not enforced**: do not reformat files with it.
- **Watch** `layouts/_partials/seo/schemas/blogposting.html`, a copy of
  `@thulite/seo` 2.4.3's: on module updates, re-compare, and delete it once
  theirs stops reading `.Params.title`/`.description` (2.4.4 still does).

## Layout and content

- French is the default language at the root, English under `/en/` (no `/fr/`).
  Every page is a pair `name.en.md` + `name.fr.md`: change both. Writing
  conventions per page type: skill `write-content`.
- Never publish a verbatim `/...` URL: staging lives under a subpath. Internal
  links go without language prefix through Hugo (Doks' link hook,
  `main/resolve-link.html` for `link-card`); unresolved ones warn. A new
  downloads folder outside `static/downloads` needs a mount in `module.yaml`.
- Page layout and navigation (content grid, breadcrumb trail, section
  sidebar, Services menu panel): skill `site-layout`.
- The home page's solution finder lists new codes, workflows, notebooks, guides
  and FAQ on its own; synonyms are optional (`data/finder.yaml`).
- Items of the home page diagrams open popups: `tip` names an entry of the
  section's `schema.tips` in `content/_index.*.md` (keys unique on the page).
  Few of them, and no two buttons to the same place.
- `content/privacy` and `content/terms` (legal notice) list every third-party
  service and storage key: update them when adding one.
- Each layout's `<main>` carries `id="main-content"`, the skip link's
  target (`main/page-top.html`, which also places the cookie banner).
