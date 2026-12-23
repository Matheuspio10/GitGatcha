import { test, describe } from 'node:test';
import assert from 'node:assert';
import { MESSAGES } from '../i18n/messages';
import { gameName } from './storedText';
import {
  MISSION_POOL,
  WEEKLY_MISSION_POOL,
  WEEKLY_MISSION_COUNT,
  TEAM_MISSION_POOL,
  battleEvents,
  pickTeamMission,
  teamLanguages,
  needsNewSet,
  nextWeeklyReset,
  utcWeekStart,
  missionMatchesEvent,
  missionRequiredCount,
  needsNewMissions,
  nextMissionReset,
  pickDailyMissions,
  rarityMeetsTarget,
  utcDayStart,
} from './missionUtils';

describe('mission day logic', () => {
  const now = new Date('2026-10-12T15:00:00.000Z');

  test('UTC day start and next reset', () => {
    assert.strictEqual(utcDayStart(now).toISOString(), '2026-10-12T00:00:00.000Z');
    assert.strictEqual(nextMissionReset(now).toISOString(), '2026-10-13T00:00:00.000Z');
    assert.strictEqual(nextMissionReset(new Date('2026-10-12T23:59:59.999Z')).toISOString(), '2026-10-13T00:00:00.000Z');
  });

  test('needs new missions when none, or any is from a previous UTC day', () => {
    assert.strictEqual(needsNewMissions([], now), true);
    assert.strictEqual(needsNewMissions([new Date('2026-10-12T00:00:00.000Z'), new Date('2026-10-12T14:00:00.000Z')], now), false);
    assert.strictEqual(needsNewMissions([new Date('2026-10-11T23:59:59.999Z')], now), true);
    assert.strictEqual(needsNewMissions([new Date('2026-10-12T01:00:00.000Z'), new Date('2026-09-01T10:00:00.000Z')], now), true);
  });
});

describe('rarityMeetsTarget', () => {
  test('target rarity or higher', () => {
    assert.strictEqual(rarityMeetsTarget('Rare', 'Rare'), true);
    assert.strictEqual(rarityMeetsTarget('Epic', 'Rare'), true);
    assert.strictEqual(rarityMeetsTarget('Legendary', 'Rare'), true);
    assert.strictEqual(rarityMeetsTarget('Uncommon', 'Rare'), false);
    assert.strictEqual(rarityMeetsTarget('Common', 'Rare'), false);
    assert.strictEqual(rarityMeetsTarget('Mythic', 'Rare'), false);
    assert.strictEqual(rarityMeetsTarget(undefined, 'Rare'), false);
  });
});

describe('mission matching and counts', () => {
  test('required counts', () => {
    assert.strictEqual(missionRequiredCount('OPEN_BOOSTER', '3'), 3);
    assert.strictEqual(missionRequiredCount('WIN_BATTLE', null), 1);
    assert.strictEqual(missionRequiredCount('COLLECT_RARITY', 'Rare'), 1);
    assert.strictEqual(missionRequiredCount('COLLECT_RARITY', 'Uncommon:3'), 3);
    assert.strictEqual(missionRequiredCount('COLLECT_LANGUAGE', 'Python'), 1);
    assert.strictEqual(missionRequiredCount('COLLECT_LANGUAGE', 'C++:2'), 2);
  });

  test('COLLECT_RARITY counts higher rarities', () => {
    assert.strictEqual(missionMatchesEvent('COLLECT_RARITY', 'Rare', 'Legendary'), true);
    assert.strictEqual(missionMatchesEvent('COLLECT_RARITY', 'Uncommon:3', 'Uncommon'), true);
    assert.strictEqual(missionMatchesEvent('COLLECT_RARITY', 'Rare', 'Common'), false);
  });

  test('COLLECT_LANGUAGE matches the language only', () => {
    assert.strictEqual(missionMatchesEvent('COLLECT_LANGUAGE', 'Python', 'Python'), true);
    assert.strictEqual(missionMatchesEvent('COLLECT_LANGUAGE', 'Python', 'python'), true);
    assert.strictEqual(missionMatchesEvent('COLLECT_LANGUAGE', 'Python', 'JavaScript'), false);
    assert.strictEqual(missionMatchesEvent('COLLECT_LANGUAGE', 'Python', undefined), false);
  });

  test('count missions match every event', () => {
    assert.strictEqual(missionMatchesEvent('OPEN_BOOSTER', '3'), true);
    assert.strictEqual(missionMatchesEvent('WIN_BATTLE', '2'), true);
  });
});

describe('pickDailyMissions', () => {
  test('picks distinct missions of distinct types when possible', () => {
    for (let seed = 0; seed < 50; seed++) {
      let state = seed + 1;
      const rnd = (n: number) => {
        state = (state * 1103515245 + 12345) % 2147483648;
        return state % n;
      };
      const picked = pickDailyMissions(MISSION_POOL, 3, rnd);
      assert.strictEqual(picked.length, 3);
      assert.strictEqual(new Set(picked.map(p => p.description)).size, 3);
      assert.strictEqual(new Set(picked.map(p => p.type)).size, 3);
    }
  });

  test('fills with repeated types when the pool lacks variety', () => {
    const pool = [{ type: 'A', id: 1 }, { type: 'A', id: 2 }, { type: 'B', id: 3 }];
    const picked = pickDailyMissions(pool, 3, () => 0);
    assert.strictEqual(picked.length, 3);
    assert.strictEqual(new Set(picked.map(p => p.id)).size, 3);
  });

  test('pool has ~15 valid missions with unique descriptions', () => {
    assert.ok(MISSION_POOL.length >= 15);
    assert.strictEqual(new Set(MISSION_POOL.map(m => m.description)).size, MISSION_POOL.length);
    for (const m of MISSION_POOL) assert.ok(missionRequiredCount(m.type, m.targetValue) >= 1);
  });
});

describe('weekly and team missions', () => {
  test('weeks start on Monday 00:00 UTC', () => {
    // 2026-10-15 is a Thursday
    assert.strictEqual(utcWeekStart(new Date('2026-10-15T13:00:00Z')).toISOString(), '2026-10-12T00:00:00.000Z');
    assert.strictEqual(utcWeekStart(new Date('2026-10-12T00:00:00Z')).toISOString(), '2026-10-12T00:00:00.000Z');
    assert.strictEqual(utcWeekStart(new Date('2026-10-18T23:59:59Z')).toISOString(), '2026-10-12T00:00:00.000Z');
    assert.strictEqual(nextWeeklyReset(new Date('2026-10-15T13:00:00Z')).toISOString(), '2026-10-19T00:00:00.000Z');
  });

  test('a set from before the period is replaced', () => {
    const week = utcWeekStart(new Date('2026-10-15T13:00:00Z'));
    assert.strictEqual(needsNewSet([], week), true);
    assert.strictEqual(needsNewSet([new Date('2026-10-12T08:00:00Z')], week), false);
    assert.strictEqual(needsNewSet([new Date('2026-10-11T23:00:00Z')], week), true);
  });

  const random = (seed: number) => (n: number) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed % n;
  };

  test('a team mission is always possible with the cards the player owns, and every kind comes up', () => {
    for (const owned of [[], ['Python'], ['Haskell', 'Lua'], ['Python', 'Go', 'Haskell'], ['C', 'C++', 'C#', 'Rust']]) for (const towerOpen of [true, false]) {
      const seen = new Set<string>();
      for (let seed = 1; seed <= 300; seed++) {
        const m = pickTeamMission({ languages: owned, towerOpen }, random(seed * 7919));
        seen.add(m.type);
        if (m.type === 'FIGHT_LANGUAGE') assert.ok(owned.includes(m.targetValue), `${m.targetValue} with ${owned}`);
        if (m.type === 'FIGHT_MIXED') assert.ok(owned.length >= 3);
        if (m.type === 'FIGHT_TOWER') assert.ok(towerOpen, 'nothing left to fight in the Tower this week');
      }
      const languageMission = owned.some(l => TEAM_MISSION_POOL.some(m => m.targetValue === l));
      assert.strictEqual(seen.size, 1 + (towerOpen ? 1 : 0) + (languageMission ? 1 : 0) + (owned.length >= 3 ? 1 : 0), String(owned));
    }
  });

  test('what a battle counts for', () => {
    const team = (...languages: (string | null)[]) => languages.map(primaryLanguage => ({ primaryLanguage }));
    assert.deepStrictEqual(battleEvents(team('Go', 'Go', null), false), [{ type: 'FIGHT' }, { type: 'FIGHT_LANGUAGE', value: 'Go' }]);
    assert.deepStrictEqual(battleEvents(team('Go', 'Rust', 'C'), true, true).map(e => e.type),
      ['FIGHT', 'FIGHT_LANGUAGE', 'FIGHT_LANGUAGE', 'FIGHT_LANGUAGE', 'FIGHT_MIXED', 'FIGHT_TOWER', 'WIN_BATTLE']);
    // An account without code is not a third language
    assert.deepStrictEqual(teamLanguages(team('Go', 'Rust', 'Unknown')), ['Go', 'Rust']);
  });

  test('a team mission counts the battle once, whatever the team', () => {
    const events = battleEvents([{ primaryLanguage: 'Go' }, { primaryLanguage: 'Go' }, { primaryLanguage: 'Rust' }], true);
    for (const m of TEAM_MISSION_POOL) {
      const hits = events.filter(e => e.type === m.type && missionMatchesEvent(m.type, m.targetValue, e.value)).length;
      assert.strictEqual(hits, m.type === 'FIGHT' || (m.type === 'FIGHT_LANGUAGE' && ['Go', 'Rust'].includes(m.targetValue)) ? 1 : 0, m.description);
    }
  });

  test('no mission pays for activity on GitHub', () => {
    for (const m of [...MISSION_POOL, ...WEEKLY_MISSION_POOL, ...TEAM_MISSION_POOL]) {
      assert.match(m.type, /^(OPEN_BOOSTER|WIN_BATTLE|COLLECT_RARITY|COLLECT_LANGUAGE|FIGHT|FIGHT_MIXED|FIGHT_TOWER|FIGHT_LANGUAGE)$/);
      assert.doesNotMatch(m.description, /github|commit|pull request|issue|review|star|fork/i);
    }
  });

  test('every mission has its text in both languages, and the retired ones keep theirs for the BITS history', () => {
    const text = (messages: (typeof MESSAGES)['en'], key: string) => key.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], messages.game);
    const retired = ['PushEvent', 'PullRequestEvent:opened', 'IssuesEvent:opened', 'PullRequestReviewEvent', 'IssueCommentEvent']
      .map(targetValue => ({ description: 'old', type: 'GITHUB_ACTIVITY', targetValue }));
    const all = [...MISSION_POOL.map(m => ['daily', m] as const), ...WEEKLY_MISSION_POOL.map(m => ['weekly', m] as const), ...[...TEAM_MISSION_POOL, ...retired].map(m => ['dev', m] as const)];
    for (const messages of Object.values(MESSAGES)) for (const [period, m] of all) {
      const ref = gameName.mission(period, m);
      assert.ok(typeof ref === 'object' && 'key' in ref && typeof text(messages, ref.key) === 'string', m.description + m.targetValue);
    }
  });

  test('every pool mission has a sensible target', () => {
    for (const m of [...WEEKLY_MISSION_POOL, ...TEAM_MISSION_POOL]) {
      assert.ok(m.reward > 0 && m.targetValue);
    }
    assert.ok(WEEKLY_MISSION_POOL.length >= WEEKLY_MISSION_COUNT);
  });
});
