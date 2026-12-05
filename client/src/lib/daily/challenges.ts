import { escapeSpeedKmS } from "../../../../shared/orbitEngine";
import {
  AU,
  EARTH_RADIUS,
  MU,
  SOLAR_MU,
  circularSpeed,
  hohmannBurns,
  hohmannDeltaV,
  orbitPeriod,
} from "../spaceMath/engine";

export interface TriviaChallenge {
  id: string;
  kind: "trivia";
  title: string;
  prompt: string;
  choices: { id: string; label: string }[];
  correctChoiceId: string;
  explanation: string;
  citation: string;
}

export interface PuzzleChallenge {
  id: string;
  kind: "puzzle";
  title: string;
  prompt: string;
  unit: string;
  answer: number;
  explanation: string;
  citation: string;
}

export interface MissionChallenge {
  id: string;
  kind: "mission";
  /** Index into generateMissions(), which builds the prompt and answer for this UTC seed. */
  slot: number;
}

export type BankEntry = TriviaChallenge | PuzzleChallenge | MissionChallenge;

const r400 = EARTH_RADIUS + 400;
const v400 = circularSpeed(r400);
const escape400 = escapeSpeedKmS(r400);
const period400 = orbitPeriod(r400) / 60;
const leoGeo = hohmannDeltaV(6771, 42164);
const mars = hohmannBurns(AU, 1.524 * AU, SOLAR_MU);
const marsDays = mars.tofSeconds / 86400;
const surfaceEscape = escapeSpeedKmS(EARTH_RADIUS);

const citeMu = "NASA Earth fact sheet: GM = 3.986004418×10^5 km³/s². Radius in these puzzles uses the site mean, 6371 km.";
const citeVisViva = "Vis-viva equation, v² = μ(2/r − 1/a). For a circle, a = r, so v = √(μ/r). Vallado, Fundamentals of Astrodynamics and Applications.";
const citeHohmann = "Hohmann transfer: two tangential burns on an ellipse tangent to both circular orbits. Coast time is half the transfer period, π√(a³/μ). Vallado.";

function trivia(
  id: string,
  title: string,
  prompt: string,
  correct: string,
  wrong: [string, string, string],
  explanation: string,
  citation: string,
): TriviaChallenge {
  return {
    id,
    kind: "trivia",
    title,
    prompt,
    choices: [
      { id: "a", label: correct },
      { id: "b", label: wrong[0] },
      { id: "c", label: wrong[1] },
      { id: "d", label: wrong[2] },
    ],
    correctChoiceId: "a",
    explanation,
    citation,
  };
}

export const CHALLENGE_BANK: BankEntry[] = [
  trivia("ecc-circle", "Circular orbits", "What is the eccentricity of a perfect circle?", "0", ["1", "0.5", "It depends on the altitude"], "A circle is the ellipse with both foci at the center, so e = 0.", "Conic-section definition used in two-body orbital elements. Vallado."),
  trivia("geo-equator", "Staying over one spot", "A geostationary satellite has to orbit above which line?", "The equator", ["The prime meridian only", "A line of latitude at 51.6°", "Either pole"], "The orbit plane must match Earth's equator. Any inclination makes the satellite wander north and south.", "Geostationary orbit: circular, equatorial, period of one sidereal day. NASA."),
  trivia("iss-inc", "Station plane", "About what inclination does the ISS fly?", "51.6°", ["0°", "28.5°", "98°"], "The station's orbit is tilted about 51.6° so Russian and U.S. launch sites can both reach it.", "NASA ISS facts: inclination 51.6°."),
  trivia("energy-sign", "Bound or not", "What does a negative specific mechanical energy mean?", "The orbit is a closed ellipse", ["The spacecraft has already escaped", "The path is a straight line", "The period is exactly one day"], "Energy ε = v²/2 − μ/r. ε < 0 is an ellipse, ε = 0 a parabola, ε > 0 a hyperbola.", "Two-body specific energy. Bate, Mueller, and White; Vallado."),
  trivia("hohmann-burns", "The efficient transfer", "How many impulsive burns does a classic Hohmann transfer use?", "Two", ["One", "Three", "It is a continuous low thrust"], "One burn leaves the inner circle. The second circularizes at the outer orbit. The coast between them is half an ellipse.", citeHohmann),
  trivia("slingshot-frame", "Gravity assist", "During a gravity assist, what stays the same in the planet's frame?", "The speed relative to the planet (v∞)", ["The heliocentric speed", "The spacecraft mass", "The planet's orbital period"], "The planet turns the incoming hyperbola. v∞ changes direction, not magnitude. Heliocentric speed can still go up or down.", "Patched-conic gravity assist. Curtis, Orbital Mechanics for Engineering Students, and NASA flyby notes."),
  trivia("gps-regime", "Where GPS lives", "GPS satellites fly in which orbit regime?", "Medium Earth orbit", ["Low Earth orbit", "Geostationary orbit", "A lunar transfer"], "The GPS constellation is near 20,200 km, between LEO and GEO.", "NASA/USSF GPS orbit: medium Earth orbit, about 20,200 km altitude."),
  trivia("apogee", "Farthest point", "Apogee is which point of an Earth orbit?", "The farthest point from Earth", ["The closest point", "The point over the equator", "The burn that raises perigee"], "Apoapsis is the far end. Around Earth that point is called apogee. Perigee is the near end.", "Standard orbital-element vocabulary. Vallado."),
  trivia("perigee", "Closest point", "Perigee is which point of an Earth orbit?", "The closest point to Earth", ["The farthest point", "The ascending node", "Escape speed"], "Periapsis is the near end of the orbit.", "Standard orbital-element vocabulary. Vallado."),
  trivia("polar", "Looking straight down the poles", "What inclination is a polar orbit?", "90°", ["0°", "51.6°", "180° only"], "At 90° the orbit plane stands over the poles and, over time, can see the whole Earth.", "Inclination is the tilt of the orbit plane. 90° is polar. Vallado."),
  trivia("leo-period", "A quick lap", "About how long does one low Earth orbit take?", "About 90 minutes", ["About 12 hours", "About 24 hours", "About 27 days"], "Near 400 km the period is roughly an hour and a half. The ISS is close to 93 minutes.", citeMu + " Period T = 2π√(a³/μ)."),
  trivia("escape-surface", "Leaving Earth", "Escape speed from Earth's surface is closest to which value?", "11.2 km/s", ["7.7 km/s", "3.1 km/s", "30 km/s"], "v_esc = √(2μ/r). At the mean surface that is about 11.2 km/s, which is √2 times circular speed.", citeMu),
  trivia("sidereal", "The stellar day", "A sidereal day, compared with a mean solar day, is", "A little shorter, about 23 h 56 min", ["Exactly 24 hours", "About 27.3 days", "Half a solar day"], "Earth must turn a bit more than 360° relative to the stars to face the Sun again. GEO uses the sidereal period.", "Sidereal day ≈ 86164 s. Explanatory Supplement / Vallado GEO period."),
  trivia("c3", "Departure energy", "Characteristic energy C3 is", "v∞ squared", ["The circular speed", "The Hohmann coast time", "The planet's radius"], "C3 = v∞². It is the energy left after escaping the planet, used on launch-vehicle performance charts.", "NASA launch-vehicle and trajectory usage of C3."),
  trivia("oberth", "Where a burn pays off", "The Oberth effect says a rocket burn gives more energy when it happens", "Deep in a gravity well, at high speed", ["Far from every planet, almost at rest", "Only during a plane change", "Only in the atmosphere"], "Burning where you are already moving fast changes kinetic energy more, because power is thrust times speed.", "Oberth effect. Hermann Oberth; standard astrodynamics texts."),
  trivia("jwst-l2", "A quiet parking spot", "Where does the James Webb Space Telescope orbit the Sun?", "Near the Sun–Earth L2 point", ["In low Earth orbit", "At geostationary altitude", "In orbit around Mars"], "L2 stays on the night side of Earth, about 1.5 million km out, so the telescope can keep its sunshield pointed at the Sun.", "NASA JWST mission: halo orbit around Sun–Earth L2."),
  trivia("tsi", "The rocket equation", "Who is the rocket equation Δv = ve ln(m0/mf) named for?", "Tsiolkovsky", ["Kepler", "Hohmann", "Newton only"], "Konstantin Tsiolkovsky wrote the ideal rocket equation relating exhaust speed and mass ratio to Δv.", "Tsiolkovsky rocket equation, 1903."),
  trivia("moon-month", "Around Earth", "About how long is one sidereal orbit of the Moon?", "27.3 days", ["24 hours", "29.5 days only", "365 days"], "The sidereal month is about 27.3 days. The synodic month (new moon to new moon) is about 29.5 days.", "NASA Moon fact sheet: sidereal orbit period 27.322 days."),
  trivia("synodic-mars", "The next launch window", "Earth and Mars line up for a similar Hohmann window about every", "26 months", ["27 days", "90 minutes", "11 years"], "The synodic period of Earth and Mars is about 780 days, a bit over two years.", "NASA Mars fact sheet: synodic period about 779.9 days."),
  trivia("isp", "Engine efficiency", "Specific impulse is usually quoted in which unit?", "Seconds", ["Kilometers per second squared", "Kilograms", "Degrees"], "Isp in seconds is exhaust speed divided by standard gravity, 9.80665 m/s².", "NIST/CODATA standard gravity g0 = 9.80665 m/s². Sutton, Rocket Propulsion Elements."),
  {
    id: "puzzle-circ-400",
    kind: "puzzle",
    title: "Parking speed",
    prompt: `A spacecraft is 400 km above Earth. Earth radius R = ${EARTH_RADIUS} km and μ = ${MU} km³/s². What circular speed, in km/s, keeps it there?`,
    unit: "km/s",
    answer: v400,
    explanation: `r = ${r400} km. v = √(μ/r) = ${v400.toFixed(4)} km/s.`,
    citation: citeVisViva,
  },
  {
    id: "puzzle-esc-400",
    kind: "puzzle",
    title: "Leaving from the station",
    prompt: `From the same 400 km altitude (r = ${r400} km, μ = ${MU} km³/s²), what speed in km/s escapes Earth on a parabola?`,
    unit: "km/s",
    answer: escape400,
    explanation: `v_esc = √(2μ/r) = √2 × v_circular = ${escape400.toFixed(4)} km/s.`,
    citation: citeMu + " Escape speed is √2 times circular speed at the same radius.",
  },
  {
    id: "puzzle-period-400",
    kind: "puzzle",
    title: "One revolution",
    prompt: `How many minutes does one circular orbit take at r = ${r400} km with μ = ${MU} km³/s²?`,
    unit: "min",
    answer: period400,
    explanation: `T = 2π√(r³/μ) = ${(period400 * 60).toFixed(1)} s = ${period400.toFixed(3)} min.`,
    citation: citeMu + " Kepler's third law for a circular orbit.",
  },
  {
    id: "puzzle-hohmann-total",
    kind: "puzzle",
    title: "Up to GEO",
    prompt: "A coplanar Hohmann transfer runs from r1 = 6771 km to r2 = 42164 km, μ = 398600.4418 km³/s². What is the sum of the two burn magnitudes, in km/s?",
    unit: "km/s",
    answer: leoGeo,
    explanation: `Δv = Δv1 + Δv2 = ${leoGeo.toFixed(4)} km/s.`,
    citation: citeHohmann,
  },
  {
    id: "puzzle-mars-days",
    kind: "puzzle",
    title: "Coast to Mars",
    prompt: `A solar Hohmann coast goes from 1 AU to 1.524 AU. 1 AU = ${AU} km and solar μ = ${SOLAR_MU} km³/s². Ignore the planets' own gravity. How many days is the coast?`,
    unit: "days",
    answer: marsDays,
    explanation: `a = (r1 + r2) / 2. t = π√(a³/μ) = ${marsDays.toFixed(2)} days.`,
    citation: "Mars semi-major axis 1.524 AU (NASA planetary fact sheet, rounded). Solar GM from the IAU/DE value used on this site. Hohmann half-period.",
  },
  {
    id: "puzzle-surface-escape",
    kind: "puzzle",
    title: "From the ground",
    prompt: `Escape speed at Earth's mean surface. R = ${EARTH_RADIUS} km, μ = ${MU} km³/s². Answer in km/s.`,
    unit: "km/s",
    answer: surfaceEscape,
    explanation: `√(2μ/R) = ${surfaceEscape.toFixed(4)} km/s.`,
    citation: citeMu,
  },
  { id: "mission-insertion", kind: "mission", slot: 0 },
  { id: "mission-ellipse", kind: "mission", slot: 1 },
  { id: "mission-transfer", kind: "mission", slot: 2 },
  { id: "mission-plane", kind: "mission", slot: 3 },
  { id: "mission-fuel", kind: "mission", slot: 4 },
  { id: "mission-interplanetary", kind: "mission", slot: 5 },
];
