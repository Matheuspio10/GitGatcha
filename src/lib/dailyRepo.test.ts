import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MESSAGES } from '../i18n/messages';
import { isCombatLanguage, type CombatLanguage } from './battleConfig';
import {
  ALL_LINEUPS, attemptSquares, biggestThree, edge, evaluate, explain, isPuzzle, isValidLineup, MAX_ATTEMPTS, OFFER_SIZE, ordersOf,
  runLineup, shareGrid, solidity, teamSynergies, WIN_SHARE,
  type DailyRepoChallenge,
} from './dailyRepo';
import { combatLanguages, hasChoices, OFFER_MIX, PHASE_STATS, rivalFromFacts, sampleOffer, unluckyLosers } from './dailyRepoGenerator';
import { mulberry32 } from './seededRng';

const FILE = fileURLToPath(new URL('./dailyRepoChallenges.json', import.meta.url));
const challenges = JSON.parse(readFileSync(FILE, 'utf8')) as DailyRepoChallenge[];
const verdicts = challenges.map(evaluate);

test('every saved challenge is a puzzle: 3 to 25% of the 336 lineups win and the biggest cards lose in any order', () => {
  assert.equal(challenges.length, 5);
  assert.equal(ALL_LINEUPS.length, 336);
  challenges.forEach((c, i) => {
    const v = verdicts[i];
    assert.ok(isPuzzle(v), c.repo);
    assert.ok(v.winShare >= WIN_SHARE.min && v.winShare <= WIN_SHARE.max, `${c.repo}: ${v.winShare}`);
    for (const l of ordersOf(biggestThree(c))) assert.equal(runLineup(c, l).won, false, `${c.repo} ${l}`);
  });
});

test('after the first day, the three highest attacks, defenses or HPs lose too', () => {
  for (const c of challenges.slice(1)) for (const by of ['atk', 'def', 'hp'] as const) {
    for (const l of ordersOf(biggestThree(c, by))) assert.equal(runLineup(c, l).won, false, `${c.repo} ${by} ${l}`);
  }
});

test('no sound plan is sunk by the official dice', () => {
  for (const c of challenges) assert.ok(unluckyLosers(c, 10) <= 2, c.repo);
});

test('the week starts easy: no later challenge has more winning lineups, and the arrows alone stop being enough', () => {
  for (let i = 1; i < verdicts.length; i++) assert.ok(verdicts[i].winShare <= verdicts[i - 1].winShare, challenges[i].repo);
  assert.deepEqual(verdicts.map(v => v.arrowsWin), [true, true, false, false, false]);
});

test('the plan decides, not the dice: the saved solution wins with almost any seed and the biggest cards with almost none', () => {
  for (const c of challenges) {
    assert.ok(isValidLineup(c.solution) && runLineup(c, c.solution).won, c.repo);
    assert.ok(solidity(c, c.solution) >= 0.9, `${c.repo} solution`);
    assert.ok(solidity(c, biggestThree(c)) <= 0.35, `${c.repo} biggest`);
  }
});

test('a lineup gives the same battle to everyone, whatever names are on the cards', () => {
  const cast = { devs: Array.from({ length: OFFER_SIZE }, (_, i) => ({ name: `Player ${i} '"<b>`, avatarUrl: null })), phases: ['Um', 'Dois', 'Três'] };
  for (const c of challenges) {
    for (const lineup of ALL_LINEUPS.filter((_, i) => i % 17 === 0)) {
      const a = runLineup(c, lineup);
      assert.deepEqual(runLineup(c, lineup), a);
      const { battle: _battle, ...named } = runLineup(c, lineup, { cast });
      const { battle: _plain, ...plain } = a;
      assert.deepEqual(named, plain);
    }
  }
});

test('the challenge file says nothing about who the borrowed developers are', () => {
  for (const c of challenges) {
    assert.equal(c.offer.length, OFFER_SIZE);
    assert.equal(new Set(c.offer.map(d => d.cardId)).size, OFFER_SIZE);
    assert.deepEqual(c.offer.map(d => d.rarity).sort(), [...OFFER_MIX].sort());
    for (const d of c.offer) {
      assert.deepEqual(Object.keys(d).sort(), ['atk', 'cardId', 'def', 'hp', 'language', 'rarity']);
      assert.match(d.cardId, /^[0-9a-f-]{36}$/);
      assert.ok(isCombatLanguage(d.language));
    }
    assert.ok(hasChoices(c.rival, c.offer), c.repo);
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
  assert.deepEqual(challenges[0].rival.map(p => p.language), ['JavaScript', 'Shell', 'JavaScript']);
});

test('duels follow the battle log and carry the remaining HP over', () => {
  for (const c of challenges) {
    for (const lineup of ALL_LINEUPS.filter((_, i) => i % 11 === 0)) {
      const a = runLineup(c, lineup);
      assert.equal(a.duels[0].dev, lineup[0]);
      assert.equal(a.duels[0].phase, 0);
      for (let i = 1; i < a.duels.length; i++) {
        const [before, now] = [a.duels[i - 1], a.duels[i]];
        assert.equal(now.devHp.start, now.dev === before.dev ? before.devHp.end : c.offer[now.dev].hp);
        assert.equal(now.phaseHp.start, now.phase === before.phase ? before.phaseHp.end : c.rival[now.phase].hp);
      }
      const last = a.duels[a.duels.length - 1];
      if (a.won) assert.equal(a.cleared, 3);
      else assert.equal(last.devHp.end, 0);
    }
  }
});

test('every sentence about the result is true, and never blames the developer who carried the team', () => {
  const seen = new Set<string>();
  for (const c of challenges) {
    for (const lineup of ALL_LINEUPS) {
      const a = runLineup(c, lineup);
      const cause = explain(c, a);
      seen.add(cause.key);
      const at = `${c.repo} ${lineup} ${cause.key}`;
      const last = a.duels[a.duels.length - 1];
      const downsOf = (dev: number) => a.duels.filter(d => d.dev === dev && d.phaseHp.end <= 0);
      assert.equal(a.won, cause.key === 'winEdge' || cause.key === 'winForce', at);
      if (cause.key === 'winEdge' || cause.key === 'winForce') {
        const downs = downsOf(cause.dev);
        assert.equal(downs.length, cause.phases, at);
        assert.ok(cause.phases >= 1, at);
        if (cause.key === 'winEdge') assert.ok(downs.some(d => d.phase === cause.against && d.devEdge === 1.5), at);
        else {
          assert.ok(downs.every(d => d.devEdge <= 1), at);
          assert.equal(cause.damage, a.duels.filter(d => d.dev === cause.dev).reduce((n, d) => n + d.phaseHp.start - d.phaseHp.end, 0), at);
        }
        continue;
      }
      assert.equal(cause.phase, last.phase, at);
      if (cause.key === 'draw' || cause.key === 'lossTogether') {
        assert.ok(last.devHp.end <= 0 && last.phaseHp.end <= 0, at);
        // Only the last phase can end in a draw; before it, there is still a phase nobody faced
        if (cause.key === 'draw') assert.equal(cause.phase, 2, at);
        else assert.ok(cause.phase < 2 && cause.next === cause.phase + 1 && a.duels.every(d => d.phase < cause.next), at);
        continue;
      }
      assert.ok(last.phaseHp.end > 0 && cause.hpPct >= 1 && cause.hpPct <= 100, at);
      const faced = a.duels.filter(d => d.phase === cause.phase);
      const benchHasEdge = c.offer.some(d => edge(d, c.rival[cause.phase]) > 1);
      if (cause.key === 'lossNoEdge' || cause.key === 'lossNoCounter') {
        assert.ok(faced.every(d => d.devEdge === 1 && d.phaseEdge === 1), at);
        assert.equal(benchHasEdge, cause.key === 'lossNoEdge', at);
        continue;
      }
      const duel = faced.find(d => d.dev === cause.dev)!;
      if (cause.key === 'lossWeak') {
        assert.ok(duel.devEdge < 1 || duel.phaseEdge > 1, at);
        assert.equal(downsOf(cause.dev).length, 0, at);
      } else if (cause.key === 'lossCarried') {
        assert.ok(downsOf(cause.dev).some(d => d.phase === cause.beaten), at);
        assert.equal(cause.arrivedPct, Math.max(1, Math.round((100 * duel.devHp.start) / duel.devHp.max)), at);
      } else {
        assert.equal(duel.devEdge, 1.5, at);
        if (cause.key === 'lossFresh') assert.ok(duel.devHp.start === duel.devHp.max && duel.devHp.end <= 0 && cause.damage === duel.phaseHp.start - duel.phaseHp.end, at);
        else assert.ok(duel.devHp.start < duel.devHp.max && cause.arrivedPct < 100, at);
      }
    }
  }
  for (const key of ['winEdge', 'winForce', 'lossTogether', 'lossSpent', 'lossFresh', 'lossWeak', 'lossCarried', 'lossNoEdge', 'lossNoCounter']) assert.ok(seen.has(key), `${key} never happens`);
});

test('a draw is explained as a draw and does not light the last square', () => {
  const duel = { dev: 2, phase: 2, turns: 4, devHp: { start: 50, end: 0, max: 300 }, phaseHp: { start: 40, end: 0, max: 500 }, devEdge: 1, phaseEdge: 1 };
  const a = { lineup: [0, 1, 2], won: false, cleared: 3, duels: [duel], battle: runLineup(challenges[0], [0, 1, 2]).battle };
  assert.deepEqual(explain(challenges[0], a), { key: 'draw', dev: 2, phase: 2 });
  assert.deepEqual(attemptSquares(a), [true, true, false]);
});

test('the share grid says how it went and nobody who was picked', () => {
  assert.equal(shareGrid('Repo · curl', [{ won: false, cleared: 1 }, { won: true, cleared: 3 }]), 'Repo · curl\n🟩⬛⬛\n🟩🟩🟩  2/3');
  const lost = Array.from({ length: MAX_ATTEMPTS }, () => ({ won: false, cleared: 2 }));
  assert.equal(shareGrid('x', lost), 'x\n🟩🟩⬛\n🟩🟩⬛\n🟩🟩⬛  X/3');
});

test('the team bonuses on the screen are the ones the engine applies', () => {
  const [c] = challenges;
  for (const langs of [
    ['Python', 'Jupyter Notebook', 'C'], ['Python', 'Python', 'Jupyter Notebook'], ['Rust', 'Rust', 'Go'], ['JavaScript', 'JavaScript', 'JavaScript'],
    ['Go', 'Go', 'CSS'], ['HTML', 'HTML', 'C'], ['C', 'C++', 'Java'],
  ] as CombatLanguage[][]) {
    const test: DailyRepoChallenge = { ...c, offer: c.offer.map((d, i) => (i < 3 ? { ...d, language: langs[i] } : d)) };
    const said = runLineup(test, [0, 1, 2]).battle.log[0].events.filter(e => e.type === 'synergy' && e.values?.side === 'Challenger');
    const shown = teamSynergies(langs);
    assert.deepEqual(
      shown.map(s => (s.key === 'mixed' ? `mixed ${s.pct}` : `${s.key} ${s.count}`)),
      said.map(e => (e.key === 'mixedSynergy' ? `mixed ${e.values!.pct}` : `${e.values!.type} ${e.values!.count}`)), langs.join());
  }
});

test('saved lineups from the browser are checked before use', () => {
  for (const bad of [null, [0, 1], [0, 0, 1], [0, 1, 8], [0, 1, -1], [0, 1, 1.5], ['0', '1', '2'], [0, 1, 2, 3]]) assert.equal(isValidLineup(bad), false);
  assert.ok(isValidLineup([7, 0, 3]));
});

test('offers keep the rarity mix, never repeat a developer and follow the seed', () => {
  const pool = Object.fromEntries(['Common', 'Uncommon', 'Rare'].map((rarity, r) => [rarity, Array.from({ length: 6 }, (_, i) => ({
    cardId: `${r}-${i}`, language: 'Python' as const, rarity: rarity as 'Common', atk: 50, def: 50, hp: 500,
  }))]));
  const offer = sampleOffer(pool, mulberry32(9));
  assert.deepEqual(offer, sampleOffer(pool, mulberry32(9)));
  assert.equal(new Set(offer.map(d => d.cardId)).size, OFFER_SIZE);
  assert.deepEqual(offer.map(d => d.rarity).sort(), [...OFFER_MIX].sort());
});

test('every challenge has its texts in both languages, in up to 240 characters', () => {
  for (const messages of Object.values(MESSAGES)) {
    const repos = messages.dailyRepo.repos as Record<string, { name: string; story: string }>;
    for (const c of challenges) assert.ok(repos[c.slug].name && repos[c.slug].story.length <= 240, c.slug);
  }
});
