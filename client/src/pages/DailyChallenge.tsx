import { useMemo, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { displayChoices, selectDailyChallenge } from "../lib/daily/select";
import { gradeNumericText } from "../lib/daily/grade";
import { fetchDailyLeaderboard, isDailyLeaderboardEnabled, readLeaderboardEnv, type BoardRow } from "../lib/daily/leaderboard";
import { formatShareGrid } from "../lib/daily/shareGrid";
import { loadStreak, rememberDay, type KeyValueStore } from "../lib/daily/storage";
import { effectiveStreak, localDateKey, type GuessMark, type StreakState } from "../lib/daily/streak";

function browserStore(): KeyValueStore {
  return localStorage;
}

export function DailyChallenge() {
  const today = localDateKey(new Date());
  const card = useMemo(() => selectDailyChallenge(new Date()), []);
  const choices = useMemo(() => displayChoices(card), [card]);
  const [streak, setStreak] = useState<StreakState>(() => loadStreak(browserStore()));
  const saved = streak.days[today];
  const [marks, setMarks] = useState<GuessMark[]>(saved?.marks ?? []);
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const [copyNote, setCopyNote] = useState("");
  const showing = effectiveStreak(streak, today);
  const solved = Boolean(saved?.solved) || marks.includes("correct");
  const finished = solved || marks.length >= 6;
  const grid = marks.length
    ? formatShareGrid({ localDate: today, marks, streak: showing, solved })
    : "";

  function commit(mark: GuessMark) {
    const nextMarks = [...marks, mark];
    const nextSolved = mark === "correct";
    const next = rememberDay(browserStore(), today, {
      solved: nextSolved,
      attempts: nextMarks.length,
      marks: nextMarks,
    });
    setMarks(nextMarks);
    setStreak(next);
    setNote(nextSolved ? "Cleared." : nextMarks.length >= 6 ? "That's the last try for today." : mark === "close" ? "Close. Try again." : "Not this one.");
  }

  function choose(id: string) {
    if (finished || card.kind === "puzzle") return;
    commit(id === card.correctChoiceId ? "correct" : "miss");
  }

  function submitNumber(event: FormEvent) {
    event.preventDefault();
    if (finished || card.answer === undefined) return;
    const mark = gradeNumericText(text, card.answer);
    if (!mark) {
      setNote("Enter a plain number. Commas are ok. No units in the box.");
      return;
    }
    setText("");
    commit(mark);
  }

  async function copyGrid() {
    try {
      await navigator.clipboard.writeText(grid);
      setCopyNote("Copied.");
    } catch {
      setCopyNote("Select the result and copy it.");
    }
  }

  return (
    <div className="orbit-mission-shell -mx-4 px-4 py-5 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <p className="mb-1 font-mono-tech text-[10px] tracking-[0.18em] text-cyan-300">FREE DAILY CHALLENGE · NO ACCOUNT NEEDED</p>
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">Daily Space Challenge</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          One puzzle for {card.seed.replace("daily-", "")} UTC, drawn from the Orbit Score mission generator.
          Your streak uses midnight on this device, and it stays in this browser.
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Streak" value={String(showing)} />
          <Stat label="Best" value={String(streak.best)} />
          <Stat label="Tries" value={`${marks.length} / 6`} />
        </dl>

        <article className="orbit-panel mt-4 p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">{card.kind}</p>
          <h2 className="mt-1 text-xl font-semibold text-white">{card.title}</h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-200">{card.prompt}</p>
          {card.unit && <p className="mt-2 text-xs text-slate-400">Answer unit: {card.unit}. Within 1% counts.</p>}

          {card.kind === "trivia" ? (
            <div className="mt-4 grid gap-2">
              {choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  className="mission-secondary-button min-h-[44px] px-3 text-left"
                  disabled={finished}
                  onClick={() => choose(choice.id)}
                >
                  {choice.label}
                </button>
              ))}
            </div>
          ) : (
            <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={submitNumber}>
              <label className="flex-1 text-sm text-slate-300">
                Your answer
                <input
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  inputMode="decimal"
                  disabled={finished}
                  className="mt-1 min-h-[44px] w-full rounded border border-white/15 bg-black/30 px-3 text-white"
                />
              </label>
              <button type="submit" className="mission-primary-button min-h-[44px] px-4 sm:self-end" disabled={finished}>
                Check
              </button>
            </form>
          )}
          {note && <p className="mt-3 text-sm text-cyan-100" role="status">{note}</p>}
          {finished && (
            <details className="mt-4 text-sm text-slate-300" open={solved}>
              <summary className="cursor-pointer text-cyan-200">Explanation</summary>
              <p className="mt-2">{card.explanation}</p>
              <p className="mt-2 text-xs text-slate-400">{card.citation}</p>
            </details>
          )}
        </article>

        {grid && (
          <section className="orbit-panel mt-4 p-4" aria-label="Share result">
            <h2 className="text-sm font-semibold text-white">Share result</h2>
            <pre className="mt-2 overflow-x-auto whitespace-pre-wrap text-sm text-slate-100">{grid}</pre>
            <button type="button" className="mission-primary-button mt-3 min-h-[44px] px-4" onClick={copyGrid}>
              Copy result
            </button>
            {copyNote && <p className="mt-2 text-xs text-slate-400">{copyNote}</p>}
          </section>
        )}

        <Leaderboard />

        <p className="mt-6 text-sm text-slate-300">
          <Link href="/games/space-math" className="text-cyan-200 underline">All six Orbit Score missions</Link>
          {" · "}
          <Link href="/labs" className="text-cyan-200 underline">Guided labs</Link>
        </p>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="orbit-panel px-3 py-2">
      <dt className="text-[10px] uppercase tracking-wide text-slate-400">{label}</dt>
      <dd className="text-lg font-semibold text-white">{value}</dd>
    </div>
  );
}

function Leaderboard() {
  const enabled = isDailyLeaderboardEnabled(readLeaderboardEnv());
  const [rows, setRows] = useState<BoardRow[] | null>(null);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);

  if (!enabled) return null;

  return (
    <section className="orbit-panel mt-4 p-4">
      <h2 className="text-sm font-semibold text-white">Handle leaderboard</h2>
      <p className="mt-1 text-xs text-slate-400">Public handles only. Real names are not shown. Your local streak works even if this board is empty.</p>
      {!started && (
        <button
          type="button"
          className="mission-secondary-button mt-3 min-h-[44px] px-3"
          onClick={() => {
            setStarted(true);
            fetchDailyLeaderboard()
              .then(setRows)
              .catch(() => setError("The leaderboard isn't available yet. Your streak stays on this device."));
          }}
        >
          Show handles
        </button>
      )}
      {error && <p className="mt-2 text-sm text-slate-300">{error}</p>}
      {rows && (
        <ol className="mt-3 space-y-1 text-sm">
          {rows.length === 0 && <li className="text-slate-400">No public handles yet.</li>}
          {rows.map((row) => (
            <li key={row.handle} className="flex justify-between gap-3">
              <span>{row.handle}</span>
              <span className="text-slate-400">best {row.best_streak}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
