// Riwayat analisis & laporan per akun, disimpan di perangkat.
// TODO: ambil dari endpoint riwayat backend saat sudah tersedia.

import type { AnalysisHistoryItem, EmergencyHistoryItem } from "./historyDummy";

export type NewAnalysisEntry = Omit<AnalysisHistoryItem, "id" | "date">;
export type NewEmergencyEntry = Omit<EmergencyHistoryItem, "id" | "date">;
export type NewHistoryEntry =
  | { type: "analysis"; item: NewAnalysisEntry }
  | { type: "emergency"; item: NewEmergencyEntry };

type StoredHistory = {
  analysis: AnalysisHistoryItem[];
  emergency: EmergencyHistoryItem[];
};

const MAX_ITEMS = 50;

function historyKey(username: string) {
  return `cegahscam:history:${username.trim().toLowerCase()}`;
}

function today() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function readHistory(username: string | null): StoredHistory {
  const empty: StoredHistory = { analysis: [], emergency: [] };
  if (!username) return empty;
  try {
    const raw = localStorage.getItem(historyKey(username));
    return raw ? { ...empty, ...(JSON.parse(raw) as Partial<StoredHistory>) } : empty;
  } catch {
    return empty;
  }
}

export function addHistory(username: string | null, entry: NewHistoryEntry): void {
  if (!username) return;
  const history = readHistory(username);
  const base = { id: `${entry.type}-${Date.now()}`, date: today() };
  if (entry.type === "analysis") {
    history.analysis = [{ ...base, ...entry.item }, ...history.analysis].slice(0, MAX_ITEMS);
  } else {
    history.emergency = [{ ...base, ...entry.item }, ...history.emergency].slice(0, MAX_ITEMS);
  }
  try {
    localStorage.setItem(historyKey(username), JSON.stringify(history));
  } catch {
    return;
  }
}

export function clearHistory(username: string): void {
  try {
    localStorage.removeItem(historyKey(username));
  } catch {
    return;
  }
}

export function shorten(text: string, max = 90) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}
