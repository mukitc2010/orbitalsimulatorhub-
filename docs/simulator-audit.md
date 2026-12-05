# Simulator audit

Audit of simulator, calculator, formula, mission, orbit, satellite, and Lagrange-related routes on this branch before the new visualizers, plus what this change adds. Status words:

- **Working** — a visitor can change inputs and see a moving, physics-based view.
- **Partial** — numbers, a static 3D scene, or a control panel, without the trajectory or map the topic implies.
- **Text** — explanation only.

| Route | File | Status before | What a visitor got |
|---|---|---|---|
| `/simulator` | `client/src/pages/Simulator.tsx` | Working | 3D Earth, LEO/MEO/GEO presets, play, Kepler propagation |
| `/simulator/mission-control` | `client/src/pages/OrbitMissionControl.tsx` | Working | Altitude and speed sliders, animated two-body orbit |
| `/simulator/swarm` | `client/src/pages/SpaceAGISwarmSimulator.tsx` | Working | WebGL swarm with play and time scale |
| `/simulator/ai-astronaut-robot` | `client/src/pages/AIAstronautRobotSimulator.tsx` | Working | Robot mission timeline |
| `/simulator/spacecraft` | `client/src/pages/SpacecraftOperations.tsx` | Working | WebGL spacecraft and repair robot |
| `/simulator/euler-lab` | `client/src/pages/EulerOrbitalLab.tsx` | Working | Euler vs RK4 orbit lab |
| `/simulator/quantum-space-agi` | `client/src/pages/QuantumSpaceAGISimulator.tsx` | Working | Quantum-assist scenario canvas (toy GR, not two-body) |
| `/quantum-space-agi/sim` | same file | Working | Same simulator |
| `/quantum-space-agi` | `client/src/pages/QuantumSpaceAGILab.tsx` | Partial | Landing page and CSS decoration, links onward |
| `/quantum-space-agi/scenario` | `client/src/pages/QuantumSpaceAGIScenario.tsx` | Partial | Scenario picker only |
| `/quantum-space-agi/compare` | `client/src/pages/QuantumSpaceAGICompare.tsx` | Text | Tells the reader to compare inside the simulator |
| `/asi-mission-control` | `client/src/pages/ASIMissionControl.tsx` | Partial | Chat that deep-links into `/simulator` |
| `/simulator/quantum-lab` | was missing; now `TopicArticle` | Text | Hydrogen 1s/2s/2p and Bell-state notes. No plot yet |
| `/calculators` | `client/src/pages/Calculators.tsx` | Partial | Numeric orbit, gravity, escape, Hohmann, delay fields. No drawing |
| `/formulas-library` | `client/src/pages/FormulaLibrary.tsx` | Partial | Formula cards and number fields |
| `/learn/formulas` | `client/src/pages/NewtonFormulas.tsx` | Partial | Sliders for F=ma, gravity, circular speed, escape |
| `/learn/how-solar-system-works` | `client/src/pages/HowSolarSystemWorks.tsx` | Partial | Animated solar system. Kepler and Hohmann sections were text |
| `/research/math-history` | `client/src/pages/MathHistory.tsx` | Partial | Conic canvas (eccentricity slider), not a full element set |
| `/play` | `client/src/pages/PlayLearn.tsx` | Partial | Places a satellite on the globe; propagation lives on `/simulator` |
| `/learn/orbital-mechanics` | `client/src/pages/LearnOrbitalMechanics.tsx` | Text | Kids / beginner / engineer tabs |
| `/compare/orbits` | `client/src/pages/CompareOrbits.tsx` | Text | LEO/MEO/GEO comparison table |
| `/learn/aerospace` | `client/src/pages/AerospaceReference.tsx` | Text | NASA, Newton, orbits. Lagrange mentioned only as JWST at L2 |
| `/satellites` | `client/src/pages/RealSatelliteData.tsx` | Text | ISS, Starlink, GPS, GEO fact cards |
| `/learn/how-satellites-work` | `client/src/pages/HowSatellitesWork.tsx` | Text | Why satellites stay up |
| `/learn/how-gps-works` | `client/src/pages/HowGPSWorks.tsx` | Text | GPS explainer (copy updated in this change; still no constellation view) |
| `/learn/how-iss-works` | `client/src/pages/HowISSWorks.tsx` | Text | Station systems |
| `/learn/how-starlink-works` | `client/src/pages/HowStarlinkWorks.tsx` | Text | Constellation explainer |
| `/learn/satellite-tutorial` | `client/src/pages/SatelliteTutorial.tsx` | Text | Link hub |
| `/learn/how-nasa-launches-satellite` | `client/src/pages/HowNASALaunches.tsx` | Text | Launch sequence |
| `/missions` | `client/src/pages/MissionList.tsx` | Text | Mission index |
| `/missions/timeline` | `client/src/pages/MissionTimeline.tsx` | Text | Filterable timeline, no trajectory |
| `/missions/:slug` | `client/src/pages/MissionDetail.tsx` | Text | Crew and dates |
| Lagrange (no route) | — | Text | Only mentions inside aerospace, blog, and AstroBot |

There was no Hohmann animation, no ground track, and no Earth–Moon Lagrange view.

## Added in this change

| Component | Route | Status now |
|---|---|---|
| `KeplerOrbitSim` | `/learn/orbital-mechanics`, `/compare/orbits` | Working. Elements, vis-viva, period, perigee, apogee |
| `HohmannTransferSim` | `/calculators`, `/learn/how-solar-system-works` | Working. Hohmann and bi-elliptic, Δv and time of flight |
| `GroundTrackSim` | `/satellites`, `/learn/how-satellites-work` | Working. Track plus footprint from altitude and elevation |
| `LagrangeSim` | `/learn/aerospace` | Working. L1–L5 and zero-velocity curves in the rotating frame |
| Embed widget | `/embed/orbit.html`, `/embed/orbit-widget.js` | Working mini Kepler view. See `docs/embed-widget.md` |

Existing text on those pages is still there.

## Physics checks

Constants: μ = 398600.4418 km³/s², Earth equatorial radius 6378.137 km, Earth–Moon distance 384400 km.

| Check | Result |
|---|---|
| ISS period at 408 km altitude (a = 6786.137 km) | **92.72 min** |
| Circular speed at 400 km | **7.67 km/s** |
| Hohmann 300 km LEO → GEO (r = 42164.17 km) | **Δv₁ 2.426 km/s, Δv₂ 1.467 km/s, total 3.893 km/s**, flight **5.28 h** |
| Bi-elliptic via 100,000 km on that same pair | Higher Δv than Hohmann, as expected for this radius ratio |
| Earth–Moon L1 distance from Earth | **326,390 km** |
| L4 distance from Earth | 384,400 km (one Earth–Moon separation) |
| Jacobi constant on a short CR3BP integration | conserved to better than 1e-6 |

## Still text-only, ranked for a next build

1. **`/learn/how-gps-works`** — one GPS-like orbit can be opened from Compare and the embed (`a=26560&e=0.01&i=55`). The page still has no six-plane constellation or “satellites in view” counter.
2. **`/learn/how-starlink-works`** — many shells and a moving footprint, not one satellite.
3. **`/missions/:slug` and `/missions/timeline`** — launch and coast arcs (Earth–Moon for Apollo) would match the mission pages.
4. **`/learn/how-solar-system-works` Hohmann section** — the new sim is an Earth-orbit transfer. An Earth–Mars heliocentric ellipse is still only text (~5.5 km/s, ~8.5 months in the copy).
5. **`/quantum-space-agi/compare`** — empty of a side-by-side run.
6. **`/simulator/quantum-lab`** — hydrogen radial curves (1s, 2s, 2p, −13.6 eV) are described and not drawn.
7. **`/simulators/habitable-zone` and `/simulators/solar-storm`** — short lessons. A luminosity slider and a drag-vs-altitude sketch are the natural next pictures. Orbit Bench itself stays two-body and does not add drag.

## Candidate, not built

The 5 Dec 2026 quantum research brief (`quantum-space-tech-brief`) calls out a **clock-error-to-navigation-error** visualizer: range error ≈ c·Δt, with 1 ns ≈ 30 cm, tied to GPS and deep-space clocks. It is the best quantum add-on and was not implemented. The GPS page now states the ~38 μs/day relativity offset in prose only.
