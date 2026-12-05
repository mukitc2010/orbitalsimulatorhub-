export const LAB_IDS = ["launch", "hohmann", "slingshot"] as const;
export type LabId = (typeof LAB_IDS)[number];

export interface LabRecord {
  completedAt: string | null;
  attempts: number;
}

export type LabProgress = Record<LabId, LabRecord>;

export const LAB_PROGRESS_KEY = "osh-lab-progress-v1";

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function emptyLabProgress(): LabProgress {
  return {
    launch: { completedAt: null, attempts: 0 },
    hohmann: { completedAt: null, attempts: 0 },
    slingshot: { completedAt: null, attempts: 0 },
  };
}

function isRecord(value: unknown): value is LabRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as LabRecord;
  return (record.completedAt === null || typeof record.completedAt === "string")
    && Number.isInteger(record.attempts)
    && record.attempts >= 0;
}

export function loadLabProgress(store: KeyValueStore): LabProgress {
  const blank = emptyLabProgress();
  try {
    const raw = store.getItem(LAB_PROGRESS_KEY);
    if (!raw) return blank;
    const parsed = JSON.parse(raw) as Partial<LabProgress>;
    for (const id of LAB_IDS) {
      if (isRecord(parsed[id])) blank[id] = parsed[id] as LabRecord;
    }
    return blank;
  } catch {
    return emptyLabProgress();
  }
}

export function saveLabProgress(store: KeyValueStore, progress: LabProgress): void {
  try {
    store.setItem(LAB_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    /* Keep the in-memory copy when storage is blocked. */
  }
}

export function recordLabResult(
  store: KeyValueStore,
  id: LabId,
  passed: boolean,
  now = new Date(),
): LabProgress {
  const progress = loadLabProgress(store);
  const current = progress[id];
  progress[id] = {
    attempts: current.attempts + 1,
    completedAt: current.completedAt ?? (passed ? now.toISOString() : null),
  };
  saveLabProgress(store, progress);
  return progress;
}

export function completedLabIds(progress: LabProgress): LabId[] {
  return LAB_IDS.filter((id) => progress[id].completedAt);
}
