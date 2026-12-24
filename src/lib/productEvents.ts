/**
 * What the game measures about its own use, to answer one question: does
 * anyone come back because they want to? (docs/product/ANALYTICS.md). Pure and
 * client-safe; checking is in productEventSchemas.ts, writing in
 * productEventService.ts, reading in productMetrics.ts.
 *
 * Every property is a short code from a fixed list or shape: never text the
 * person typed, a name, an address or an IP.
 */
import type { BitsReason } from './bitsReasons';

export const EVENT_KEEP_DAYS = 180;
/** Random id of a visitor without an account. Set by the server, lives as long as the events do. */
export const ANON_COOKIE = 'gg_anon';
/** Set to "1" on the privacy page by whoever doesn't want to be measured. */
export const NO_MEASURE_COOKIE = 'gg_no_measure';
/** Days start at midnight in Brazil, where the first players are: an evening game is one day, not two. */
export const MEASURE_TIME_ZONE = 'America/Sao_Paulo';

export const PUBLIC_PAGES = ['home', 'try', 'login', 'card', 'player', 'replay', 'challenge', 'daily', 'wiki', 'remove', 'privacy', 'other'] as const;
export type PublicPage = typeof PUBLIC_PAGES[number];
export const VISIT_SOURCES = ['direct', 'invite', 'internal', 'github', 'x', 'reddit', 'linkedin', 'tabnews', 'hackernews', 'search', 'other'] as const;
export type VisitSource = typeof VISIT_SOURCES[number];
export const SHARE_KINDS = ['card', 'player', 'replay', 'challenge', 'invite', 'readme', 'league', 'daily'] as const;
export type ShareKind = typeof SHARE_KINDS[number];

export const SHARE_CHANNELS = ['copy', 'x', 'native'] as const;

export interface EventPropsOf {
  session_start: { device: 'phone' | 'computer'; locale: 'en' | 'pt-BR' };
  landing_view: { page: PublicPage; src: VisitSource };
  share_clicked: { kind: ShareKind; channel: typeof SHARE_CHANNELS[number] };
  daily_finished: { challenge: string; solved: boolean; attempts: number };
  guest_pack_opened: Record<string, never>;
  signup_completed: { provider: 'github' | 'google' | 'email' };
  prize_claimed: Record<string, never>;
  pack_opened: { pack: string };
  battle_finished: { mode: string; won: boolean };
  blocked: { scope: string };
}
export type EventName = keyof EventPropsOf;

/**
 * `action`: the person did something in the game. Opening a page is not enough,
 * and being paid never counts. `client`: a browser may send it.
 */
export const EVENT_RULES: Record<EventName, { action: boolean; client: boolean }> = {
  session_start: { action: false, client: true },
  landing_view: { action: false, client: true },
  share_clicked: { action: true, client: true },
  daily_finished: { action: true, client: true },
  guest_pack_opened: { action: true, client: false },
  signup_completed: { action: false, client: false },
  prize_claimed: { action: true, client: false },
  pack_opened: { action: true, client: false },
  battle_finished: { action: true, client: false },
  blocked: { action: false, client: false },
};
export const ACTION_EVENTS = (Object.keys(EVENT_RULES) as EventName[]).filter(n => EVENT_RULES[n].action);

const dayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: MEASURE_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' });
/** "2026-12-24" in MEASURE_TIME_ZONE. */
export const measureDay = (at: Date): string => dayFormat.format(at);

/**
 * The part of the id that makes an event count once (a visit once a day, a
 * challenge once ever), or null when every occurrence counts.
 */
export function onceKey(name: EventName, props: Record<string, unknown>, at: Date): string | null {
  switch (name) {
    case 'session_start': return measureDay(at);
    case 'landing_view': return `${measureDay(at)}:${props.page}`;
    case 'blocked': return `${measureDay(at)}:${props.scope}`;
    case 'daily_finished': return String(props.challenge);
    case 'signup_completed': return 'once';
    default: return null;
  }
}

/**
 * BITS reasons that prove the person acted at that moment. The others can land
 * in the account of someone who isn't there: automatic prizes, a friend
 * answering a challenge or accepting a trade, refunds. Counting those is how
 * 13 idle accounts once looked like 13 players. Prizes are claimed by hand since
 * 24/12/2026, but older rows of the same reasons were automatic: the claim is
 * counted by its event (prize_claimed), not by its BITS.
 */
export const BITS_REASON_IS_ACTION: Record<BitsReason, boolean> = {
  opening_balance: false,
  starting_bits: false,
  pack_purchase: true,
  forge: true,
  stamina_recover: true,
  league_entry: true,
  league_refund: false,
  battle_reward: false,
  mission: false,
  daily_login: true,
  level_up: false,
  achievement: false,
  github_link: true,
  share_bonus: true,
  onboarding: true,
  referral: false,
  rank_promotion: false,
  season_reward: false,
  challenge_stake: true,
  challenge_payout: false,
  challenge_refund: false,
  tower_reward: true,
  sprint_reward: false,
  card_training: true,
  card_gift: true,
  card_trade: false,
  league_reward: false,
};
export const ACTION_REASONS = (Object.keys(BITS_REASON_IS_ACTION) as BitsReason[]).filter(r => BITS_REASON_IS_ACTION[r]);

const PAGES: Record<string, PublicPage> = {
  '': 'home', try: 'try', login: 'login', card: 'card', u: 'player', replay: 'replay', challenge: 'challenge',
  lab: 'daily', wiki: 'wiki', 'remove-my-card': 'remove', privacy: 'privacy',
};
/** Which public page a path is, without what follows it (a login, a battle id). */
export function publicPage(pathname: string): PublicPage {
  const first = pathname.split('/')[1] ?? '';
  return Object.hasOwn(PAGES, first) ? PAGES[first] : 'other';
}

const SOURCES: [RegExp, VisitSource][] = [
  [/(^|\.)github\.com$/, 'github'],
  [/(^|\.)(x\.com|twitter\.com|t\.co)$/, 'x'],
  [/(^|\.)(reddit\.com|redd\.it)$/, 'reddit'],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'linkedin'],
  [/(^|\.)tabnews\.com\.br$/, 'tabnews'],
  [/^news\.ycombinator\.com$/, 'hackernews'],
  [/(^|\.)(google\.[a-z.]{2,6}|bing\.com|duckduckgo\.com)$/, 'search'],
];
/** Where a visit came from, as one of a few names: the address itself is never sent. */
export function visitSource(referrer: string, ownHost: string, invited: boolean): VisitSource {
  if (invited) return 'invite';
  let host: string;
  try { host = new URL(referrer).host.toLowerCase(); } catch { return 'direct'; }
  if (host === ownHost.toLowerCase()) return 'internal';
  return SOURCES.find(([pattern]) => pattern.test(host))?.[1] ?? 'other';
}
