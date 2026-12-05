# Orbit Bench embed widget

One widget, two ways to place it. The iframe is the one to copy first:

```html
<iframe title="Orbit Bench orbit" src="https://www.orbitalsimulatorhub.com/embed/orbit.html?a=26560&e=0.01&i=55" style="width:100%;min-height:480px;height:520px;border:0" loading="lazy"></iframe>
```

Molniya-like elements:

```html
<iframe title="Orbit Bench Molniya orbit" src="https://www.orbitalsimulatorhub.com/embed/orbit.html?a=26600&e=0.74&i=63.4" style="width:100%;min-height:480px;height:520px;border:0" loading="lazy"></iframe>
```

Script tag (mounts into a div you already have, or inserts one after the script):

```html
<div id="orbit-bench"></div>
<script
  src="https://www.orbitalsimulatorhub.com/embed/orbit-widget.js"
  async
  data-target="#orbit-bench"
  data-a="26560"
  data-e="0.01"
  data-i="55"
  data-theme="light"
></script>
```

`data-mode="iframe"` makes that same script inject the iframe instead of drawing inline. Use that when the host page’s Content-Security-Policy blocks inline module execution but allows frames.

After this branch is deployed (the owner deploys; this change does not):

| File | URL |
|---|---|
| Iframe page | `https://www.orbitalsimulatorhub.com/embed/orbit.html` |
| Script | `https://www.orbitalsimulatorhub.com/embed/orbit-widget.js` |
| Host-page demo | `https://www.orbitalsimulatorhub.com/embed-demo.html` |

Locally, `npm run dev:vite` serves the same paths on port 3000. `npm run build:client` writes `dist/embed/orbit-widget.js` and copies `dist/embed/orbit.html`.

## What it draws

A Canvas 2D projection of one Earth orbit. LEO, MEO, and GEO set a circular orbit (eccentricity 0) and a preset inclination. The altitude slider changes semi-major altitude and keeps eccentricity and inclination. Explicit `a`, `e`, and `i` override the preset. The dashed curve is the equator, so a nonzero inclination tilts the orbit. Readouts: vis-viva speed at the moving point, period, perigee altitude, apogee altitude. A “Powered by Orbit Bench” link opens `https://orbitalsimulatorhub.com` in a new tab with `rel="noopener"`.

The script paints inside a shadow root, so host CSS does not restyle the controls and the widget’s CSS does not leak out. There are no network calls after the script or iframe document loads. The animation uses `requestAnimationFrame`, pauses when the widget is off-screen or the tab is hidden, and starts paused when the visitor prefers reduced motion.

## Parameters

Same names on the iframe query string and on `data-` attributes. `alt` and `data-altitude` are the same field.

| Name | Unit | Range | Default | Bad value |
|---|---|---|---|---|
| `orbit` | LEO, MEO, or GEO | those three tokens | LEO | ignored, LEO stays |
| `alt` or `altitude` | km above the equator | clamped to 160 … so that a ≤ 500,000 km | 400 when LEO and `a` is absent | non-numeric ignored; out of range clamped |
| `a` | km, semi-major axis | ≥ 6,538.137 (radius 6,378.137 + 160) and ≤ 500,000 | preset semi-major axis | non-numeric ignored; otherwise clamped. Overrides `orbit` and `alt` |
| `e` | dimensionless | 0 ≤ e ≤ 0.999 | 0 | non-numeric ignored; otherwise clamped. 1 and above become 0.999 |
| `i` | degrees | 0 … 180 | 51.6 for LEO, 55 for MEO, 0 for GEO | non-numeric ignored; otherwise clamped |
| `theme` | `light` or `dark` | those two | `light` | anything else is light |
| `width` | CSS length | host-controlled | 100% of the container | script/host only |
| `height` | CSS length | host-controlled | about 280px inside the widget; set the iframe height yourself | script/host only |
| `data-target` | CSS selector | an element on the host page | a div inserted after the script | script only |
| `data-mode` | `inline` (default) or `iframe` | those two | inline shadow-DOM mount | script only |

Preset buttons after load replace `a`, `e`, and `i` with that preset’s circular orbit. Moving the altitude slider after that changes only `a`.

Examples:

- GPS-like: `?a=26560&e=0.01&i=55`
- Molniya-like: `?a=26600&e=0.74&i=63.4`
- Plain LEO: `?orbit=LEO` or no query
- MEO but higher: `?orbit=MEO&alt=25000` (no `a`)

## Bundle

Gzipped size of `dist/embed/orbit-widget.js` from this build: **4.87 KB** (11.51 KB minified). That is the whole widget, including the Kepler math. The site bundle is separate and is not loaded.

## Framing and headers

`netlify.toml` keeps `frame-ancestors 'self'` and `X-Frame-Options: SAMEORIGIN` for the rest of the site. `/embed/*` replaces those with `frame-ancestors *` so other sites can frame the iframe page. `/embed/orbit-widget.js` is served as `application/javascript` with `Access-Control-Allow-Origin: *`. This change does not deploy.

## Demo

`client/public/embed-demo.html` is a mock article with hostile CSS (`canvas { display: none }`, lime buttons). The inline widget is in a shadow root, so those rules do not apply. The iframe is a separate document. Open `/embed-demo.html` locally after `npm run dev:vite`.
