import { createRequire } from 'node:module';
import { z } from 'zod';
import { interval } from './model.mjs';
const load = createRequire(import.meta.url);
const { syntheticDeveloper, mulberry32, statInputsOf, toBattleCard } = load('../../src/lib/balanceSim.ts');
const { resolve3v3Battle, getCardType } = load('../../src/lib/battleResolver.ts');
const {
  computeRarity,
  rarityForSlot,
  packAtLeastOdds,
  RARITY_ORDER: ranks,
} = load('../../src/lib/rarity.ts');
const { computeCardStats, STAT_FORMULA } = load('../../src/lib/cardStats.ts');
const { ALL_PACKS, EVENT_PACKS } = load('../../src/lib/packDefinitions.ts');
const { applyPity, PITY_THRESHOLD } = load('../../src/lib/pity.ts');
const { clampTrainingLevel } = load('../../src/lib/training.ts');
export const packs = [...ALL_PACKS, ...EVENT_PACKS].map(
  ({ id, name, cost, cardCount, allCommon, guaranteedMinRarity }) => ({
    id,
    name,
    cost,
    cardCount,
    allCommon,
    guaranteedMinRarity,
  }),
);
const num = z.number().int().min(0).max(100000000);
const runs = { n: num.min(1).max(100000), seed: num };
const language = z.enum(['Neutral', 'Python', 'Rust', 'JavaScript', 'Go', 'Mixed']);
const formula = z.enum(['impact', 'fame']).default(STAT_FORMULA);
export function simulate(input) {
  if (input.mode === 'card') {
    const { formula: f, ...stats } = z
      .strictObject({
        followers: num,
        totalStars: num,
        totalForks: num,
        publicGists: num,
        publicRepos: num,
        accountAgeYears: z.number().min(0).max(100),
        formula,
      })
      .parse(input.params);
    const { rarity, baseRarity } = computeRarity(stats.followers, stats.totalStars);
    return { Base: baseRarity, Final: rarity, ...computeCardStats(stats, rarity, f) };
  }
  if (input.mode === 'packs') {
    const { seed, n, id, pity } = z
      .strictObject({ ...runs, id: z.string(), pity: num.max(PITY_THRESHOLD - 1) })
      .parse(input.params);
    const p = packs.find((x) => x.id === id);
    if (!p) throw Error('Pack inválido');
    const rng = mulberry32(seed),
      counts = ranks.map(() => 0),
      odds = packAtLeastOdds(p),
      waits = [];
    let since = pity,
      hits = 0,
      wait = 0;
    for (let i = 0; i < n; i++) {
      let slots = Array.from({ length: p.cardCount }, (_, j) =>
        p.allCommon ? 'Common' : rarityForSlot(j, rng()),
      );
      const min = ranks.indexOf(p.guaranteedMinRarity),
        indices = slots.map((x) => ranks.indexOf(x));
      if (Math.max(...indices) < min) slots[indices.indexOf(Math.min(...indices))] = ranks[min];
      if (!p.allCommon) {
        const result = applyPity(slots, since);
        slots = result.rarities;
        hits += Number(result.triggered);
        wait++;
        if (slots.includes('Legendary')) {
          since = 0;
          waits.push(wait);
          wait = 0;
        } else since++;
      }
      slots.forEach((x) => counts[ranks.indexOf(x)]++);
    }
    waits.sort((a, b) => a - b);
    return {
      ...Object.fromEntries(
        ranks.map((r, i) => [
          r + ' · cartas / P(≥1 desta ou superior, sem pity)',
          counts[i] + ' / ' + (100 * odds[r]).toFixed(3) + '%',
        ]),
      ),
      'Packs com lendária': waits.length,
      'Garantias acionadas': hits,
      'Espera P50 / P95 (ciclos completos)': waits.length
        ? [0.5, 0.95].map((q) => waits[Math.ceil(q * waits.length) - 1]).join(' / ')
        : '—',
      'Custo total em BITS': p.cost * n,
      'BITS por pack com lendária': waits.length ? ((p.cost * n) / waits.length).toFixed(1) : '—',
    };
  }
  if (input.mode !== 'battle') throw Error('Modo inválido');
  const {
    seed,
    n,
    a,
    b,
    la,
    lb,
    ta,
    tb,
    formula: f,
    boost,
  } = z
    .strictObject({
      ...runs,
      a: z.enum(ranks),
      b: z.enum(ranks),
      la: language,
      lb: language,
      ta: num.max(20),
      tb: num.max(20),
      formula,
      boost: z.number().min(-50).max(50),
    })
    .parse(input.params);
  const rng = mulberry32(seed),
    now = Date.UTC(2026, 11, 23),
    freq = {};
  let serial = 0;
  function pool(rank) {
    const cards = [];
    while (cards.length < 180 && serial < 20000) {
      const dev = syntheticDeveloper(rng, rank, ++serial, now),
        s = statInputsOf(dev, now);
      if (computeRarity(s.followers, s.totalStars).rarity === rank)
        cards.push({ githubUsername: 'sim' + serial, rarity: rank, ...computeCardStats(s, rank, f) });
    }
    if (cards.length < 3) throw Error('Amostra insuficiente');
    return cards;
  }
  const A = pool(a),
    B = pool(b);
  function team(cards, l, t) {
    const drawn = new Set();
    while (drawn.size < 3) drawn.add(cards[Math.floor(rng() * cards.length)]);
    return [...drawn].map((c, i) =>
      toBattleCard({ ...c, primaryLanguage: l === 'Mixed' ? ['Python', 'Rust', 'Go'][i] : l }, t),
    );
  }
  let wins = 0,
    control = 0,
    variant = 0,
    turns = 0;
  const fight = (x, y, s) => resolve3v3Battle(x, y, { rng: mulberry32(s) });
  const won = (r) => Number(r.winner === 'CHALLENGER');
  for (let i = 0; i < n; i++) {
    const x = team(A, la, ta),
      y = team(B, lb, tb),
      s = Math.floor(rng() * 2 ** 32);
    const result = fight(x, y, s);
    wins += won(result);
    turns += result.log.length;
    for (const turn of result.log)
      for (const event of turn.events)
        if (event.type === 'passive' || event.type === 'synergy')
          freq[event.key] = (freq[event.key] || 0) + 1;
    const neutral = y.map((c) => ({
      ...c,
      primaryLanguage: 'Neutral',
      type: getCardType({ primaryLanguage: 'Neutral' }),
    }));
    control += won(fight(x, neutral, s));
    if (boost)
      variant += won(
        fight(
          x.map((c) => ({ ...c, atk: Math.round(c.atk * (1 + boost / 100)) })),
          y,
          s,
        ),
      );
  }
  return {
    'Vitórias A': wins,
    'Vitórias B': n - wins,
    'A · IC Wilson 95%': interval(wins, n),
    'B · IC Wilson 95%': interval(n - wins, n),
    'Treino efetivo A / B': clampTrainingLevel(ta, a) + ' / ' + clampTrainingLevel(tb, b),
    'Registros de turno por luta': (turns / n).toFixed(2),
    'A contra B neutra': interval(control, n),
    'Efeito da composição B sobre vitórias de B (p.p.)': (((control - wins) * 100) / n).toFixed(2),
    'A com ajuste de ATK': interval(boost ? variant : wins, n),
    ...freq,
  };
}
if (process.send)
  process.once('message', (input) => {
    try {
      process.send({ result: simulate(input) });
    } catch {
      process.send({ error: 'Parâmetros fora do intervalo' });
    }
  });
