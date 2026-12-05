import { useState } from "react";
import { Link } from "wouter";
import { LabLinks } from "../components/labs/LabLinks";
import { completedLabIds, loadLabProgress, type LabProgress } from "../lib/labs/progress";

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
  const done = new Set(completedLabIds(progress));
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
