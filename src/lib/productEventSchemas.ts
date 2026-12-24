/** Checks the events that reach the server (productEvents.ts has the names; kept apart so zod stays out of the pages). */
import { z } from 'zod';
import challenges from './dailyRepoChallenges.json';
import { EVENT_RULES, PUBLIC_PAGES, SHARE_CHANNELS, SHARE_KINDS, VISIT_SOURCES, type EventName, type EventPropsOf } from './productEvents';

const code = z.string().regex(/^[\w:-]{1,40}$/);
const challengeIds = new Set(challenges.map(c => c.id));

const SCHEMAS: { [N in EventName]: z.ZodType<EventPropsOf[N]> } = {
  session_start: z.strictObject({ device: z.enum(['phone', 'computer']), locale: z.enum(['en', 'pt-BR']) }),
  landing_view: z.strictObject({ page: z.enum(PUBLIC_PAGES), src: z.enum(VISIT_SOURCES) }),
  share_clicked: z.strictObject({ kind: z.enum(SHARE_KINDS), channel: z.enum(SHARE_CHANNELS) }),
  daily_finished: z.strictObject({ challenge: z.string().refine(id => challengeIds.has(id)), solved: z.boolean(), attempts: z.number().int().min(1).max(10) }),
  guest_pack_opened: z.strictObject({}),
  signup_completed: z.strictObject({ provider: z.enum(['github', 'google', 'email']) }),
  prize_claimed: z.strictObject({}),
  pack_opened: z.strictObject({ pack: code }),
  battle_finished: z.strictObject({ mode: code, won: z.boolean() }),
  blocked: z.strictObject({ scope: code }),
};

export interface ProductEventInput { name: EventName; props: Record<string, string | number | boolean> }

/** The event when it is one of ours with the right properties, or null. `fromClient`: only the ones a browser may send. */
export function parseEvent(name: unknown, props: unknown, fromClient = false): ProductEventInput | null {
  if (typeof name !== 'string' || !Object.hasOwn(SCHEMAS, name)) return null;
  const event = name as EventName;
  if (fromClient && !EVENT_RULES[event].client) return null;
  const parsed = SCHEMAS[event].safeParse(props);
  return parsed.success ? { name: event, props: parsed.data as ProductEventInput['props'] } : null;
}
