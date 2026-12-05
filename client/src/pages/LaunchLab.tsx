import { useEffect, useMemo, useState } from "react";
import { EarthVisualization, type SatelliteState } from "../components/EarthVisualization";
import { LabLinks } from "../components/labs/LabLinks";
import { EARTH_RADIUS_KM } from "../../../shared/const";
import { advanceOrbitalState, createOrbitalState, sampleOrbitPath } from "../orbitPhysics";
import { gradeLaunch } from "../lib/labs/launch";
import { loadLabProgress, recordLabResult } from "../lib/labs/progress";

const SCALE = EARTH_RADIUS_KM;

function scenePoint(x: number, y: number, z: number): [number, number, number] {
  return [x / SCALE, y / SCALE, z / SCALE];
}

export function LaunchLab() {
  const [altitudeKm, setAltitudeKm] = useState(400);
  const [speedKmS, setSpeedKmS] = useState(7.67);
  const [playing, setPlaying] = useState(false);
  const [state, setState] = useState(() => createOrbitalState(400, 7.67));
  const [latched, setLatched] = useState({ circular: false, escape: false });
  const [saved, setSaved] = useState(() => Boolean(loadLabProgress(localStorage).launch.completedAt));
  const grade = gradeLaunch(altitudeKm, speedKmS);
  const path = useMemo(() => sampleOrbitPath(createOrbitalState(altitudeKm, speedKmS)).map((point) => scenePoint(point[0], point[1], point[2])), [altitudeKm, speedKmS]);

  useEffect(() => {
    setState(createOrbitalState(altitudeKm, speedKmS));
    setPlaying(false);
  }, [altitudeKm, speedKmS]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setState((current) => advanceOrbitalState(current, 20).state);
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    setLatched((current) => ({
      circular: current.circular || grade.matchedCircular,
      escape: current.escape || grade.matchedEscape,
    }));
  }, [grade.matchedCircular, grade.matchedEscape]);

  useEffect(() => {
    if (!latched.circular || !latched.escape || saved) return;
    recordLabResult(localStorage, "launch", true);
    setSaved(true);
  }, [latched.circular, latched.escape, saved]);

  const satellite: SatelliteState = {
    id: "launch-lab",
    name: "Launch lab",
    color: "#58ddff",
    position: scenePoint(state.x, state.y, state.z),
    trail: [scenePoint(state.x, state.y, state.z)],
    orbitPath: path,
    lastCartesian: state,
  };

  return (
    <div className="orbit-mission-shell -mx-4 px-4 py-5 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <LabLinks current="/labs/launch" />
        <p className="mb-1 font-mono-tech text-[10px] tracking-[0.18em] text-cyan-300">LAB 1 · LAUNCH</p>
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">Launch Lab</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Set the speed to circular, v = √(μ/r), and then to escape, √2 · v_c. The globe uses the same RK4 step as mission control. μ = 398600.4418 km³/s².
        </p>
        <div className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <EarthVisualization satellites={[satellite]} />
          <form className="orbit-panel space-y-4 p-4" onSubmit={(event) => event.preventDefault()}>
            <label className="block text-sm text-slate-300">
              Altitude {altitudeKm} km
              <input className="mission-range mt-2" type="range" min={200} max={2000} value={altitudeKm} onChange={(event) => setAltitudeKm(Number(event.target.value))} />
            </label>
            <label className="block text-sm text-slate-300">
              Speed {speedKmS.toFixed(2)} km/s
              <input className="mission-range mt-2" type="range" min={0} max={12} step={0.01} value={speedKmS} onChange={(event) => setSpeedKmS(Number(event.target.value))} />
            </label>
            <button type="button" className="mission-primary-button min-h-[44px] w-full" onClick={() => setPlaying((value) => !value)}>
              {playing ? "Pause" : "Play"}
            </button>
            <dl>
              <Row label="Radius" value={`${grade.radiusKm.toFixed(0)} km`} />
              <Row label="Circular" value={`${grade.circularKmS.toFixed(3)} km/s`} ok={latched.circular} />
              <Row label="Escape" value={`${grade.escapeKmS.toFixed(3)} km/s`} ok={latched.escape} />
              <Row label="Path" value={grade.orbitType} />
            </dl>
            <p role="status" className="text-sm text-cyan-100">
              {saved ? "Lab complete. Both speeds were matched." : "Match each speed within 1.5%. The greens stay on."}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, ok }: { label: string; value: string; ok?: boolean }) {
  return (
    <div className="mission-metric-row">
      <dt>{label}</dt>
      <dd>{ok ? "Pass · " : ""}{value}</dd>
    </div>
  );
}
