/** Prizes that wait for the player (pure, client-safe; the database side is in storedPrizeService.ts). */
import type { StoredText } from './storedText';

/** Full days a prize waits, at least. After that it is gone, and nobody else gets it. */
export const PRIZE_DAYS = 7;

export interface PrizeView {
  id: string;
  amount: number;
  reason: string;
  detail: StoredText;
  expiresAt: string;
}

const DAY_MS = 86_400_000;
const HALF_DAY_MS = DAY_MS / 2;

/**
 * Prizes expire when a day ends in the last time zone on Earth (noon UTC), so
 * the day on the screen is good until its end wherever the player lives.
 */
export const prizeExpiry = (from: Date) =>
  new Date(Math.ceil((from.getTime() + PRIZE_DAYS * DAY_MS - HALF_DAY_MS) / DAY_MS) * DAY_MS + HALF_DAY_MS);
/** That last day, written the same on the server and in any browser. */
export const prizeLastDay = (expiresAt: string, locale: string) =>
  new Date(Date.parse(expiresAt) - DAY_MS).toLocaleDateString(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' });
export const prizeTotal = (prizes: readonly { amount: number }[]) => prizes.reduce((sum, p) => sum + p.amount, 0);
