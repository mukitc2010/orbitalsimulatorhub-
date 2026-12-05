# Simulator components

Four Canvas 2D lessons share `client/src/lib/orbital/`. Rendering is separate from the physics. The embed widget uses the same Kepler module and does not import these React components.

## Run locally

From the repo root, after `npm ci`:

```bash
npm run dev:vite
```

Vite serves the site at `http://localhost:3000`. The API is not required for these pages.

| Page | URL |
|---|---|
| Keplerian orbit | http://localhost:3000/learn/orbital-mechanics |
| Same component, LEO/MEO/GEO context | http://localhost:3000/compare/orbits |
| Hohmann and bi-elliptic | http://localhost:3000/calculators |
| Same transfer, next to the solar-system lesson | http://localhost:3000/learn/how-solar-system-works |
| Ground track | http://localhost:3000/satellites |
| Coverage example (Starlink-like defaults) | http://localhost:3000/learn/how-satellites-work |
| Earth–Moon Lagrange points | http://localhost:3000/learn/aerospace |

`npm run test:run` covers the physics. `npm run build:client` builds the site, the embed script, and the prerendered HTML.

## KeplerOrbitSim

File: `client/src/components/simulators/KeplerOrbitSim.tsx`

| Prop | Type | Default | Meaning |
|---|---|---|---|
| `title` | string | `Keplerian orbit` | Heading above the canvas |
| `initialAltitudeKm` | number | `400` | Semi-major altitude, a − R |
| `initialEccentricity` | number | `0` | 0 to 0.9 on the slider |
| `initialInclinationDeg` | number | `51.6` | Orbit plane vs the equator |
| `initialRaanDeg` | number | `0` | Right ascension of the ascending node |
| `initialArgPerigeeDeg` | number | `0` | Argument of perigee |

LEO / MEO / GEO buttons set a circular orbit and a textbook inclination (51.6°, 55°, 0°). Readouts are period, vis-viva speed at the moving point, and perigee and apogee altitude. The dashed curve is the equator so inclination is visible. Animation pauses off-screen, when the tab is hidden, and when the user prefers reduced motion until they press Play.

Used on `/learn/orbital-mechanics` and `/compare/orbits`.

## HohmannTransferSim

File: `client/src/components/simulators/HohmannTransferSim.tsx`

| Prop | Type | Default |
|---|---|---|
| `title` | string | `Hohmann and bi-elliptic transfer` |
| `initialAltitude1Km` | number | `300` |
| `initialAltitude2Km` | number | GEO altitude from r = 42164.17 km |

Shows Δv of each burn, total Δv, and time of flight. Bi-elliptic adds a third burn and an apoapsis slider. A 300 km to GEO Hohmann is about 3.89 km/s. The numeric Hohmann form on `/calculators` is unchanged underneath the picture.

Used on `/calculators` and `/learn/how-solar-system-works`.

## GroundTrackSim

File: `client/src/components/simulators/GroundTrackSim.tsx`

| Prop | Type | Default |
|---|---|---|
| `title` | string | `Ground track and coverage` |
| `initialAltitudeKm` | number | `408` |
| `initialInclinationDeg` | number | `51.6` |
| `initialMinElevationDeg` | number | `10` |

Presets: ISS, Starlink, GPS, GEO. The footprint radius is R·α with α = acos((R/(R+h)) cos ε) − ε. The map is a schematic equirectangular drawing, not a survey coastline. Drag and J2 are omitted. GEO at i = 0 stays near one longitude because the period matches a sidereal day.

Used on `/satellites` and `/learn/how-satellites-work`.

## LagrangeSim

File: `client/src/components/simulators/LagrangeSim.tsx`

| Prop | Type | Default |
|---|---|---|
| `title` | string | `Earth–Moon Lagrange points` |

No other props. Buttons select L1–L5. The checkbox draws the zero-velocity curve of each equilibrium. Distance is from Earth’s center in a circular restricted three-body model with a 384,400 km separation. L1 is about 326,400 km from Earth. Earth and the Moon are drawn larger than scale.

Used on `/learn/aerospace`, under the JWST / L2 paragraph.

## Add a component to another page

1. Import it. Pages are lazy-loaded, so the simulator stays out of the main chunk until that route opens.
2. Render it above or beside the existing copy. Do not remove the headings already on the page.
3. Do not read `window` or create a canvas during render. These components start the animation in an effect and pause it when the section is off-screen.
4. Keep new formulas in `client/src/lib/orbital/` and add a case to `orbital.test.ts`. The React file should only draw and label.

```tsx
import { KeplerOrbitSim } from "../components/simulators/KeplerOrbitSim";

export function ExamplePage() {
  return (
    <div>
      <KeplerOrbitSim initialAltitudeKm={20200} initialInclinationDeg={55} title="GPS-like orbit" />
      {/* existing article */}
    </div>
  );
}
```

The embeddable one-line widget is a separate build. See `docs/embed-widget.md`.
