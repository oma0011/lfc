# Liberty Family Church

Static website and content-management UI for **Liberty Family Church** —
*Knowing God. Living Purpose.*

Both deliverables are self-contained, single-file static pages. There is **no
build step** — fonts and the React runtime (used only by the legacy multi-page
source) load from CDNs, and everything else is inlined. Open the HTML files
directly or serve the folder with any static host.

## Outputs

| Output | Path | Description |
| ------ | ---- | ----------- |
| **Site** | [`index.html`](index.html) | The public church website — hero, ministries, sermons, events, "Plan a visit" multi-step modal, and footer. Fully self-contained vanilla HTML/CSS/JS. |
| **CMS**  | [`cms/index.html`](cms/index.html) | The Liberty CMS — an admin UI for editing ministries, events, services, sermons, pages, people, media and forms. Self-contained vanilla HTML/CSS/JS. |

## Project structure

```
.
├── index.html              # → SITE (public website)
├── cms/
│   └── index.html          # → CMS (admin UI)
├── .nojekyll               # serve files verbatim on GitHub Pages
└── src/                    # design sources & alternate exports (not served)
    ├── react-multipage/    # earlier React + Babel multi-page version
    │   ├── index.html        loads the .jsx files below via Babel standalone
    │   └── *.jsx             shared tokens, pages, tweaks panel
    ├── exports/            # alternate single-file exports of the site
    │   ├── Liberty Family Church v2 (dev with tweaks).html   # = source of root index.html
    │   ├── Liberty Family Church v2 (for export).html
    │   ├── _export_src.html
    │   └── Liberty Family Church (standalone).html           # bundled, ~6 MB
    ├── screenshots/        # reference renders
    └── scraps/             # original design sketch
```

## Running locally

No tooling required. Either open the files in a browser, or serve the root so
relative paths resolve cleanly:

```bash
python3 -m http.server 8000
# Site:  http://localhost:8000/
# CMS:   http://localhost:8000/cms/
```

## Deploying

Any static host works (GitHub Pages, Netlify, Cloudflare Pages, S3). For
**GitHub Pages**, enable Pages on this branch with the root (`/`) folder — the
site serves at `/` and the CMS at `/cms/`. The included `.nojekyll` file keeps
Pages from rewriting the assets.

## Notes

- The site (`index.html`) ships with a hidden "tweaks" panel used by the design
  tool. It stays hidden in production — it only opens in response to the design
  tool's edit-mode message, never for normal visitors.
- The CMS is a front-end prototype: interactions (pane switching, editor
  hydration, toggles, filters) work client-side; it is not yet wired to a
  backend or persistence layer.
