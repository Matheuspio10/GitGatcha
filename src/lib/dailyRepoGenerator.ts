/**
 * Builds Repo of the Day challenges: repository facts → rival phases, then a
 * search for offers that make a fair and readable puzzle around one idea (the
 * twist). Pure and seeded; the data comes from scripts/daily-repo.ts.
 */
import { isCombatLanguage, type CombatLanguage } from './battleConfig';
import {
  ageYears, allLineups, costNow, costsOf, forecast, guess, guessLineup, LOOK_AHEAD, PHASES, runLineup, solve,
  type DailyRepoChallenge, type Guess, type Lineup, type Matchup, type OfferedDev, type RepoFacts, type RivalPhase, type TwistKey,
} from './dailyRepo';
import type { Rng } from './seededRng';

// ─── The rival ────────────────────────────────────────────────────────────────

/** Card stats of a phase. Made up for the game, always inside the range real Rare cards have. */
export const PHASE_STATS = {
  base: { atk: 53, def: 80, hp: 520 },
  /** Issues phase: more open issues, more ATK. */
  atk: { min: 50, max: 63 },
  /** Debt phase: an older repository has more HP. */
  hp: { min: 480, max: 820 },
  /** Release phase: more contributors, more DEF. */
  def: { min: 80, max: 170 },
} as const;

/** 0 at `lo`, 1 at `hi`, by powers of ten in between. */
const logScale = (x: number, lo: number, hi: number) =>
  Math.min(1, Math.max(0, (Math.log10(Math.max(1, x)) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo))));
const between = (r: { min: number; max: number }, share: number) => Math.round(r.min + (r.max - r.min) * share);

/** The repository as a team: its three biggest combat languages, the first one again when it has fewer. */
export function rivalFromFacts(facts: RepoFacts): RivalPhase[] {
  const main = facts.languages[0].name;
  const lang = (i: number): CombatLanguage => facts.languages[i]?.name ?? main;
  const { base } = PHASE_STATS;
  return [
    { key: 'issues', language: lang(0), ...base, atk: between(PHASE_STATS.atk, logScale(facts.openIssues, 50, 20_000)) },
    { key: 'debt', language: lang(1), ...base, hp: between(PHASE_STATS.hp, Math.min(1, ageYears(facts) / 18)) },
    { key: 'release', language: lang(2), ...base, def: between(PHASE_STATS.def, logScale(facts.contributors, 50, 10_000)) },
  ];
}

/** Bytes per language (GitHub API) → the combat languages, biggest first, with their share of all code. */
export function combatLanguages(bytes: Record<string, number>): RepoFacts['languages'] {
  const total = Object.values(bytes).reduce((a, b) => a + b, 0) || 1;
  return Object.entries(bytes)
    .filter((e): e is [CombatLanguage, number] => isCombatLanguage(e[0]))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name, n]) => ({ name, pct: Math.round((1000 * n) / total) / 10 }));
}

// ─── What a player can see in the costs ───────────────────────────────────────

/** The developer with the lowest cost on a phase, among those still free. */
function cheapest(cost: number[][], phase: number, taken: readonly number[] = []): number {
  return cost.map((_, i) => i).filter(i => !taken.includes(i)).sort((a, b) => cost[a][phase] - cost[b][phase] || a - b)[0];
}

/** The obvious plan: phase by phase, the cheapest developer still free. */
export function obviousLineup(cost: number[][]): number[] {
  return PHASES.reduce<number[]>((team, _, phase) => [...team, cheapest(cost, phase, team)], []);
}

/** The other obvious plan: the three with the lowest costs overall, best first. */
export function bestThree(cost: number[][]): number[] {
  const sum = (i: number) => cost[i].reduce((a, b) => a + b, 0);
  return cost.map((_, i) => i).sort((a, b) => sum(a) - sum(b) || a - b).slice(0, 3);
}

/** No developer costs less than (or the same as) another on every phase: each one has a reason to be picked. */
export function nobodyIsBestAtEverything(cost: number[][]): boolean {
  return !cost.some((a, i) => cost.every((b, j) => i === j || a.every((c, phase) => c <= b[phase])));
}

/** Developers with no case for them: hopeless on every phase, or worse than somebody else on all three. */
export function pointless(cost: number[][]): { hopeless: number; dominated: number } {
  return {
    hopeless: cost.filter(c => Math.min(...c) > 120).length,
    dominated: cost.filter((c, i) => cost.some((o, j) => i !== j && o.every((x, phase) => x <= c[phase]) && (j < i || o.some((x, phase) => x < c[phase])))).length,
  };
}

/** Costs of exactly 100%: the player couldn't tell whether that beats the phase. */
const onTheFence = (cost: number[][]) => cost.flat().filter(c => c === 100).length;

/** How many of an offer's developers may be plain worse choices (telling them apart is part of the first read). */
const MAX_DOMINATED = 3;

/** True when the idea told to the player is a fact in this challenge. */
export const TWIST_RULES: Record<TwistKey, (cost: number[][], winners: Lineup[]) => boolean> = {
  /** "Each phase has its specialist": three different developers, and the obvious plan works. */
  match: (cost, winners) => {
    const own = PHASES.map((_, phase) => cheapest(cost, phase));
    return new Set(own).size === 3 && own.every((dev, phase) => cost[dev][phase] <= 75) && winners.some(w => w.every((x, i) => x === own[i]));
  },
  /** "Nobody beats phase 2 alone". */
  wall: cost => cost.every(c => c[1] > 105),
  /** "One star, two phases": the best on phase 1 is also the best on another one, is in every winning team and never opens it. */
  star: (cost, winners) => {
    const own = PHASES.map((_, phase) => cheapest(cost, phase));
    const [star] = own;
    const second = own.lastIndexOf(star);
    return second > 0 && cost[star][0] <= 85 && cost[star][second] <= 85 && winners.every(w => w.includes(star) && w[0] !== star);
  },
  /** "The cheapest on phase 1 is a bait": no winning team opens with them. */
  save: (cost, winners) => {
    const opener = cheapest(cost, 0);
    return cost[opener][0] <= 70 && winners.some(w => w.includes(opener)) && winners.every(w => w[0] !== opener);
  },
  /** "Nobody beats the last phase alone": the second one has to get there with HP left. */
  finale: cost => cost.every(c => c[2] > 105),
};

// ─── Is it good? ──────────────────────────────────────────────────────────────

/** What a day of the week asks for. */
export interface Target {
  twist: TwistKey;
  offerSize: number;
  winners: { min: number; max: number };
  /** False: neither obvious plan wins, so the player has to think about who comes when. */
  obviousWins: boolean;
}

/** The guess a player can make about every team, next to what happens. */
export function guesses(challenge: Matchup & Pick<DailyRepoChallenge, 'cost'>, twist: TwistKey): { lineup: Lineup; won: boolean; guess: Guess }[] {
  return solve(challenge).map(({ lineup, won }) => ({ lineup, won, guess: guessLineup(challenge, lineup, LOOK_AHEAD[twist]) }));
}

/** Share of the teams whose result the page lets you work out. */
export const readability = (list: ReturnType<typeof guesses>): number => list.filter(g => g.guess.wins === g.won).length / list.length;

/** Teams that looked safe (or hopeless) by this many points of HP and did the opposite: they would feel like cheating. */
export const SURPRISE_MARGIN = { 1: 6, 2: 5 } as const;
/** A winning team the numbers rule out is worse: a good player would never try it. */
const HIDDEN_WIN_MARGIN = 3;
export const surprises = (list: ReturnType<typeof guesses>, twist: TwistKey) =>
  list.filter(g => g.guess.wins !== g.won && g.guess.margin > (g.won ? HIDDEN_WIN_MARGIN : SURPRISE_MARGIN[LOOK_AHEAD[twist]]));

const MIN_READABILITY = 0.95;
/** HP (%) the best solution keeps at the end, at least. */
const MIN_SPARE = 8;

export interface Candidate {
  matchup: Matchup;
  cost: number[][];
  winners: Lineup[];
  readability: number;
  /** HP (%) the best solution has to spare. */
  spare: number;
  solution: number[];
}

/** Penalty of an offer, 0 when it passes every rule. Lower is closer: the search walks down it. */
function judge(matchup: Matchup, usual: number[][], target: Target): { penalty: number; candidate: Candidate | null } {
  const byHand = allLineups(matchup.offer.length).filter(l => guess(l.map(i => usual[i]), { phase: 0, left: 100 }).wins);
  const has = (list: readonly Lineup[], l: Lineup) => list.some(x => x.every((v, i) => v === l[i]));
  const { min, max } = target.winners;

  // First by hand (no battles): most offers end here
  let penalty = Math.max(0, min - byHand.length, byHand.length - max) / 4;
  if (!nobodyIsBestAtEverything(usual)) penalty += 2;
  const { hopeless, dominated } = pointless(usual);
  penalty += hopeless + Math.max(0, dominated - (target.offerSize > 4 ? MAX_DOMINATED : 1)) / 2 + onTheFence(usual) / 2;
  if (!TWIST_RULES[target.twist](usual, byHand)) penalty += 3;
  const obviousIn = (m: number[][]) => [obviousLineup(m), bestThree(m)];
  if (target.obviousWins ? !has(byHand, obviousIn(usual)[0]) : obviousIn(usual).some(o => has(byHand, o))) penalty += 2;
  if (penalty > 0) return { penalty: penalty + 1, candidate: null };

  const spareOf = (w: Lineup) => { const { duels } = runLineup(matchup, w); return duels[duels.length - 1].devHp.end; };
  // The opener's fight is the same for every team: the first column can be exact, not an average
  const cost = usual.map((row, dev) => [costNow({ ...matchup, cost: usual }, [], dev)[0] ?? row[0], ...row.slice(1)]);
  const list = guesses({ ...matchup, cost }, target.twist);
  const winners = list.filter(g => g.won).map(g => g.lineup);
  const read = readability(list);
  const fine = winners.length >= min && winners.length <= max
    && TWIST_RULES[target.twist](cost, winners)
    && (target.obviousWins ? has(winners, obviousIn(cost)[0]) : !obviousIn(cost).some(o => has(winners, o)))
    && nobodyIsBestAtEverything(cost) && pointless(cost).hopeless === 0 && onTheFence(cost) === 0
    && !winners.some(w => forecast(matchup, w.slice(0, 2)).phase >= PHASES.length) // the third pick always matters
    && surprises(list, target.twist).length === 0;
  if (!fine || read < MIN_READABILITY || winners.every(w => spareOf(w) < MIN_SPARE)) return { penalty: 0.5 + (1 - read), candidate: null };

  const solution = [...winners].sort((a, b) => spareOf(b) - spareOf(a))[0];
  return { penalty: 0, candidate: { matchup, cost, winners, readability: read, spare: spareOf(solution), solution: [...solution] } };
}

const PYTHON_LIKE = new Set<CombatLanguage>(['Python', 'Jupyter Notebook']);

/** Different languages, and only one of Python and Jupyter Notebook: no team has a hidden synergy. */
export function languagesAreDistinct(offer: readonly Pick<OfferedDev, 'language'>[]): boolean {
  return new Set(offer.map(d => (PYTHON_LIKE.has(d.language) ? 'Python' : d.language))).size === offer.length;
}

/** Powers that depend on a roll big enough to make a cost a lottery. JavaScript's is smaller, and stays. */
const LOTTERY = new Set<CombatLanguage>(['CSS', 'C#', 'Swift']);

export function drawOffer(pool: readonly OfferedDev[], size: number, rng: Rng): OfferedDev[] {
  const offer: OfferedDev[] = [];
  while (offer.length < size) {
    const next = [...offer, pool[Math.floor(rng() * pool.length)]];
    if (languagesAreDistinct(next)) offer.push(next[next.length - 1]);
  }
  return offer;
}

/** Good offers to choose from; the search stops there. */
const ENOUGH = 40;
/** Swaps without improvement before the search starts over from a new offer. */
const PATIENCE = 80;

/**
 * Starts from a random offer and swaps one developer at a time, keeping the
 * swaps that bring it closer to the rules. Same seed, pool and steps: same result.
 */
export function searchOffers(base: Omit<Matchup, 'offer'>, pool: readonly OfferedDev[], target: Target, rng: Rng, steps: number): Candidate[] {
  // A cost only depends on the developer and the phase: measured once, the search by hand is instant
  const steady = pool.filter(d => !LOTTERY.has(d.language));
  const costs = new Map(steady.map(d => [d.cardId, costsOf(base.rival, d)]));
  const found: Candidate[] = [];
  let current = drawOffer(steady, target.offerSize, rng);
  let penalty = Infinity;
  let stuck = 0;
  for (let i = 0; i < steps && found.length < ENOUGH; i++) {
    const slot = Math.floor(rng() * target.offerSize);
    const swapped = current.map((d, j) => (j === slot ? steady[Math.floor(rng() * steady.length)] : d));
    if (!languagesAreDistinct(swapped)) continue;
    const next = judge({ ...base, offer: swapped }, swapped.map(d => costs.get(d.cardId)!), target);
    if (next.candidate) found.push(next.candidate);
    if (next.penalty <= penalty && !next.candidate) {
      if (next.penalty < penalty) stuck = 0;
      current = swapped;
      penalty = next.penalty;
    }
    if (next.candidate || ++stuck > PATIENCE) {
      current = drawOffer(steady, target.offerSize, rng);
      penalty = Infinity;
      stuck = 0;
    }
  }
  return found;
}

/** Every rule at once, for the tests and the report. Empty when the challenge is fine. */
export function problemsOf(c: DailyRepoChallenge, target: Target): string[] {
  const problems: string[] = [];
  const { candidate } = judge({ seed: c.seed, rival: c.rival, offer: c.offer }, c.offer.map(d => costsOf(c.rival, d)), target);
  if (!candidate) problems.push('does not pass the generator rules');
  else if (JSON.stringify(candidate.cost) !== JSON.stringify(c.cost)) problems.push('saved costs are out of date');
  else if (candidate.spare !== c.best) problems.push('the best result is out of date');
  if (!languagesAreDistinct(c.offer)) problems.push('repeated language');
  if (!runLineup(c, c.solution).won) problems.push('the saved solution loses');
  return problems;
}

/** The five days of the prototype, in order. */
export const DAYS: { repo: string; slug: string; seed: number; target: Target }[] = [
  { repo: 'jekyll/jekyll', slug: 'jekyll', seed: 101, target: { twist: 'match', offerSize: 4, winners: { min: 1, max: 6 }, obviousWins: true } },
  { repo: 'curl/curl', slug: 'curl', seed: 202, target: { twist: 'wall', offerSize: 6, winners: { min: 6, max: 24 }, obviousWins: false } },
  { repo: 'moby/moby', slug: 'moby', seed: 303, target: { twist: 'save', offerSize: 6, winners: { min: 4, max: 16 }, obviousWins: false } },
  { repo: 'rust-lang/rust', slug: 'rust', seed: 404, target: { twist: 'finale', offerSize: 6, winners: { min: 2, max: 8 }, obviousWins: false } },
  { repo: 'BrasilAPI/BrasilAPI', slug: 'brasilapi', seed: 505, target: { twist: 'star', offerSize: 6, winners: { min: 3, max: 8 }, obviousWins: false } },
];
