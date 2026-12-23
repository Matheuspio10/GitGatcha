import { prisma } from './prisma';
import { randomInt } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { withUserLock, Tx, asArray, UserFacingError } from './userLock';
import { grantXP, InventoryItem, XP_AMOUNTS } from './xpService';
import { getPackById } from './packDefinitions';
import { DAILY_COOLDOWN_MS, loginCalendarState, nextStreakDay, rewardForDay } from './loginCalendar';
import {
  DAILY_MISSION_COUNT,
  MISSION_POOL,
  WEEKLY_MISSION_COUNT,
  WEEKLY_MISSION_POOL,
  missionMatchesEvent,
  missionRequiredCount,
  needsNewSet,
  pickDailyMissions,
  pickTeamMission,
  RETIRED_MISSION_TYPE,
  teamLanguages,
  utcDayStart,
  utcWeekStart,
  type MissionDefinition,
  type MissionEvent,
  type MissionPeriod,
  type TeamMissionPlayer,
} from './missionUtils';
import { TOWER_TOP_FLOOR } from './tower';
import { gameName, storedText, type StoredValue } from './storedText';

export { nextMissionReset, nextWeeklyReset } from './missionUtils';

const userMissionInclude = { mission: true } as const;

type PeriodConfig = { pick: (tx: Tx, userId: string, now: Date) => Promise<readonly MissionDefinition[]>; start: (now: Date) => Date };

const random = (n: number) => randomInt(0, n);

/** What the player can do today, so nobody gets a team mission they can't finish. */
async function teamMissionPlayer(tx: Tx, userId: string, now: Date): Promise<TeamMissionPlayer> {
  const cards = await tx.card.findMany({ where: { owners: { some: { userId } } }, select: { primaryLanguage: true }, distinct: ['primaryLanguage'] });
  const run = await tx.towerRun.findUnique({ where: { userId_weekStart: { userId, weekStart: utcWeekStart(now) } }, select: { cleared: true } });
  return { languages: teamLanguages(cards), towerOpen: (run?.cleared ?? 0) < TOWER_TOP_FLOOR };
}

/** Each mission period keeps its own set of the player's missions. */
const PERIODS: Record<MissionPeriod, PeriodConfig> = {
  daily: { pick: async () => pickDailyMissions(MISSION_POOL, DAILY_MISSION_COUNT, random), start: utcDayStart },
  weekly: { pick: async () => pickDailyMissions(WEEKLY_MISSION_POOL, WEEKLY_MISSION_COUNT, random), start: utcWeekStart },
  dev: { pick: async (tx, userId, now) => [pickTeamMission(await teamMissionPlayer(tx, userId, now), random)], start: utcDayStart },
};

/** Mission rows are shared templates, matched by their full definition. */
async function missionIdsFor(tx: Tx, defs: readonly MissionDefinition[]): Promise<string[]> {
  const existing = await tx.mission.findMany({ where: { description: { in: defs.map(p => p.description) } } });
  const ids: string[] = [];
  for (const def of defs) {
    const match = existing.find(m =>
      m.description === def.description && m.type === def.type &&
      m.targetValue === def.targetValue && m.reward === def.reward,
    );
    ids.push(match ? match.id : (await tx.mission.create({ data: def })).id);
  }
  return ids;
}

type HeldMission = { createdAt: Date; period: string; completed: boolean; mission: { type: string } };

/** Whether the player's set of a period is missing, from a previous one, or a mission that no longer exists. */
function setOutdated(held: readonly HeldMission[], period: MissionPeriod, now: Date): boolean {
  const rows = held.filter(m => m.period === period);
  // A GitHub mission already paid today stays on the board until midnight
  return rows.some(m => m.mission.type === RETIRED_MISSION_TYPE && !m.completed)
    || needsNewSet(rows.map(m => m.createdAt), PERIODS[period].start(now));
}

const MISSION_PERIODS = Object.keys(PERIODS) as MissionPeriod[];

/**
 * Makes sure the player holds the current daily, weekly and team missions,
 * replacing outdated sets with new random ones. Must run under the user lock so
 * two parallel calls can't both assign a set.
 */
async function ensureMissions(tx: Tx, userId: string, now = new Date()) {
  const current = await tx.userMission.findMany({ where: { userId }, include: userMissionInclude });
  const outdated = MISSION_PERIODS.filter(period => setOutdated(current, period, now));
  if (outdated.length === 0) return current;

  for (const period of outdated) {
    const missionIds = await missionIdsFor(tx, await PERIODS[period].pick(tx, userId, now));
    await tx.userMission.deleteMany({ where: { userId, period } });
    await tx.userMission.createMany({ data: missionIds.map(missionId => ({ userId, missionId, period, createdAt: now })) });
  }
  return tx.userMission.findMany({ where: { userId }, include: userMissionInclude });
}

/** The player's current missions (daily, weekly, dev), each with the `required` count to complete it. */
export async function getUserMissions(userId: string) {
  const now = new Date();
  let missions = await prisma.userMission.findMany({ where: { userId }, include: userMissionInclude });

  // Only take the lock when a set must be (re)assigned (first visit of the day or week)
  if (MISSION_PERIODS.some(period => setOutdated(missions, period, now))) {
    missions = await withUserLock(userId, tx => ensureMissions(tx, userId, now));
  }

  return missions.map(um => ({
    ...um,
    period: um.period as MissionPeriod,
    required: missionRequiredCount(um.mission.type, um.mission.targetValue),
  }));
}

/** Counts what the player just did toward every mission they hold, and pays the ones it completes. */
export async function advanceMissions(userId: string, events: readonly MissionEvent[]) {
  if (events.length === 0) return;
  // Locked so two parallel progress events can't both complete (and pay) the same mission.
  return withUserLock(userId, async (tx) => {
    // Progress always goes to the current missions, even if the player hasn't opened the store yet.
    const missions = await ensureMissions(tx, userId);

    let totalCurrencyGained = 0;
    let totalXPGained = 0;
    const completedNames: StoredValue[] = [];

    for (const um of missions) {
      if (um.completed) continue;
      // e.g. looking for "Python" but we opened "JavaScript", or a Common for "Collect a Rare"
      const hits = events.filter(e => e.type === um.mission.type && missionMatchesEvent(um.mission.type, um.mission.targetValue, e.value)).length;
      if (hits === 0) continue;

      const required = missionRequiredCount(um.mission.type, um.mission.targetValue);
      const newProgress = Math.min(um.progress + hits, required);
      const isComplete = newProgress >= required;

      await tx.userMission.update({
        where: { id: um.id },
        data: {
          progress: newProgress,
          completed: isComplete
        }
      });

      if (isComplete) {
        totalCurrencyGained += um.mission.reward;
        totalXPGained += XP_AMOUNTS.COMPLETE_DAILY_CHALLENGE;
        completedNames.push(gameName.mission(um.period, um.mission));
      }
    }

    if (totalXPGained > 0 || totalCurrencyGained > 0) {
      await grantXP(userId, totalXPGained, totalCurrencyGained, tx, 'mission', storedText('name', { name: completedNames }));
    }
  });
}

/**
 * The same, for when the game already happened and was paid: a problem with the
 * missions must not turn it into an error. Awaited anyway: on serverless, work
 * left running after the response can be killed.
 */
export async function advanceMissionsSafe(userId: string, events: readonly MissionEvent[]) {
  try {
    await advanceMissions(userId, events);
  } catch (err) {
    console.error('Mission progress error:', err);
  }
}

/** One swap per UTC day: replaces an unfinished daily mission with another one from the pool. */
export async function rerollDailyMission(userId: string, userMissionId: string) {
  return withUserLock(userId, async (tx) => {
    const now = new Date();
    const user = await tx.user.findUnique({ where: { id: userId }, select: { missionRerollAt: true } });
    if (user?.missionRerollAt && user.missionRerollAt.getTime() >= utcDayStart(now).getTime()) {
      throw new UserFacingError('missions.alreadySwapped', 409);
    }
    const missions = await ensureMissions(tx, userId, now);
    const target = missions.find(m => m.id === userMissionId);
    if (!target || target.period !== 'daily') throw new UserFacingError('missions.notFound', 404);
    if (target.completed) throw new UserFacingError('missions.alreadyDone');

    const held = new Set(missions.filter(m => m.period === 'daily').map(m => m.mission.description));
    const options = MISSION_POOL.filter(m => !held.has(m.description));
    if (options.length === 0) throw new UserFacingError('missions.noSwapOption');
    const replacement = options[randomInt(0, options.length)];
    const [missionId] = await missionIdsFor(tx, [replacement]);

    await tx.userMission.update({ where: { id: target.id }, data: { missionId, progress: 0 } });
    await tx.user.update({ select: { id: true }, where: { id: userId }, data: { missionRerollAt: now } });
    return replacement;
  });
}

/** Login-calendar status of the player (for the store's 7-day calendar). Null when the user doesn't exist. */
export async function getDailyStatus(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { lastDailyClaimAt: true, loginStreak: true },
  });
  if (!user) return null;
  return loginCalendarState(user.loginStreak, user.lastDailyClaimAt, new Date());
}

/**
 * Daily reward with a 7-day login calendar: one claim every 24h; claiming within
 * 48h of the previous claim moves the streak forward (1 → 7, then a new cycle),
 * otherwise it restarts at day 1. Day 7 also adds a booster to the inventory.
 */
export async function claimDailyReward(userId: string) {
  return withUserLock(userId, async (tx) => {
    const user = await tx.user.findUnique({
      where: { id: userId },
      select: { lastDailyClaimAt: true, loginStreak: true }
    });

    if (!user) return { success: false as const, error: 'common.userNotFound' as const };

    const now = new Date();
    const status = loginCalendarState(user.loginStreak, user.lastDailyClaimAt, now);

    if (!status.canClaim && user.lastDailyClaimAt) {
      return {
        success: false as const,
        error: 'store.dailyAlreadyClaimed' as const,
        nextClaimAt: new Date(user.lastDailyClaimAt.getTime() + DAILY_COOLDOWN_MS).toISOString(),
        remainingMs: status.remainingMs,
        streak: status,
      };
    }

    const day = nextStreakDay(user.loginStreak, user.lastDailyClaimAt, now);
    const reward = rewardForDay(day);

    // XP (and the BITS) first: a level-up may add boosters to the inventory, read it afterwards
    const xpResult = await grantXP(userId, XP_AMOUNTS.LOGIN_STREAK, reward.bits, tx, 'daily_login', storedText('dayDetail', { day }));

    let packGranted: InventoryItem | null = null;
    const data: Prisma.UserUpdateInput = { lastDailyClaimAt: now, loginStreak: day };
    if (reward.packId) {
      const pack = getPackById(reward.packId);
      const after = await tx.user.findUnique({ where: { id: userId }, select: { inventory: true } });
      packGranted = {
        packId: reward.packId,
        packName: pack?.name ?? reward.packName ?? reward.packId,
        acquiredAt: now.toISOString(),
        source: 'login_streak',
      };
      data.inventory = [...asArray<InventoryItem>(after?.inventory), packGranted] as unknown as Prisma.InputJsonValue;
    }

    const updated = await tx.user.update({
      where: { id: userId },
      data,
      select: { currency: true },
    });

    return {
      success: true as const,
      amount: reward.bits,
      newCurrency: updated.currency,
      xpResult,
      nextClaimAt: new Date(now.getTime() + DAILY_COOLDOWN_MS).toISOString(),
      day,
      packGranted,
      streak: loginCalendarState(day, now, now),
    };
  });
}
