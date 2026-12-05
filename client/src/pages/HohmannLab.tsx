import { useMemo, useState, type FormEvent } from "react";
import { LabLinks } from "../components/labs/LabLinks";
import { gradeNumericText } from "../lib/daily/grade";
import { AU, SOLAR_MU } from "../lib/spaceMath/engine";
import { earthMarsPorkchop, hohmannEarthMars, lowestPorkchopCell, type PorkchopCell } from "../lib/labs/porkchop";
import { loadLabProgress, recordLabResult } from "../lib/labs/progress";

export function HohmannLab() {
  const transfer = useMemo(() => hohmannEarthMars(), []);
  const cells = useMemo(() => earthMarsPorkchop(13, 9), []);
  const best = useMemo(() => lowestPorkchopCell(cells), [cells]);
  const [dv1, setDv1] = useState("");
  const [dv2, setDv2] = useState("");
  const [days, setDays] = useState("");
  const [burnsOk, setBurnsOk] = useState(false);
  const [picked, setPicked] = useState<PorkchopCell | null>(null);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(() => Boolean(loadLabProgress(localStorage).hohmann.completedAt));
  const daysAnswer = transfer.tofSeconds / 86400;
  const windowOk = picked?.dvKmS != null && best?.dvKmS != null && picked.dvKmS <= best.dvKmS * 1.15 + 0.4;

  function checkBurns(event: FormEvent) {
    event.preventDefault();
    const first = gradeNumericText(dv1, transfer.dv1KmS);
    const second = gradeNumericText(dv2, transfer.dv2KmS);
    const coast = gradeNumericText(days, daysAnswer);
    const ok = first === "correct" && second === "correct" && coast === "correct";
    setBurnsOk(ok);
    setNote(ok ? "Burns and coast time match." : "Not yet. Stay within 1% of each value. Leave the units out of the boxes.");
    if (ok && windowOk && !saved) {
      recordLabResult(localStorage, "hohmann", true);
      setSaved(true);
    } else if (!ok) {
      recordLabResult(localStorage, "hohmann", false);
    }
  }

  function pick(cell: PorkchopCell) {
    setPicked(cell);
    const near = cell.dvKmS != null && best?.dvKmS != null && cell.dvKmS <= best.dvKmS * 1.15 + 0.4;
    if (near && burnsOk && !saved) {
      recordLabResult(localStorage, "hohmann", true);
      setSaved(true);
    }
  }

  return (
    <div className="orbit-mission-shell -mx-4 px-4 py-5 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <LabLinks current="/labs/hohmann" />
        <p className="mb-1 font-mono-tech text-[10px] tracking-[0.18em] text-cyan-300">LAB 2 · HOHMANN</p>
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">Hohmann transfer</h1>
        <p className="mt-2 text-sm text-slate-300">
          Earth departs a circular orbit at 1 AU and coasts to Mars at {1.524} AU. 1 AU = {AU} km. Solar μ = {SOLAR_MU} km³/s².
          Δv1 is the departure burn, Δv2 the arrival burn, and the coast is half an ellipse: π√(a³/μ). Planet gravity is left out.
        </p>
        <form className="orbit-panel mt-4 grid gap-3 p-4 sm:grid-cols-3" onSubmit={checkBurns}>
          <Field label="Δv1 (km/s)" value={dv1} onChange={setDv1} />
          <Field label="Δv2 (km/s)" value={dv2} onChange={setDv2} />
          <Field label="Coast (days)" value={days} onChange={setDays} />
          <button type="submit" className="mission-primary-button min-h-[44px] sm:col-span-3">Check burns</button>
        </form>
        <p role="status" className="mt-3 text-sm text-cyan-100">{saved ? "Lab complete." : note}</p>
        <section className="mt-4">
          <h2 className="text-lg font-semibold text-white">Earth–Mars porkchop</h2>
          <p className="mt-1 text-sm text-slate-300">
            Departure day 0 is the ideal Hohmann lineup. Darker teal is a cheaper total Δv. Tap a low-energy cell.
            {picked?.dvKmS != null && ` Selected day ${picked.departDay.toFixed(0)}, ${picked.tofDays.toFixed(0)} days, ${picked.dvKmS.toFixed(2)} km/s.`}
            {windowOk && " That window is close to the minimum."}
          </p>
          <Porkchop cells={cells} onPick={pick} />
        </section>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="text-sm text-slate-300">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} inputMode="decimal" className="mt-1 min-h-[44px] w-full rounded border border-white/15 bg-black/30 px-3 text-white" />
    </label>
  );
}

function Porkchop({ cells, onPick }: { cells: PorkchopCell[]; onPick: (cell: PorkchopCell) => void }) {
  const finite = cells.filter((cell) => cell.dvKmS != null).map((cell) => cell.dvKmS as number);
  const low = Math.min(...finite);
  const high = Math.max(...finite);
  const departures = [...new Set(cells.map((cell) => cell.departDay))];
  const coasts = [...new Set(cells.map((cell) => cell.tofDays))];
  return (
    <div className="mt-3 overflow-x-auto" role="grid" aria-label="Earth Mars porkchop">
      <div className="grid gap-1" style={{ gridTemplateColumns: `72px repeat(${coasts.length}, minmax(28px, 1fr))`, minWidth: 360 }}>
        <div />
        {coasts.map((day) => (
          <div key={day} className="text-center text-[10px] text-slate-400">{day.toFixed(0)}d</div>
        ))}
        {departures.map((depart) => (
          <div key={depart} className="contents">
            <div className="self-center text-[10px] text-slate-400">{depart.toFixed(0)}d</div>
            {coasts.map((coast) => {
              const cell = cells.find((item) => item.departDay === depart && item.tofDays === coast);
              const dv = cell?.dvKmS;
              const shade = dv == null || !Number.isFinite(high - low) ? 0.15 : 0.2 + 0.8 * (1 - (dv - low) / Math.max(1e-6, high - low));
              return (
                <button
                  key={`${depart}-${coast}`}
                  type="button"
                  className="min-h-[44px] rounded"
                  style={{ background: `rgba(56, 189, 176, ${shade})` }}
                  aria-label={dv == null ? "No transfer" : `${dv.toFixed(2)} kilometers per second`}
                  onClick={() => cell && onPick(cell)}
                />
              );
            })}
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-400">Columns are coast time. Rows are days after the ideal departure. Blank-looking cells had no Lambert solution.</p>
    </div>
  );
}
