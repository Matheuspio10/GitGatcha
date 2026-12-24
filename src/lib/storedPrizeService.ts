/**
 * Prizes won while the player may be away (Sprints, Dev League, season, a team
 * that held in Ranked). Closing a competition stores them; the balance only
 * changes when the player opens the game and claims, within PRIZE_DAYS.
 */
import { prisma } from './prisma';
import { addBits } from './bitsLedger';
import type { BitsReason } from './bitsReasons';
import { isStoredText, type StoredText } from './storedText';
import { prizeExpiry, prizeTotal, type PrizeView } from './storedPrizes';
import { asJson, withUserLock, type Tx } from './userLock';

/** Claimed and expired rows are kept a while longer, to answer "where did my prize go?". */
const KEEP_AFTER_EXPIRY_DAYS = 30;

/** `id` names what was won ("sprint:daily:2026-12-24:<user>"): storing the same prize again does nothing. */
export async function storePrize(tx: Tx, id: string, userId: string, amount: number, reason: BitsReason, detail: StoredText, now = new Date()) {
  if (!Number.isInteger(amount) || amount <= 0) return;
  await tx.storedPrize.createMany({
    data: [{ id, userId, amount, reason, detailText: asJson(detail), createdAt: now, expiresAt: prizeExpiry(now) }],
    skipDuplicates: true,
  });
}

const waiting = (userId: string, now: Date) => ({ userId, claimedAt: null, expiresAt: { gt: now } });

/** What waits for the player, the first to expire first. */
export async function getStoredPrizes(userId: string, now = new Date()): Promise<PrizeView[]> {
  const rows = await prisma.storedPrize.findMany({ where: waiting(userId, now), orderBy: [{ expiresAt: 'asc' }, { id: 'asc' }] });
  return rows.map(r => ({ id: r.id, amount: r.amount, reason: r.reason, detail: r.detailText as unknown as StoredText, expiresAt: r.expiresAt.toISOString() }));
}

/** Pays everything that waits, once: the player's lock makes parallel claims take turns. */
export async function claimStoredPrizes(userId: string, now = new Date()): Promise<{ count: number; total: number; balance: number | null }> {
  return withUserLock(userId, async (tx) => {
    const prizes = await tx.storedPrize.findMany({ where: waiting(userId, now), orderBy: [{ expiresAt: 'asc' }, { id: 'asc' }] });
    let balance: number | null = null;
    for (const p of prizes) {
      balance = await addBits(userId, p.amount, p.reason as BitsReason, { tx, detail: isStoredText(p.detailText) ? p.detailText : undefined });
    }
    if (prizes.length > 0) await tx.storedPrize.updateMany({ where: { id: { in: prizes.map(p => p.id) } }, data: { claimedAt: now } });
    return { count: prizes.length, total: prizeTotal(prizes), balance };
  });
}

/** Daily: forgets prizes long expired. */
export async function purgeOldPrizes(now = new Date()): Promise<number> {
  return (await prisma.storedPrize.deleteMany({ where: { expiresAt: { lt: new Date(now.getTime() - KEEP_AFTER_EXPIRY_DAYS * 86_400_000) } } })).count;
}
