import { useState } from "react";
import { Link } from "wouter";
import { LabLinks } from "../components/labs/LabLinks";
import { loadStreak } from "../lib/daily/storage";
import { effectiveStreak, localDateKey } from "../lib/daily/streak";
import { completedLabIds, loadLabProgress, type LabProgress } from "../lib/labs/progress";
import { awardBadges, buildCertificatePdf, certificateLines, downloadCertificate, journeyPoints, MARS_STAGES, marsStageIndex } from "../lib/progress/journey";

const CARDS = [
  {
    id: "launch" as const,
    href: "/labs/launch",
    title: "Launch Lab",
    detail: "Match circular speed √(μ/r) and escape speed √2 · v_c. Live telemetry from the orbit integrator.",
  },
  {
    id: "hohmann" as const,
    href: "/labs/hohmann",
    title: "Hohmann transfer",
    detail: "Both burns, the coast time, and an Earth–Mars porkchop plot.",
  },
  {
    id: "slingshot" as const,
    href: "/labs/slingshot",
    title: "Gravity slingshot",
    detail: "Aim a flyby and watch the heliocentric speed change.",
  },
];

export function Labs() {
  const [progress] = useState<LabProgress>(() => loadLabProgress(localStorage));
  const [holder, setHolder] = useState("Cadet");
  const doneIds = completedLabIds(progress);
  const done = new Set(doneIds);
  const streak = loadStreak(localStorage);
  const today = localDateKey(new Date());
  const badges = awardBadges(progress, streak, today);
  const stage = MARS_STAGES[marsStageIndex(doneIds)];
  const points = journeyPoints(doneIds.length, Object.values(streak.days).filter((day) => day.solved).length, badges.length);
  const wins = effectiveStreak(streak, today);
  return (
    <div className="orbit-mission-shell -mx-4 px-4 py-5 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <p className="mb-1 font-mono-tech text-[10px] tracking-[0.18em] text-cyan-300">FREE GUIDED LABS</p>
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">Guided labs</h1>
        <p className="mt-2 text-sm text-slate-300">
          Three orbit labs. Completion is saved on this device so a later profile can pick it up. No account and no paywall.
        </p>
        <div className="mt-4">
          <LabLinks current="/labs" />
        </div>
        <section className="orbit-panel mb-4 p-4 text-slate-100" aria-label="Mission to Mars">
          <h2 className="text-lg font-semibold text-white">Mission to Mars</h2>
          <p className="mt-1 text-sm text-slate-300">Stage: {stage.title}. {stage.detail} Points: {points}. Streak showing: {wins}.</p>
          <ol className="mt-3 grid gap-2 sm:grid-cols-4">
            {MARS_STAGES.map((item, index) => (
              <li key={item.id} className="rounded border border-white/10 px-2 py-2 text-xs" aria-current={item.id === stage.id ? "step" : undefined}>
                <span className="block text-slate-400">{index + 1}</span>
                <span className="text-white">{item.title}</span>
              </li>
            ))}
          </ol>
          {badges.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {badges.map((badge) => (
                <li key={badge.id} className="rounded bg-white/10 px-2 py-1 text-xs" title={badge.detail}>{badge.title}</li>
              ))}
            </ul>
          )}
          <label className="mt-3 block text-sm text-slate-300">
            Name on the certificate
            <input value={holder} maxLength={40} onChange={(event) => setHolder(event.target.value)} className="mt-1 min-h-[44px] w-full rounded border border-white/15 bg-black/30 px-3 text-white" />
          </label>
          <button
            type="button"
            className="mission-primary-button mt-3 min-h-[44px] px-4"
            disabled={stage.id !== "mars"}
            onClick={() => downloadCertificate("orbital-simulator-hub-certificate.pdf", buildCertificatePdf(certificateLines(holder, stage.title, today)))}
          >
            Download free PDF certificate
          </button>
          {stage.id !== "mars" && <p className="mt-2 text-xs text-slate-400">The certificate unlocks when all three labs are complete.</p>}
        </section>
        <ul className="grid gap-3">
          {CARDS.map((card) => (
            <li key={card.id}>
              <Link href={card.href} className="orbit-panel block p-4 hover:border-cyan-300/40">
                <span className="text-xs uppercase tracking-wide text-cyan-200">{done.has(card.id) ? "Completed" : "Not yet"}</span>
                <span className="mt-1 block text-lg font-semibold text-white">{card.title}</span>
                <span className="mt-1 block text-sm text-slate-300">{card.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
