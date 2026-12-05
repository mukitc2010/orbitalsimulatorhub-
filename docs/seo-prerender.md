# SEO prerender

The live site is a Vite + React SPA on Netlify. Before this change, routes without their own `index.html` were the homepage document: one title, one meta description, one canonical (`https://www.orbitalsimulatorhub.com/`), the homepage hreflang set, the homepage JSON-LD, and the homepage H1. The 5 Dec 2026 crawl found that on 120 of 173 live sitemap URLs, including 24 of 26 `/learn/*` pages, the live `/blog/*` posts, and `/research/*`. `/learn/quantum-physics-nasa` and `/research/dark-matter` were both HTTP 200 with that homepage head.

A route was “pre-rendered” only if Netlify already had a folder with `index.html`. This repo did not generate those folders. The homepage `<noscript>` also used a second H1 and the sentence “Enable JavaScript…”.

## Audit (source routes, before this build step)

| Area | Pre-rendered HTML in this repo before | What the browser did |
|---|---|---|
| `/learn/*` | No. All of these were the homepage shell, including `/learn/quantum-physics-nasa` | Client `SEOHead` could change `document.title` after JavaScript |
| `/research/*` | No. `/research/dark-matter` was not even a route here; the live URL was the SPA fallback | Research pages are client routes |
| `/simulator/*` | No per-route file in this repo. The live site had already prerendered some of these; this source still shipped one `index.html` | 3D views are client-only |
| `/exoplanets/*` | No route in this source. Live sitemap URLs fell through to the homepage shell | — |
| `/astronauts`, `/astronauts/:slug` | No per-route file in this repo | Client pages |
| `/planets`, `/planets/:slug` | No per-route file in this repo | Client pages |
| `/missions`, `/missions/timeline`, `/missions/:slug` | No per-route file in this repo | Client pages |
| `/blog`, `/blog/:slug`, `/blog/category/:category` | No per-route file. 14 dated slugs in the crawl were HTTP 404 | Client blog |

## What the build does now

`npm run build:client` now:

1. Writes `client/public/sitemap.xml` from `client/src/seo/proposed-sitemap.txt` (the writer’s 173 URLs, trailing slashes). The 14 dead blog URLs are not listed. `netlify.toml` sends those 14 paths to `/404.html` with status 404.
2. Runs Vite for the SPA.
3. Builds `dist/embed/orbit-widget.js`.
4. Runs `scripts/prerender.ts`. For every content path it writes `dist/<path>/index.html` with that route’s `<title>`, meta description, canonical, Open Graph and Twitter tags, hreflang (each href is that route, not `/`), WebPage + BreadcrumbList JSON-LD, one H1, and the server-rendered article. `@react-three/fiber` and `drei` are stubbed during this step so WebGL is not created. Canvas lessons render their text and a short “needs JavaScript” placeholder.
5. `scripts/verify-prerender.mjs` fails the build if the sample routes still wear the homepage head.

`client/src/seo/routeMeta.ts` is the typed meta source. `SEO_CONFIGS` and topic articles fill it. The writer’s overrides for `/learn/aerospace`, `/learn/how-gps-works`, and `/simulator` replace title, description, and H1. Blog posts are looked up from `blogPosts` at prerender time and, in the browser, by a dynamic import so the homepage bundle does not have to change strategy more than it already did. A content page with no meta does not receive the homepage title.

The client still mounts the interactive app into `#root` and hides `#seo-static` once JavaScript runs. Crawlers and noscript readers see the static article. The noscript block no longer says only “enable JavaScript”; it points at the lesson text and says the animations need JavaScript. The homepage noscript is a paragraph, not a second H1.

`/research/dark-matter` is a real page now (`TopicArticle`): the neutralino is described as a hypothesis that has not been discovered. The same pattern covers the other sitemap URLs that had no component here (`/exoplanets/*`, `/advanced-space`, `/simulator/quantum-lab`, `/simulators/habitable-zone`, `/simulators/solar-storm`, supersymmetry notes).

## Before / after

Crawl on 5 Dec 2026 (raw HTML):

| URL | Title | Canonical |
|---|---|---|
| `/learn/quantum-physics-nasa` | Orbital Simulator — Free 3D Orbit Sandbox | `https://www.orbitalsimulatorhub.com/` |
| `/research/dark-matter` | Orbital Simulator — Free 3D Orbit Sandbox | `https://www.orbitalsimulatorhub.com/` |

After `npm run build:client` on this branch, `scripts/verify-prerender.mjs` passed:

| URL | Title in the built file | H1 | Canonical |
|---|---|---|---|
| `/learn/quantum-physics-nasa/` | Quantum Physics in NASA Programs \| Clocks, Sensors, and Navigation | Quantum Physics in NASA Programs | `https://www.orbitalsimulatorhub.com/learn/quantum-physics-nasa/` |
| `/research/dark-matter/` | Neutralino Hypothesis — Dark Matter Note | Dark matter: the neutralino is still a hypothesis | `https://www.orbitalsimulatorhub.com/research/dark-matter/` |

The aerospace and GPS samples in the same check use the writer’s titles, not the homepage title.

## Local check

```bash
npm run build:client
node scripts/verify-prerender.mjs
```

Or open `dist/learn/quantum-physics-nasa/index.html` and `dist/research/dark-matter/index.html` and view source.
