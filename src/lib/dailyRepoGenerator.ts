/**
 * Builds Repo of the Day challenges: repository facts → rival phases, then
 * offers of 8 cards drawn until one makes a puzzle. Pure and seeded; the data
 * (GitHub, card table) comes from scripts/daily-repo.ts.
 */
import { isCombatLanguage, type CombatLanguage } from './battleConfig';
import {
  ageYears, ALL_LINEUPS, arrowsLineup, biggestThree, edge, evaluate, isPuzzle, OFFER_SIZE, ordersOf, runLineup, solidity,
  type DailyRepoChallenge, type Lineup, type OfferedDev, type RepoFacts, type RivalPhase, type Verdict,
} from './dailyRepo';
import type { Rarity } from './rarity';
import type { Rng } from './seededRng';

/** Rarities of the 8 borrowed developers. */
export const OFFER_MIX: readonly Rarity[] = ['Common', 'Common', 'Common', 'Uncommon', 'Uncommon', 'Uncommon', 'Rare', 'Rare'];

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

/** Eight different developers with the rarities of OFFER_MIX, shuffled. */
export function sampleOffer(pool: Record<string, OfferedDev[]>, rng: Rng): OfferedDev[] {
  const picked: OfferedDev[] = [];
  for (const rarity of OFFER_MIX) {
    const free = pool[rarity].filter(d => !picked.some(p => p.cardId === d.cardId));
    if (free.length === 0) throw new Error(`Not enough ${rarity} cards for an offer`);
    picked.push(free[Math.floor(rng() * free.length)]);
  }
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  return picked;
}

/** What a slot of the week asks for, on top of the filter. */
export interface Target {
  share: { min: number; max: number };
  /** Following the arrows alone wins (first days) or loses (later ones). Undefined = either. */
  arrowsWin?: boolean;
  /** Picking the three highest attacks, defenses or HPs loses in any order too, not just the biggest totals. */
  singleStatLoses?: boolean;
}

export interface Candidate {
  challenge: DailyRepoChallenge;
  verdict: Verdict;
  /** Mean solidity of the winning lineups: near 1, the plan decides; near 0.5, a coin does. */
  winnersSolidity: number;
  /** How often the three biggest cards would win with other seeds. */
  biggestSolidity: number;
}

/** Fewer languages than this and the offer repeats itself. */
const MIN_LANGUAGES = 5;
/** Developers with an advantage on some phase, phases somebody has an advantage on, and developers at a disadvantage. */
const MIN_CHOICES = { favoured: 3, phasesCovered: 2, weak: 1 } as const;
const MIN_WINNERS_SOLIDITY = 0.7;
const MAX_BIGGEST_SOLIDITY = 0.3;

/** False when the languages hardly matter for this rival: the player would only be comparing numbers. */
export function hasChoices(rival: RivalPhase[], offer: OfferedDev[]): boolean {
  return offer.filter(d => rival.some(p => edge(d, p) > 1)).length >= MIN_CHOICES.favoured
    && rival.filter(p => offer.some(d => edge(d, p) > 1)).length >= MIN_CHOICES.phasesCovered
    && offer.filter(d => rival.some(p => edge(d, p) < 1)).length >= MIN_CHOICES.weak;
}

type Base = Omit<DailyRepoChallenge, 'offer' | 'solution'>;

const makeChallenge = (base: Base, offer: OfferedDev[]): DailyRepoChallenge => ({ ...base, offer, solution: [] });

/** The rules that are cheap to check: enough variety, and no shortcut (biggest cards, one stat, arrows) that solves it. */
function noShortcut(challenge: DailyRepoChallenge, target: Target): boolean {
  const { rival, offer } = challenge;
  if (offer.length !== OFFER_SIZE || new Set(offer.map(d => d.language)).size < MIN_LANGUAGES || !hasChoices(rival, offer)) return false;
  const wins = (l: Lineup) => runLineup(challenge, l).won;
  if (target.arrowsWin !== undefined && wins(arrowsLineup(challenge)) !== target.arrowsWin) return false;
  if (ordersOf(biggestThree(challenge)).some(wins)) return false;
  return !target.singleStatLoses || !(['atk', 'def', 'hp'] as const).some(by => ordersOf(biggestThree(challenge, by)).some(wins));
}

/** How far the share of winning lineups is from the target; 0 is inside it. */
function shareGap(winShare: number, { share }: Target): number {
  return Math.max(0, share.min - winShare, winShare - share.max);
}

/** The full check of one offer; null when it isn't a good enough puzzle for the target. */
export function tryOffer(base: Base, offer: OfferedDev[], target: Target): Candidate | null {
  const challenge = makeChallenge(base, offer);
  if (!noShortcut(challenge, target)) return null;
  const verdict = evaluate(challenge);
  if (!isPuzzle(verdict) || shareGap(verdict.winShare, target) > 0) return null;
  const biggestSolidity = solidity(challenge, biggestThree(challenge));
  if (biggestSolidity > MAX_BIGGEST_SOLIDITY) return null;
  const winnersSolidity = verdict.winners.reduce((sum, w) => sum + solidity(challenge, w, 10), 0) / verdict.winners.length;
  if (winnersSolidity < MIN_WINNERS_SOLIDITY) return null;
  return { challenge, verdict, winnersSolidity, biggestSolidity };
}

/** Failed swaps in a row before the search leaves an offer and draws a new one. */
const PATIENCE = 60;

/**
 * Looks for good offers. Almost no random offer passes every rule, so it starts
 * from one without shortcuts and swaps one developer at a time for another of
 * the same rarity, keeping the swaps that bring the share of winning lineups
 * closer to the target. Same seed, pool and steps: same offers.
 */
export function searchOffers(base: Base, pool: Record<string, OfferedDev[]>, target: Target, rng: Rng, steps: number): Candidate[] {
  const found: Candidate[] = [];
  let current: OfferedDev[] | null = null;
  let gap = Infinity;
  let stuck = 0;
  for (let i = 0; i < steps; i++) {
    let offer: OfferedDev[];
    if (current) {
      const slot = Math.floor(rng() * OFFER_SIZE);
      const same = pool[current[slot].rarity];
      const other = same[Math.floor(rng() * same.length)];
      if (current.some(d => d.cardId === other.cardId)) continue;
      offer = current.map((d, j) => (j === slot ? other : d));
    } else {
      offer = sampleOffer(pool, rng);
    }
    const challenge = makeChallenge(base, offer);
    if (noShortcut(challenge, target)) {
      const now = shareGap(evaluate(challenge).winShare, target);
      if (now === 0) {
        const candidate = tryOffer(base, offer, target);
        if (candidate) found.push(candidate);
        if (candidate) { current = null; gap = Infinity; stuck = 0; continue; }
      }
      if (now < gap) { current = offer; gap = now; stuck = 0; continue; }
    }
    if (current && ++stuck > PATIENCE) { current = null; gap = Infinity; stuck = 0; }
  }
  return found;
}

/** Losing lineups that would win with most other seeds: a sound plan the official dice happened to sink. */
export function unluckyLosers(challenge: DailyRepoChallenge, runs = 20): number {
  return ALL_LINEUPS.filter(l => !runLineup(challenge, l).won && solidity(challenge, l, runs) >= 0.7).length;
}

/** The same offer with the battle seed that sinks the fewest sound plans, among a few that still meet the target. */
export function fairestSeed(candidate: Candidate, target: Target, tries = 8): DailyRepoChallenge {
  const { challenge } = candidate;
  let best = challenge;
  let fewest = unluckyLosers(challenge);
  for (let k = 1; k <= tries && fewest > 0; k++) {
    const other = tryOffer({ ...challenge, seed: challenge.seed + k * 1000 }, challenge.offer, target);
    if (!other) continue;
    const unlucky = unluckyLosers(other.challenge);
    if (unlucky < fewest) { best = other.challenge; fewest = unlucky; }
  }
  return best;
}
