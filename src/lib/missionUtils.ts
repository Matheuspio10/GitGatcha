import { RARITY_ORDER, isRarity } from './rarity';

/**
 * Pure daily-mission logic (no Prisma), shared by the server and the store UI.
 *
 * Mission `targetValue` formats:
 * - OPEN_BOOSTER / WIN_BATTLE / FIGHT / FIGHT_MIXED / FIGHT_TOWER: the count, e.g. "3"
 * - COLLECT_RARITY: a minimum rarity, optionally with a count, e.g. "Rare" or "Uncommon:3"
 * - COLLECT_LANGUAGE / FIGHT_LANGUAGE: a language, optionally with a count, e.g. "Python" or "Python:2"
 */

export type MissionType = 'OPEN_BOOSTER' | 'WIN_BATTLE' | 'COLLECT_RARITY' | 'COLLECT_LANGUAGE' | 'FIGHT' | 'FIGHT_MIXED' | 'FIGHT_TOWER' | 'FIGHT_LANGUAGE';

/** daily: 3 a day · weekly: 2 a week (Monday 00:00 UTC) · dev: 1 team mission a day. */
export type MissionPeriod = 'daily' | 'weekly' | 'dev';

export interface MissionDefinition {
  description: string;
  type: MissionType;
  reward: number;
  targetValue: string;
}

export const DAILY_MISSION_COUNT = 3;

export const MISSION_POOL: MissionDefinition[] = [
  { description: 'Open 2 Boosters', type: 'OPEN_BOOSTER', reward: 150, targetValue: '2' },
  { description: 'Open 3 Boosters', type: 'OPEN_BOOSTER', reward: 300, targetValue: '3' },
  { description: 'Open 5 Boosters', type: 'OPEN_BOOSTER', reward: 500, targetValue: '5' },
  { description: 'Win a Battle', type: 'WIN_BATTLE', reward: 100, targetValue: '1' },
  { description: 'Win 2 Battles', type: 'WIN_BATTLE', reward: 200, targetValue: '2' },
  { description: 'Win 4 Battles', type: 'WIN_BATTLE', reward: 400, targetValue: '4' },
  { description: 'Collect 3 Uncommon or better Cards', type: 'COLLECT_RARITY', reward: 100, targetValue: 'Uncommon:3' },
  { description: 'Collect a Rare or better Card', type: 'COLLECT_RARITY', reward: 150, targetValue: 'Rare' },
  { description: 'Collect an Epic or better Card', type: 'COLLECT_RARITY', reward: 300, targetValue: 'Epic' },
  { description: 'Get a Python Dev', type: 'COLLECT_LANGUAGE', reward: 150, targetValue: 'Python' },
  { description: 'Get a JavaScript Dev', type: 'COLLECT_LANGUAGE', reward: 150, targetValue: 'JavaScript' },
  { description: 'Get a TypeScript Dev', type: 'COLLECT_LANGUAGE', reward: 150, targetValue: 'TypeScript' },
  { description: 'Get an HTML Dev', type: 'COLLECT_LANGUAGE', reward: 150, targetValue: 'HTML' },
  { description: 'Get a Java Dev', type: 'COLLECT_LANGUAGE', reward: 150, targetValue: 'Java' },
  { description: 'Get a Go Dev', type: 'COLLECT_LANGUAGE', reward: 200, targetValue: 'Go' },
  { description: 'Get a Rust Dev', type: 'COLLECT_LANGUAGE', reward: 200, targetValue: 'Rust' },
];

/** Longer goals with bigger rewards, renewed every Monday 00:00 UTC. */
export const WEEKLY_MISSION_COUNT = 2;
export const WEEKLY_MISSION_POOL: MissionDefinition[] = [
  { description: 'Open 10 Boosters this week', type: 'OPEN_BOOSTER', reward: 1000, targetValue: '10' },
  { description: 'Win 8 Battles this week', type: 'WIN_BATTLE', reward: 1000, targetValue: '8' },
  { description: 'Collect 3 Epic or better Cards this week', type: 'COLLECT_RARITY', reward: 1000, targetValue: 'Epic:3' },
  { description: 'Collect 10 Rare or better Cards this week', type: 'COLLECT_RARITY', reward: 800, targetValue: 'Rare:10' },
];

/**
 * The team mission of the day (period 'dev'): done by battling, win or lose, so
 * it doesn't ask for packs like most of the daily ones. It
 * replaced the missions that paid for commits, pull requests and issues: no
 * reward may depend on activity on GitHub (AGENTS.md).
 */
export const TEAM_MISSION_POOL: MissionDefinition[] = [
  { description: 'Fight 3 battles, win or lose', type: 'FIGHT', reward: 150, targetValue: '3' },
  { description: 'Fight with 3 different languages in your team', type: 'FIGHT_MIXED', reward: 150, targetValue: '1' },
  { description: 'Take on a Tower floor, win or lose', type: 'FIGHT_TOWER', reward: 200, targetValue: '1' },
  ...['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Java', 'Go', 'Rust', 'C++', 'C#', 'C', 'Ruby', 'PHP', 'Jupyter Notebook'].map((language): MissionDefinition => (
    { description: `Bring ${language === 'HTML' ? 'an' : 'a'} ${language} dev to a battle`, type: 'FIGHT_LANGUAGE', reward: 150, targetValue: language }
  )),
];

/** The missions that used to pay for GitHub activity: rows still in the database, never assigned nor paid any more. */
export const RETIRED_MISSION_TYPE = 'GITHUB_ACTIVITY';

/** The languages that count for a team: an account without code has none. */
export function teamLanguages(team: readonly { primaryLanguage?: string | null }[]): string[] {
  return [...new Set(team.map(c => c.primaryLanguage).filter((l): l is string => !!l && l !== 'Unknown'))];
}

/** What decides which team missions a player can finish today. */
export interface TeamMissionPlayer {
  languages: readonly string[];
  /** False once they cleared the last floor of this week's Tower: there is nothing left to fight. */
  towerOpen: boolean;
}

/** One mission the player can do: first the kind, then which one. */
export function pickTeamMission({ languages, towerOpen }: TeamMissionPlayer, randomIndex: (n: number) => number): MissionDefinition {
  const possible = TEAM_MISSION_POOL.filter(m =>
    m.type === 'FIGHT_LANGUAGE' ? languages.includes(m.targetValue)
      : m.type === 'FIGHT_MIXED' ? languages.length >= 3
        : m.type === 'FIGHT_TOWER' ? towerOpen
          : true);
  const types = [...new Set(possible.map(m => m.type))];
  const type = types[randomIndex(types.length)];
  const options = possible.filter(m => m.type === type);
  return options[randomIndex(options.length)];
}

/** Something the player did that a mission may count. */
export interface MissionEvent {
  type: MissionType;
  /** Card rarity or language. */
  value?: string;
}

/** Everything a finished battle counts for. */
export function battleEvents(team: readonly { primaryLanguage?: string | null }[], won: boolean, tower = false): MissionEvent[] {
  const languages = teamLanguages(team);
  return [
    { type: 'FIGHT' },
    ...languages.map((value): MissionEvent => ({ type: 'FIGHT_LANGUAGE', value })),
    ...(languages.length >= 3 ? [{ type: 'FIGHT_MIXED' } as const] : []),
    ...(tower ? [{ type: 'FIGHT_TOWER' } as const] : []),
    ...(won ? [{ type: 'WIN_BATTLE' } as const] : []),
  ];
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Monday 00:00 UTC of the week that contains `date`. */
export function utcWeekStart(date: Date): Date {
  const day = utcDayStart(date);
  const sinceMonday = (day.getUTCDay() + 6) % 7;
  return new Date(day.getTime() - sinceMonday * DAY_MS);
}

/** When the weekly missions next refresh (next Monday 00:00 UTC). */
export function nextWeeklyReset(now: Date = new Date()): Date {
  return new Date(utcWeekStart(now).getTime() + 7 * DAY_MS);
}

/** A set assigned before the current period started (day or week) must be replaced. */
export function needsNewSet(assignedAt: Date[], periodStart: Date): boolean {
  return assignedAt.length === 0 || assignedAt.some(d => d.getTime() < periodStart.getTime());
}

/** Midnight UTC of the day that contains `date`. */
export function utcDayStart(date: Date): Date {
  return new Date(Math.floor(date.getTime() / DAY_MS) * DAY_MS);
}

/** When the daily missions next refresh (next midnight UTC). */
export function nextMissionReset(now: Date = new Date()): Date {
  return new Date(utcDayStart(now).getTime() + DAY_MS);
}

/**
 * A player's missions belong to the UTC day they were assigned on. They need a
 * fresh set when they have none, or when any of them is from a previous day.
 */
export function needsNewMissions(assignedAt: Date[], now: Date = new Date()): boolean {
  if (assignedAt.length === 0) return true;
  const today = utcDayStart(now).getTime();
  return assignedAt.some(d => d.getTime() < today);
}

/** Splits "Rare:3" into { value: "Rare", count: 3 }; a plain value counts once. */
export function parseCollectTarget(targetValue: string | null | undefined): { value: string | null; count: number } {
  if (!targetValue) return { value: null, count: 1 };
  const match = targetValue.match(/^(.*):(\d+)$/);
  if (match) return { value: match[1], count: Math.max(1, parseInt(match[2], 10)) };
  return { value: targetValue, count: 1 };
}

/** How many qualifying events complete the mission. */
export function missionRequiredCount(type: string, targetValue: string | null | undefined): number {
  if (type === 'COLLECT_RARITY' || type === 'COLLECT_LANGUAGE' || type === 'FIGHT_LANGUAGE') return parseCollectTarget(targetValue).count;
  const n = parseInt(targetValue || '1', 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

/** True when `cardRarity` is `targetRarity` or higher (an Epic pull completes "Collect a Rare"). */
export function rarityMeetsTarget(cardRarity: string | null | undefined, targetRarity: string | null | undefined): boolean {
  if (!isRarity(cardRarity) || !isRarity(targetRarity)) return false;
  return RARITY_ORDER.indexOf(cardRarity) >= RARITY_ORDER.indexOf(targetRarity);
}

/** Whether a progress event (`eventValue` = card rarity / language) counts toward a mission. */
export function missionMatchesEvent(type: string, targetValue: string | null | undefined, eventValue?: string): boolean {
  if (type === 'COLLECT_RARITY') {
    const { value } = parseCollectTarget(targetValue);
    return value === null || rarityMeetsTarget(eventValue, value);
  }
  if (type === 'COLLECT_LANGUAGE' || type === 'FIGHT_LANGUAGE') {
    const { value } = parseCollectTarget(targetValue);
    return value === null || (!!eventValue && eventValue.toLowerCase() === value.toLowerCase());
  }
  // Count-based missions (OPEN_BOOSTER, WIN_BATTLE, FIGHT…): every event counts
  return true;
}

/**
 * Picks `count` missions, preferring distinct types so a day is never e.g. three
 * "open boosters" missions. `randomIndex(n)` returns an integer in [0, n).
 */
export function pickDailyMissions<T extends { type: string }>(
  pool: readonly T[],
  count: number,
  randomIndex: (n: number) => number,
): T[] {
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const picked: T[] = [];
  const usedTypes = new Set<string>();
  for (const m of shuffled) {
    if (picked.length >= count) break;
    if (!usedTypes.has(m.type)) {
      picked.push(m);
      usedTypes.add(m.type);
    }
  }
  for (const m of shuffled) {
    if (picked.length >= count) break;
    if (!picked.includes(m)) picked.push(m);
  }
  return picked;
}
