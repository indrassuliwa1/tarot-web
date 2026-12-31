export type Pick = {
  cardId: string;
  reversed: boolean;
  /** index posisi dalam spread */
  position: number;
};

export type Reading = {
  id: string;
  /** ISO string waktu bacaan dibuat */
  date: string;
  spreadId: string;
  question?: string;
  picks: Pick[];
};

const KEY = "tarotmistik.history.v1";

function safeParse(raw: string | null): Reading[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Reading[]) : [];
  } catch {
    return [];
  }
}

export function loadReadings(): Reading[] {
  if (typeof window === "undefined") return [];
  return safeParse(window.localStorage.getItem(KEY));
}

export function saveReading(reading: Reading): void {
  if (typeof window === "undefined") return;
  const all = loadReadings();
  all.unshift(reading);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(all.slice(0, 100)));
  } catch {
    // storage penuh / private mode — abaikan dengan diam
  }
}

export function deleteReading(id: string): void {
  if (typeof window === "undefined") return;
  const all = loadReadings().filter((r) => r.id !== id);
  window.localStorage.setItem(KEY, JSON.stringify(all));
}

export function clearReadings(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}

export function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
