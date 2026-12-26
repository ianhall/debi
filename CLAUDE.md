# CLAUDE.md

Guidance for Claude when working on this repository. Read `README.md` first: it
covers the layout, fonts and heading classes, relative links, `bin/stamp-assets`
and previewing locally. This file adds how changes are made and what to watch out for.

## The site

- Debi Derryberry's website, https://debiderryberry.com. Plain static HTML, one
  stylesheet (`css/site.css`), two small scripts (`js/player.js`, `js/menu.js`). No build step and no
  framework; keep it that way unless asked.
- GitHub Pages publishes the `main` branch of `ianhall/debi` to the domain
  (`CNAME`). Anything merged into `main` is live about 45 seconds later.
- Ian (the owner) mostly codes in Ruby, so helper scripts go in `bin/` and are
  written in Ruby (see `bin/stamp-assets`).

## How to work

- **Ask before executing** when a request is ambiguous or has more than one
  reasonable design: Ian prefers a clarifying question first. Show options
  (mockup screenshots help for visual choices) and recommend one.
- **One branch and pull request per change**, branched from the latest `main`.
  Don't commit to `main` directly. Merge only when Ian says so; after merging,
  check the live site has picked up the change. GitHub deletes the branch
  automatically when its pull request is merged (repository setting), so there
  is no need to ask Ian to delete it.
- **Don't change wording or content** (captions, credits, prices, dates) unless
  asked. If something looks wrong, point it out and ask.
- **After editing `css/site.css` or anything in `js/`, run `bin/stamp-assets`** and
  commit the updated pages. Without it, browsers (especially Safari on iPad)
  keep showing the old stylesheet for up to 10 minutes.

## Checking changes

- Preview with `python3 -m http.server 8765` from the repo root. It can't seek
  within audio; GitHub Pages can.
- Look at every change at **phone (390px), iPad portrait (820px) and desktop
  (1280px)** widths. The phone layout starts below 768px (`@media (max-width: 767px)`
  in `css/site.css`). Ian checks on an iPhone and an iPad, both Safari.
- Validate the pages you touched, for example with `npx html-validate` (the
  recommended rules, apart from doctype case and tbody, pass on every page).
- Measure rather than eyeball when aligning things: rows of cards and videos
  must line up even when a caption wraps.

## Conventions and gotchas

- **The "☰ Menu" bar is sticky** (pinned to the top while scrolling); its list
  drops down over the page. Keep it in that strip above the header.
- **Header, menu and footer are copied into every page** (`index.html`,
  `*/index.html`; `404.html` has no footer). Change them everywhere.
- **Relative links only** (`../images/...` from sub-pages, `images/...` from the
  root pages), so the site also works under a sub-folder and from disk.
- **One font**: Open Sans. Headings use Open Sans Condensed ExtraBold
  (`font-stretch: 75%; font-weight: 800`). Page titles
  are `<h1 class="title">` (60px, 44px on phones, centred); section
  headings are `<h2 class="heading">` (38px, 32px on phones), aligned like
  the text they introduce. Don't add other fonts.
- **Colours** live in `:root` at the top of `css/site.css` (background
  `#d6a6d9`, gradient to `#ea7af0`, links `#0000ff`).
- **Class name clashes**: each page's `<main>` has a page class (`characters`,
  `bio`, `kids`, `music`, `events`, `autographs`, `contact`, `vo-help`). Don't
  reuse these names for components, and check `css/site.css` before adding a
  new class name.
- **Appearances**: one table row per event, in date order, dates written like
  `January 8 - 10 2027` (no comma), locations like `Grand Rapids, MI`. When an
  organiser runs several events (e.g. NostalgiaCon), include the city in the
  event name: `NostalgiaCon Grand Rapids`. The page has
  `<meta name="format-detection" content="telephone=no">` because iPhone Safari
  otherwise turns those dates into "Call?" links.
- **Characters**: pictures are transparent PNGs in `images/characters/`, shown in
  150px boxes (`object-fit: contain`); clips are in `audio/`. Each card and each
  video block is a flex column with the player or video pinned to the bottom so
  rows line up.
- **Honey Pig** (Debi's band, on the Country / Folk Music page) is always two
  words in text. Web addresses such as `@HoneyPigMusic` stay as they are.
- **KIDS badge**: the Debi Derryberry KIDS YouTube channel is marked with a
  yellow "KIDS" badge (footer on every page, and the Biography page).
- **Links**: keep Sweetwater affiliate tracking parameters as they are. Amazon
  and streaming links are plain product or album URLs.
- **Images**: keep files small; scale to about twice the size they are shown at.
