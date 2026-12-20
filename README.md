# debiderryberry.com

Source for https://debiderryberry.com — a plain static site (HTML, one CSS file,
two small JS files). No build step.

## Layout

| Path | What it is |
|---|---|
| `index.html`, `<page>/index.html` | The 9 pages. Each lives in its own folder so `/characters/` etc. work on any static host. |
| `404.html` | "Page not found" page. |
| `css/site.css` | The only stylesheet. Colours and fonts are defined at the top in `:root`. |
| `js/player.js` | The audio player on the Characters page (play/pause, progress bar). Without JavaScript the browser's own player is shown. |
| `js/menu.js` | Closes the open "☰ Menu" when you tap elsewhere or press Esc. Loaded on every page. |
| `images/` | All pictures. `images/icons.svg` holds the social media icons. |
| `audio/` | The 23 character voice clips. |

Fonts and headings: the site uses one font, Open Sans. Headings use its
Condensed ExtraBold style (75% width, weight 800). Each page has one title, `<h1 class="title">`, and section
headings use `<h2 class="heading">` (add `center` when the heading spans the page).

The header, menu and footer are repeated in every page. If you change one (for
example, add a menu item), make the same change in all of them.

All links between pages and to images, CSS and JS are relative (`css/site.css`,
`../images/logo.png`), so the site works at the domain root, under a sub-folder
such as `https://<username>.github.io/debi/`, and when opened straight from disk.
Keep new links relative too.

### After editing the CSS or JS

Pages link to the stylesheet and scripts with a version fingerprint, for example
`css/site.css?v=f578c648`. Browsers keep saved copies of these files, so the
fingerprint is what makes them fetch the new version straight away. After
changing `css/site.css`, `js/player.js` or `js/menu.js`, run this from the repository root:

    bin/stamp-assets

It updates the fingerprint on every page. Running it when nothing changed is
harmless.

Outside services still used: YouTube (videos), Google Fonts, Formspree (contact
form) and Calendly (coaching bookings).

## Preview locally

    python3 -m http.server 8000   # then open http://localhost:8000

(Python's server can't seek within audio clips; GitHub Pages can.)
