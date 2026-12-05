import { useMemo, useState } from "react";
import { LabLinks } from "../components/labs/LabLinks";
import { FLYBY_BODIES, gravityAssist } from "../lib/labs/slingshot";
import { loadLabProgress, recordLabResult } from "../lib/labs/progress";

const TARGET_GAIN = 1;

export function SlingshotLab() {
  const [bodyId, setBodyId] = useState(FLYBY_BODIES[0].id);
  const [altitudeKm, setAltitudeKm] = useState(8000);
  const [vInf, setVInf] = useState(3);
  const [saved, setSaved] = useState(() => Boolean(loadLabProgress(localStorage).slingshot.completedAt));
  const [note, setNote] = useState("");
  const body = FLYBY_BODIES.find((item) => item.id === bodyId) ?? FLYBY_BODIES[0];
  const result = useMemo(() => gravityAssist({
    muKm3S2: body.muKm3S2,
    planetSpeedKmS: body.heliocentricKmS,
    vInfKmS: Math.max(0.2, vInf),
    periapsisKm: body.radiusKm + altitudeKm,
    surfaceKm: body.radiusKm,
  }), [altitudeKm, body, vInf]);
  const passed = result.safe && result.gainKmS >= TARGET_GAIN;

  function logFlyby() {
    if (altitudeKm < 0) {
      setNote("That path hits the planet.");
      recordLabResult(localStorage, "slingshot", false);
      return;
    }
    if (!result.safe) {
      setNote("Too close. Stay at least 200 km above the surface.");
      recordLabResult(localStorage, "slingshot", false);
      return;
    }
    if (result.gainKmS < TARGET_GAIN) {
      setNote(`The turn only adds ${result.gainKmS.toFixed(2)} km/s. Come closer or arrive faster, and stay above 200 km.`);
      recordLabResult(localStorage, "slingshot", false);
      return;
    }
    recordLabResult(localStorage, "slingshot", true);
    setSaved(true);
    setNote(`Good boost. Heliocentric speed rises by ${result.gainKmS.toFixed(2)} km/s.`);
  }

  const scale = Math.min(70, 18 + result.turnDeg / 3);
  return (
    <div className="orbit-mission-shell -mx-4 px-4 py-5 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <LabLinks current="/labs/slingshot" />
        <p className="mb-1 font-mono-tech text-[10px] tracking-[0.18em] text-cyan-300">LAB 3 · SLINGSHOT</p>
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">Gravity slingshot</h1>
        <p className="mt-2 text-sm text-slate-300">
          A trailing flyby turns v∞ by δ = 2 arcsin(1/e). The speed relative to the planet stays the same. The heliocentric speed can rise. Aim for at least {TARGET_GAIN} km/s of gain without dipping under 200 km altitude.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1fr)_260px]">
          <svg viewBox="0 0 320 220" className="w-full rounded border border-white/10 bg-black/30" role="img" aria-label="Flyby diagram">
            <circle cx="150" cy="110" r="28" fill="#1d4e89" />
            <text x="150" y="114" textAnchor="middle" fill="white" fontSize="10">{body.name}</text>
            <line x1="40" y1="150" x2={150 - scale} y2={110 + scale / 2} stroke="#f2b84b" strokeWidth="3" />
            <line x1="150" y1="110" x2={230} y2="70" stroke="#7ddea2" strokeWidth="3" />
            <text x="36" y="170" fill="#f2b84b" fontSize="11">in {result.incomingSpeedKmS.toFixed(1)}</text>
            <text x="200" y="64" fill="#7ddea2" fontSize="11">out {result.outgoingSpeedKmS.toFixed(1)}</text>
          </svg>
          <form className="orbit-panel space-y-3 p-4" onSubmit={(event) => { event.preventDefault(); logFlyby(); }}>
            <label className="block text-sm text-slate-300">
              Planet
              <select value={bodyId} onChange={(event) => setBodyId(event.target.value)} className="mt-1 min-h-[44px] w-full rounded border border-white/15 bg-black/40 px-2 text-white">
                {FLYBY_BODIES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
            <label className="block text-sm text-slate-300">
              Closest altitude {altitudeKm} km
              <input className="mission-range mt-2" type="range" min={50} max={40000} step={50} value={altitudeKm} onChange={(event) => setAltitudeKm(Number(event.target.value))} />
            </label>
            <label className="block text-sm text-slate-300">
              v∞ {vInf.toFixed(1)} km/s
              <input className="mission-range mt-2" type="range" min={1} max={12} step={0.1} value={vInf} onChange={(event) => setVInf(Number(event.target.value))} />
            </label>
            <dl>
              <div className="mission-metric-row"><dt>Turn</dt><dd>{result.turnDeg.toFixed(1)}°</dd></div>
              <div className="mission-metric-row"><dt>Gain</dt><dd>{result.gainKmS.toFixed(2)} km/s</dd></div>
              <div className="mission-metric-row"><dt>Safe</dt><dd>{result.safe ? "Yes" : "Too close"}</dd></div>
            </dl>
            <button type="submit" className="mission-primary-button min-h-[44px] w-full">{passed ? "Log this flyby" : "Check flyby"}</button>
            <p role="status" className="text-sm text-cyan-100">{saved ? "Lab complete." : note}</p>
            <p className="text-[11px] leading-4 text-slate-400">{body.citation}</p>
          </form>
        </div>
      </div>
    </div>
  );
}
