import { useSyncExternalStore } from 'react';
import { isValidLineup, MAX_ATTEMPTS } from '@/lib/dailyRepo';

/**
 * The counted attempts of each challenge, kept in this browser only. Lineups
 * are enough: replaying them gives the same results.
 */
export type Progress = Record<string, number[][]>;

const KEY = 'gitgacha:daily-repo-lab';
const EMPTY: Progress = {};
const listeners = new Set<() => void>();
let current: Progress | null = null;
/** False once the browser refuses to save: from then on the memory is the only copy. */
let stored = true;

/** Null when the storage is blocked or damaged: the game goes on without saving. */
function readStorage(): Progress | null {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    if (!saved || typeof saved !== 'object') return null;
    return Object.fromEntries(Object.entries(saved).flatMap(([id, lineups]) =>
      (Array.isArray(lineups) ? [[id, lineups.filter(l => isValidLineup(l)).slice(0, MAX_ATTEMPTS)]] : [])));
  } catch {
    return null;
  }
}

export const currentProgress = (): Progress => (current ??= readStorage() ?? {});

function write(next: Progress) {
  current = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { stored = false; }
  listeners.forEach(l => l());
}

export function saveAttempt(id: string, lineup: number[]) {
  if (stored) current = readStorage() ?? current; // another tab may have played since
  const all = currentProgress();
  write({ ...all, [id]: [...(all[id] ?? []), lineup].slice(0, MAX_ATTEMPTS) });
}
export const clearProgress = () => write({});

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

/** Empty on the server render, the saved attempts once hydrated. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, currentProgress, () => EMPTY);
}
