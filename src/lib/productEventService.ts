/**
 * Writes the events of productEvents.ts. Nothing here throws or delays an
 * answer: a measure that is lost matters less than the game. Server only.
 */
import { randomUUID } from 'node:crypto';
import { after } from 'next/server';
import { cookies, headers } from 'next/headers';
import { prisma } from './prisma';
import { ANON_COOKIE, EVENT_KEEP_DAYS, NO_MEASURE_COOKIE, onceKey, type EventName, type EventPropsOf } from './productEvents';
import { parseEvent, type ProductEventInput } from './productEventSchemas';

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/** False when this browser asked not to be measured: Do Not Track, Global Privacy Control or the choice on /privacy. */
export async function mayMeasure(): Promise<boolean> {
  // Previews of unmerged branches are not players
  if (process.env.VERCEL_ENV === 'preview') return false;
  const [h, c] = await Promise.all([headers(), cookies()]);
  return h.get('dnt') !== '1' && h.get('sec-gpc') !== '1' && c.get(NO_MEASURE_COOKIE)?.value !== '1';
}

export async function currentAnonId(): Promise<string | null> {
  const value = (await cookies()).get(ANON_COOKIE)?.value;
  return value && UUID.test(value) ? value : null;
}

/** Saves one event after the response. The caller already asked mayMeasure. */
export function saveEvent(event: ProductEventInput, { userId, anonId }: { userId: string | null; anonId: string | null }) {
  const person = userId ? `u:${userId}` : anonId && `a:${anonId}`;
  if (!person) return;
  const createdAt = new Date();
  const once = onceKey(event.name, event.props, createdAt);
  after(async () => {
    try {
      if (userId) {
        // The choice on /privacy follows the account
        const user = await prisma.user.findUnique({ where: { id: userId }, select: { measureOffAt: true } });
        if (!user || user.measureOffAt) return;
        // The visitor turned out to be this player: from now on their visits belong to the account
        if (anonId && (event.name === 'session_start' || event.name === 'signup_completed')) {
          await prisma.productEvent.updateMany({ where: { anonId, userId: null }, data: { userId } });
        }
      }
      await prisma.productEvent.createMany({
        data: [{ id: once === null ? randomUUID() : `${event.name}:${person}:${once}`, name: event.name, props: event.props, userId, anonId: userId ? null : anonId, createdAt }],
        skipDuplicates: true,
      });
    } catch (err) {
      console.error(`[Measure] ${event.name} not saved:`, (err as { code?: string }).code ?? (err as Error).name);
    }
  });
}

/** Measures something that just happened in a route. `userId` null: a visitor. */
export async function track<N extends EventName>(name: N, props: EventPropsOf[N], userId: string | null): Promise<void> {
  try {
    if (!(await mayMeasure())) return;
    const event = parseEvent(name, props);
    if (!event) { console.error(`[Measure] ${name}: unexpected properties`); return; }
    saveEvent(event, { userId, anonId: await currentAnonId() });
  } catch (err) {
    console.error(`[Measure] ${name} skipped:`, (err as Error).name);
  }
}

/** Erases what was measured about a person: their account's events (visits from every device included) and this browser's. */
export async function forgetMeasured(userId: string | null, anonId: string | null): Promise<void> {
  if (userId) {
    // The choice first: an event on its way must not come back after the erase
    await prisma.user.updateMany({ where: { id: userId }, data: { measureOffAt: new Date() } });
    const known = await prisma.productEvent.findMany({ where: { userId, anonId: { not: null } }, select: { anonId: true }, distinct: ['anonId'] });
    await prisma.productEvent.deleteMany({ where: { OR: [{ userId }, { anonId: { in: known.map(k => k.anonId!) } }] } });
  }
  if (anonId) await prisma.productEvent.deleteMany({ where: { anonId } });
}

/** Daily: deletes what is older than EVENT_KEEP_DAYS. */
export async function purgeOldEvents(now = new Date()): Promise<number> {
  return (await prisma.productEvent.deleteMany({ where: { createdAt: { lt: new Date(now.getTime() - EVENT_KEEP_DAYS * 86_400_000) } } })).count;
}
