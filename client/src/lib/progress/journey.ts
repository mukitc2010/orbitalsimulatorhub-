import type { LabId, LabProgress } from "../labs/progress";
import { completedLabIds } from "../labs/progress";
import type { StreakState } from "../daily/streak";
import { effectiveStreak } from "../daily/streak";

export interface Badge {
  id: string;
  title: string;
  detail: string;
}

export interface MarsStage {
  id: string;
  title: string;
  detail: string;
}

export const MARS_STAGES: MarsStage[] = [
  { id: "cadet", title: "Earth cadet", detail: "Open a lab when you're ready." },
  { id: "parking", title: "Parking orbit", detail: "Launch Lab cleared." },
  { id: "outbound", title: "Outbound", detail: "Hohmann transfer cleared." },
  { id: "mars", title: "Mars arrival", detail: "All three labs cleared, including the slingshot." },
];

export function journeyPoints(labCount: number, winCount: number, badgeCount: number): number {
  return labCount * 100 + winCount * 25 + badgeCount * 20;
}

export function awardBadges(progress: LabProgress, streak: StreakState, today: string): Badge[] {
  const done = new Set(completedLabIds(progress));
  const wins = Object.values(streak.days).filter((day) => day.solved).length;
  const streakNow = effectiveStreak(streak, today);
  const badges: Badge[] = [];
  if (done.size > 0) badges.push({ id: "first-lab", title: "First lab", detail: "Finished a guided lab." });
  if (done.has("launch")) badges.push({ id: "launch", title: "Circular and escape", detail: "Matched both speeds in Launch Lab." });
  if (done.has("hohmann")) badges.push({ id: "hohmann", title: "Hohmann navigator", detail: "Computed the transfer and found a cheap window." });
  if (done.has("slingshot")) badges.push({ id: "slingshot", title: "Slingshot", detail: "Gained speed on a safe flyby." });
  if (done.size === 3) badges.push({ id: "all-labs", title: "Lab set", detail: "Cleared launch, Hohmann, and slingshot." });
  if (wins > 0) badges.push({ id: "daily-first", title: "Daily solver", detail: "Cleared a daily challenge." });
  if (streakNow >= 3 || streak.best >= 3) badges.push({ id: "streak-3", title: "Three-day streak", detail: "Three local days in a row." });
  if (streakNow >= 7 || streak.best >= 7) badges.push({ id: "streak-7", title: "Week streak", detail: "Seven local days in a row." });
  return badges;
}

export function marsStageIndex(done: LabId[]): number {
  if (done.includes("launch") && done.includes("hohmann") && done.includes("slingshot")) return 3;
  if (done.includes("launch") && done.includes("hohmann")) return 2;
  if (done.includes("launch")) return 1;
  return 0;
}

export function certificateLines(holder: string, stageTitle: string, dateLabel: string): string[] {
  const name = holder.trim().slice(0, 40) || "Cadet";
  return [
    "Orbital Simulator Hub",
    "Free certificate of completion",
    name,
    stageTitle,
    dateLabel,
    "No fee. For learning.",
  ];
}

function pdfEscape(text: string): string {
  return text.replace(/[()\\]/g, (mark) => `\\${mark}`).replace(/[^\x20-\x7E]/g, "");
}

/** One-page PDF, Helvetica only, built in the browser. */
export function buildCertificatePdf(lines: string[]): Uint8Array {
  const commands = ["BT", "/F1 20 Tf", "72 700 Td"];
  lines.forEach((line, index) => {
    if (index > 0) commands.push("0 -36 Td");
    commands.push(`(${pdfEscape(line)}) Tj`);
  });
  commands.push("ET");
  const stream = commands.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Count 1 /Kids [3 0 R] >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let body = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(body.length);
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefAt = body.length;
  body += `xref\n0 ${objects.length + 1}\n`;
  body += "0000000000 65535 f \n";
  for (let index = 1; index < offsets.length; index += 1) {
    body += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF`;
  return new TextEncoder().encode(body);
}

export function downloadCertificate(filename: string, bytes: Uint8Array): void {
  const blob = new Blob([bytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
