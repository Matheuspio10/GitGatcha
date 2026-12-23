import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MESSAGES } from '../i18n/messages';
import {
  allLineups, attemptSquares, billOf, costNow, explain, forecast, guess, isValidLineup, MAX_ATTEMPTS, runLineup, shareGrid, solve, TWISTS,
  type Attempt, type DailyRepoChallenge,
} from './dailyRepo';
import {
  bestThree, combatLanguages, DAYS, drawOffer, guesses, languagesAreDistinct, nobodyIsBestAtEverything, obviousLineup, PHASE_STATS, pointless,
  problemsOf, readability, rivalFromFacts, surprises, TWIST_RULES,
} from './dailyRepoGenerator';
import { mulberry32 } from './seededRng';

const FILE = fileURLToPath(new URL('./dailyRepoChallenges.json', import.meta.url));
const challenges = JSON.parse(readFileSync(FILE, 'utf8')) as DailyRepoChallenge[];
const solved = challenges.map(solve);
const winnersOf = (i: number) => solved[i].filter(s => s.won).map(s => s.lineup);
const wins = (i: number, l: readonly number[]) => winnersOf(i).some(w => w.join() === l.join());

test('every saved challenge passes the generator rules for its day', () => {
  assert.equal(challenges.length, 5);
  challenges.forEach((c, i) => {
    assert.equal(c.slug, DAYS[i].slug);
    assert.equal(c.twist, DAYS[i].target.twist);
    assert.deepEqual(problemsOf(c, DAYS[i].target), [], c.repo);
    assert.equal(c.winners, winnersOf(i).length, c.repo);
    assert.equal(c.best, Math.max(...winnersOf(i).map(w => runLineup(c, w).duels.at(-1)!.devHp.end)), c.repo);
  });
});

test('the idea told to the player is a fact, checked against the real battles', () => {
  assert.deepEqual(challenges.map(c => c.twist), [...TWISTS]);
  challenges.forEach((c, i) => assert.ok(TWIST_RULES[c.twist](c.cost, winnersOf(i)), c.repo));
});

test('the numbers on the page let a player work out the result, and never promise the opposite of what happens', () => {
  for (const c of challenges) {
    const list = guesses(c, c.twist);
    assert.ok(readability(list) >= 0.95, `${c.repo}: ${readability(list)}`);
    assert.deepEqual(surprises(list, c.twist), [], c.repo);
  }
});

test('the number of whoever enters next is their real battle: 100% or less means the phase falls', () => {
  for (const c of challenges) {
    for (const lineup of allLineups(c.offer.length)) {
      const { duels } = runLineup(c, lineup);
      lineup.forEach((dev, place) => {
        const duel = duels.find(d => d.dev === dev);
        if (!duel) return;
        const shown = costNow(c, lineup.slice(0, place), dev);
        const at = `${c.repo} ${lineup} (${place + 1})`;
        assert.equal(shown.findIndex(x => x !== null), duel.phase, at);
        assert.equal(shown[duel.phase]! <= 100, duel.phaseHp.end === 0, at);
        if (duel.phaseHp.end === 0) assert.equal(shown[duel.phase], 100 - duel.devHp.end, at);
      });
    }
    // The table before any pick
    c.offer.forEach((_, dev) => assert.deepEqual(costNow(c, [], dev), c.cost[dev], c.repo));
  }
});

test('there is a choice to make: nobody is the best everywhere, nobody is hopeless, and after the first day the obvious teams lose', () => {
  challenges.forEach((c, i) => {
    assert.ok(nobodyIsBestAtEverything(c.cost), c.repo);
    assert.equal(pointless(c.cost).hopeless, 0, c.repo);
    assert.ok(!c.cost.flat().includes(100), `${c.repo}: a cost of exactly 100% says nothing`);
    assert.equal(wins(i, obviousLineup(c.cost)), i === 0, c.repo);
    if (i > 0) assert.equal(wins(i, bestThree(c.cost)), false, c.repo);
  });
});

test('the forecast of the first two picks is what happens, whoever comes third', () => {
  for (const c of challenges) {
    for (const lineup of allLineups(c.offer.length)) {
      const real = runLineup(c, lineup).duels;
      for (const n of [1, 2]) {
        const picks = lineup.slice(0, n);
        const plan = forecast(c, picks);
        assert.deepEqual(plan.duels, real.filter(d => picks.includes(d.dev)), `${c.repo} ${lineup} (${n})`);
        // The next one enters exactly there
        const next = real.find(d => d.dev === lineup[n]);
        if (next) assert.deepEqual({ phase: next.phase, left: next.phaseHp.start }, { phase: plan.phase, left: plan.left }, `${c.repo} ${lineup} (${n})`);
      }
      assert.ok(forecast(c, lineup.slice(0, 2)).phase < 3, `${c.repo} ${lineup}: two developers are enough, the third doesn't matter`);
    }
  }
});

test('an empty plan is the whole project', () => {
  assert.deepEqual(forecast(challenges[0], []), { duels: [], phase: 0, left: 100 });
});

test('adding up what is left', () => {
  assert.equal(billOf([null, 40, 55]), 95);
  assert.deepEqual(guess([[null, 40, 55]], { phase: 1, left: 30 }), { wins: true, margin: 5 });
  assert.deepEqual(guess([[null, 40, 90]], { phase: 1, left: 30 }), { wins: false, margin: 30 });
  // The second one takes half of phase 2, so it costs half to the third
  assert.deepEqual(guess([[null, 200, 200], [null, 80, 50]], { phase: 1, left: 100 }), { wins: true, margin: 10 });
});

test('a lineup gives the same battle to everyone, whatever names are on the cards', () => {
  for (const c of challenges) {
    const cast = { devs: c.offer.map((_, i) => ({ name: `Player ${i} '"<b>`, avatarUrl: null })), phases: ['Um', 'Dois', 'Três'] };
    for (const lineup of allLineups(c.offer.length).filter((_, i) => i % 7 === 0)) {
      const a = runLineup(c, lineup);
      assert.deepEqual(runLineup(c, lineup), a);
      assert.deepEqual({ ...runLineup(c, lineup, { cast }), battle: null }, { ...a, battle: null });
    }
  }
});

test('no team has a hidden synergy: every one gets the same mixed-team bonus', () => {
  for (const c of challenges) {
    assert.ok(languagesAreDistinct(c.offer), c.repo);
    for (const lineup of allLineups(c.offer.length)) {
      const mine = runLineup(c, lineup).battle.log[0].events.filter(e => e.type === 'synergy' && e.values?.side === 'Challenger');
      assert.deepEqual(mine.map(e => e.key), ['mixedSynergy'], `${c.repo} ${lineup}`);
    }
  }
  assert.equal(languagesAreDistinct([{ language: 'Python' }, { language: 'Jupyter Notebook' }]), false);
});

test('the challenge file says nothing about who the borrowed developers are', () => {
  for (const c of challenges) {
    assert.equal(new Set(c.offer.map(d => d.cardId)).size, c.offer.length);
    for (const d of c.offer) {
      assert.deepEqual(Object.keys(d).sort(), ['atk', 'cardId', 'def', 'hp', 'language', 'rarity']);
      assert.match(d.cardId, /^[0-9a-f-]{36}$/);
    }
  }
});

test('the rival comes from the repository facts and stays inside the Rare range', () => {
  for (const c of challenges) {
    assert.deepEqual(rivalFromFacts(c.facts), c.rival);
    for (const p of c.rival) {
      assert.ok(p.atk >= PHASE_STATS.atk.min && p.atk <= PHASE_STATS.atk.max);
      assert.ok(p.hp >= PHASE_STATS.hp.min && p.hp <= PHASE_STATS.hp.max);
      assert.ok(p.def >= PHASE_STATS.def.min && p.def <= PHASE_STATS.def.max);
    }
  }
  // Two combat languages only: the main one comes back in the last phase
  assert.deepEqual(combatLanguages({ JavaScript: 970, SCSS: 9, Shell: 21 }), [{ name: 'JavaScript', pct: 97 }, { name: 'Shell', pct: 2.1 }]);
  assert.deepEqual(challenges.find(c => c.slug === 'brasilapi')!.rival.map(p => p.language), ['JavaScript', 'Shell', 'JavaScript']);
});

test('every sentence about the result is true', () => {
  const seen = new Set<string>();
  for (const c of challenges) {
    for (const lineup of allLineups(c.offer.length)) {
      const a = runLineup(c, lineup);
      const cause = explain(c, a);
      seen.add(cause.key);
      const at = `${c.repo} ${lineup} ${cause.key}`;
      const last = a.duels[a.duels.length - 1];
      assert.equal(a.won, cause.key === 'win', at);
      if (cause.key === 'win') assert.ok(cause.dev === last.dev && cause.hp === last.devHp.end && cause.hp > 0, at);
      else if (cause.key === 'draw') assert.ok(last.phase === 2 && last.phaseHp.end === 0 && last.devHp.end === 0, at);
      else {
        assert.equal(cause.dev, lineup[2], at);
        const beaten = new Set(a.duels.filter(d => d.phaseHp.end === 0).map(d => d.phase));
        assert.ok(!beaten.has(cause.phase) && [...Array(cause.phase).keys()].every(p => beaten.has(p)), at);
        assert.equal(cause.left, a.duels.filter(d => d.phase === cause.phase).at(-1)?.phaseHp.end ?? 100, at);
        assert.ok(cause.key === 'short' ? cause.need > 100 : cause.need > 95 && cause.need <= 100, `${at}: ${cause.need}`);
      }
    }
  }
  for (const key of ['win', 'short']) assert.ok(seen.has(key), `${key} never happens`);
});

test('a draw does not light the last square, and the share grid says nobody who was picked', () => {
  const draw = { won: false, cleared: 3 };
  assert.deepEqual(attemptSquares(draw), [true, true, false]);
  const duel = { dev: 2, phase: 2, devHp: { start: 50, end: 0 }, phaseHp: { start: 40, end: 0 } };
  assert.deepEqual(explain(challenges[0], { ...draw, lineup: [0, 1, 2], duels: [duel] } as unknown as Attempt), { key: 'draw' });
  assert.equal(shareGrid('Repo · curl', [{ won: false, cleared: 1, duels: [] }, { won: true, cleared: 3, duels: [{ ...duel, devHp: { start: 50, end: 12 } }] }]), 'Repo · curl\n🟩⬛⬛\n🟩🟩🟩  2/3  ❤️12%');
  assert.equal(shareGrid('x', Array.from({ length: MAX_ATTEMPTS }, () => ({ won: false, cleared: 2, duels: [] }))), 'x\n🟩🟩⬛\n🟩🟩⬛\n🟩🟩⬛  X/3');
});

test('saved lineups from the browser are checked before use', () => {
  for (const bad of [null, [0, 1], [0, 0, 1], [0, 1, 8], [0, 1, -1], [0, 1, 1.5], ['0', '1', '2'], [0, 1, 2, 3]]) assert.equal(isValidLineup(bad), false);
  assert.ok(isValidLineup([5, 0, 3], 6));
  assert.equal(isValidLineup([5, 0, 3], 4), false);
});

test('offers never repeat a language and follow the seed', () => {
  const pool = challenges.flatMap(c => c.offer);
  const offer = drawOffer(pool, 6, mulberry32(9));
  assert.deepEqual(offer, drawOffer(pool, 6, mulberry32(9)));
  assert.ok(offer.length === 6 && languagesAreDistinct(offer));
});

test('every challenge has its texts in both languages, in up to 240 characters', () => {
  for (const messages of Object.values(MESSAGES)) {
    const repos = messages.dailyRepo.repos as Record<string, { name: string; story: string }>;
    for (const c of challenges) assert.ok(repos[c.slug].name && repos[c.slug].story.length <= 240, c.slug);
  }
});

test('the browser keeps every attempt of every challenge', async () => {
  const store = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) };
  const { saveAttempt } = await import('../app/lab/daily-repo/progress');
  const saved = () => JSON.parse([...store.values()][0]);
  for (const l of [[0, 1, 2], [1, 2, 3], [2, 1, 0]]) saveAttempt('a', l);
  saveAttempt('b', [5, 4, 3]);
  assert.deepEqual(saved(), { a: [[0, 1, 2], [1, 2, 3], [2, 1, 0]], b: [[5, 4, 3]] });
  saveAttempt('a', [3, 2, 1]); // a fourth one doesn't count
  assert.equal(saved().a.length, MAX_ATTEMPTS);
});

test('without a working storage, the attempts are kept in memory', async () => {
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: () => null, setItem: () => { throw new Error('full'); } };
  const { clearProgress, currentProgress, saveAttempt } = await import('../app/lab/daily-repo/progress');
  clearProgress();
  for (const l of [[0, 1, 2], [1, 2, 3]]) saveAttempt('a', l);
  assert.deepEqual(currentProgress(), { a: [[0, 1, 2], [1, 2, 3]] });
});
