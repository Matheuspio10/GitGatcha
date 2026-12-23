/**
 * Repo of the Day (prototype, GG-PVE-001): one real repository is the rival, in
 * three phases. The player picks 3 borrowed developers, in order.
 *
 * What makes it a plan and not a guess is the COST: how much of their HP a
 * developer spends to beat a phase. It is measured with the game's own battle
 * engine (battleResolver.ts, unchanged) and is the only number the player needs:
 *
 *  - a cost of 40% means they beat the phase and walk into the next one with 60%;
 *  - above 100% they fall before the end; at 200% they take about half of the phase down.
 *
 * Pure and client-safe. The seed is fixed, so a lineup always gives the same
 * result to everyone. Challenges come from scripts/daily-repo.ts.
 */
import { getCardType, getTypeMultiplier, resolve3v3Battle, type BattleCard, type BattleResult } from './battleResolver';
import type { CombatLanguage } from './battleConfig';
import type { Rarity } from './rarity';
import { mulberry32 } from './seededRng';

export const TEAM_SIZE = 3;
export const MAX_ATTEMPTS = 3;

export const PHASES = ['issues', 'debt', 'release'] as const;
export type PhaseKey = (typeof PHASES)[number];

/**
 * The one idea of each challenge, told to the player before they start. Each is
 * a fact about the costs, checked by the generator and by the tests (dailyRepoGenerator.ts).
 */
export const TWISTS = ['match', 'wall', 'save', 'finale', 'star'] as const;
export type TwistKey = (typeof TWISTS)[number];

/**
 * How many picks the page plays ahead. Two at first, so the player learns how a
 * plan goes; then only the opener, and who comes next is their call.
 */
export const LOOK_AHEAD: Record<TwistKey, 1 | 2> = { match: 2, wall: 2, save: 1, star: 1, finale: 1 };

/**
 * A borrowed developer: a snapshot of the card's numbers, so a card refresh never
 * changes a challenge. The file is public, so it only has the card's internal id,
 * which says nothing about the person: name and photo are read from the card when
 * the page opens (dailyRepoDevs.ts), and a card of who left the game has none.
 */
export interface OfferedDev {
  cardId: string;
  language: CombatLanguage;
  rarity: Rarity;
  atk: number;
  def: number;
  hp: number;
}

export interface RivalPhase {
  key: PhaseKey;
  language: CombatLanguage;
  atk: number;
  def: number;
  hp: number;
}

/** Public numbers of the repository on the day the challenge was generated. */
export interface RepoFacts {
  createdAt: string; // yyyy-mm-dd
  openIssues: number; // GitHub counts open pull requests here too
  contributors: number; // rows of GitHub's list: grouped by author email, anonymous ones and bots included
  languages: { name: CombatLanguage; pct: number }[];
  checkedAt: string; // yyyy-mm-dd
}

/** Years on GitHub when the facts were read. */
export function ageYears(facts: RepoFacts): number {
  return (Date.parse(facts.checkedAt) - Date.parse(facts.createdAt)) / (365.25 * 24 * 3600 * 1000);
}

/** What a battle needs: the rest of a challenge is presentation. */
export interface Matchup {
  seed: number;
  rival: RivalPhase[];
  /**
   * All with different languages (and never Python with Jupyter Notebook), so every
   * team has the same single bonus (mixed team) and no hidden synergy.
   */
  offer: OfferedDev[];
}

export interface DailyRepoChallenge extends Matchup {
  /** Also the key of the saved progress: it changes when the challenge is generated again. */
  id: string;
  repo: string; // owner/name
  /** Message key of the texts (`dailyRepo.repos.<slug>`). */
  slug: string;
  twist: TwistKey;
  facts: RepoFacts;
  /** cost[dev][phase], in % of the developer's HP, against the whole phase: the real battle on the first, an average on the others. */
  cost: number[][];
  /** How many lineups win, out of allLineups(offer.length). */
  winners: number;
  /** The winning lineup with the most HP to spare, offered to who ran out of attempts. */
  solution: number[];
  /** HP (%) its last developer has left: the best result there is. */
  best: number;
}

/** Indexes into `offer`, in the order they enter the field. */
export type Lineup = readonly number[];

export function isValidLineup(lineup: unknown, offerSize = 8): lineup is number[] {
  return Array.isArray(lineup) && lineup.length === TEAM_SIZE && new Set(lineup).size === TEAM_SIZE
    && lineup.every(i => Number.isInteger(i) && i >= 0 && i < offerSize);
}

/** Every ordered team of 3: 24 with 4 developers, 120 with 6. */
export function allLineups(offerSize: number): Lineup[] {
  const out: number[][] = [];
  for (let a = 0; a < offerSize; a++) for (let b = 0; b < offerSize; b++) for (let c = 0; c < offerSize; c++) {
    if (a !== b && a !== c && b !== c) out.push([a, b, c]);
  }
  return out;
}

export const phaseCardId = (index: number) => `phase-${index}`;
export const devCardId = (index: number) => `dev-${index}`;

function battleCard(id: string, name: string, language: CombatLanguage, rarity: Rarity, s: { atk: number; def: number; hp: number }, avatarUrl: string | null): BattleCard {
  return {
    id, name, rarity, avatarUrl, atk: s.atk, def: s.def, hp: s.hp, maxHp: s.hp,
    stamina: 100, primaryLanguage: language, type: getCardType({ primaryLanguage: language, rarity }),
    loyaltyTier: 'none', trainingLevel: 0,
  };
}

/** Texts and faces for the battle log. They never change a result. */
export interface CastNames {
  devs?: { name: string; avatarUrl: string | null }[];
  phases?: string[];
}

function lineupCards({ offer }: Matchup, lineup: Lineup, cast: CastNames = {}): BattleCard[] {
  return lineup.map(i => {
    const d = offer[i];
    return battleCard(devCardId(i), cast.devs?.[i]?.name ?? devCardId(i), d.language, d.rarity, d, cast.devs?.[i]?.avatarUrl ?? null);
  });
}

function rivalCards({ rival }: Matchup, cast: CastNames = {}): BattleCard[] {
  return rival.map((p, i) => battleCard(phaseCardId(i), cast.phases?.[i] ?? p.key, p.language, 'Rare', p, null));
}

/** Damage multiplier of a developer against a phase: 1.5, 1 or 0.75. */
export function edge(dev: { language: CombatLanguage }, phase: { language: CombatLanguage }): number {
  return getTypeMultiplier(dev.language, phase.language);
}

// ─── Battles ──────────────────────────────────────────────────────────────────

/** Two cards facing each other until one leaves (or both do). HP in % of each one's total. */
export interface Duel {
  dev: number; // index into the offer
  phase: number; // index into the rival
  devHp: { start: number; end: number };
  phaseHp: { start: number; end: number };
}

const pctOf = (hp: number, max: number) => (hp <= 0 ? 0 : Math.max(1, Math.round((100 * hp) / max)));

function duelsOf(battle: BattleResult, { rival, offer }: Matchup): Duel[] {
  const duels: Duel[] = [];
  for (const turn of battle.log) {
    if (!turn.cCardId || !turn.dCardId) continue;
    const dev = Number(turn.cCardId.slice('dev-'.length));
    const phase = Number(turn.dCardId.slice('phase-'.length));
    let duel = duels[duels.length - 1];
    if (!duel || duel.dev !== dev || duel.phase !== phase) {
      duel = {
        dev, phase,
        devHp: { start: pctOf(turn.cHpStart, offer[dev].hp), end: 0 },
        phaseHp: { start: pctOf(turn.dHpStart, rival[phase].hp), end: 0 },
      };
      duels.push(duel);
    }
    duel.devHp.end = pctOf(turn.cHpEnd, offer[dev].hp);
    duel.phaseHp.end = pctOf(turn.dHpEnd, rival[phase].hp);
  }
  return duels;
}

export interface Attempt {
  lineup: number[];
  won: boolean;
  /** Phases knocked out, 0 to 3. Three without a win is the draw the repository keeps. */
  cleared: number;
  duels: Duel[];
  battle: BattleResult;
}

export function runLineup(challenge: Matchup, lineup: Lineup, options: { seed?: number; cast?: CastNames } = {}): Attempt {
  const battle = resolve3v3Battle(lineupCards(challenge, lineup, options.cast), rivalCards(challenge, options.cast), {
    rng: mulberry32(options.seed ?? challenge.seed),
  });
  const duels = duelsOf(battle, challenge);
  const cleared = new Set(duels.filter(d => d.phaseHp.end <= 0).map(d => d.phase)).size;
  return { lineup: [...lineup], won: battle.winner === 'CHALLENGER', cleared, duels, battle };
}

// ─── Planning ─────────────────────────────────────────────────────────────────

/** Anything above is shown as this: hopeless either way. */
export const MAX_COST = 300;
const COST_RUNS = 12;

/** Two teammates who never fight: they only make the team a mixed one, like every team of a challenge. */
function bench(dev: OfferedDev): OfferedDev[] {
  const languages: CombatLanguage[] = ['C', 'C++', 'Go'];
  return languages.filter(l => l !== dev.language).slice(0, TEAM_SIZE - 1).map(language => ({ ...dev, cardId: '', language }));
}

/** Share of their HP (%) a rested developer spends to beat each whole phase: the average of a few battles. */
export function costsOf(rival: RivalPhase[], dev: OfferedDev): number[] {
  return rival.map((_, phase) => {
    // The phase goes first and the developer opens: their duel is the first of the battle
    const m: Matchup = { seed: 0, rival: [rival[phase], ...rival.filter((_, i) => i !== phase)], offer: [dev, ...bench(dev)] };
    let sum = 0;
    for (let i = 0; i < COST_RUNS; i++) {
      const [duel] = runLineup(m, [0, 1, 2], { seed: 9001 + i * 101 }).duels;
      sum += (100 - duel.devHp.end) / Math.max(1, 100 - duel.phaseHp.end);
    }
    return Math.min(MAX_COST, Math.max(1, Math.round((100 * sum) / COST_RUNS)));
  });
}

/** Where the project stands once the picked developers are done. */
export interface Standing {
  /** First phase still up (0 to 2), or 3 when the project is beaten. */
  phase: number;
  /** What is left of it, in %. */
  left: number;
}

export interface Forecast extends Standing {
  duels: Duel[];
}

/**
 * What the first one or two picks will do. It is the real battle, not an
 * estimate: whoever comes last can't change what happened before they entered.
 */
export function forecast(challenge: Matchup, picks: readonly number[]): Forecast {
  const fill = challenge.offer.map((_, i) => i).filter(i => !picks.includes(i)).slice(0, TEAM_SIZE - picks.length);
  const duels = runLineup(challenge, [...picks, ...fill]).duels.filter(d => picks.includes(d.dev));
  const last = duels[duels.length - 1];
  if (!last) return { duels, phase: 0, left: 100 };
  return { duels, ...(last.phaseHp.end > 0 ? { phase: last.phase, left: last.phaseHp.end } : { phase: last.phase + 1, left: last.phase + 1 < PHASES.length ? 100 : 0 }) };
}

/**
 * What a rested developer spends if they enter now, after `picks`: null for the
 * phases already beaten. For the phase they would face it is the real battle
 * (when they fall before the end, how much HP it would have taken); for the ones
 * after it, the usual cost.
 */
export function costNow(challenge: Matchup & Pick<DailyRepoChallenge, 'cost'>, picks: readonly number[], dev: number): (number | null)[] {
  const at = forecast(challenge, picks);
  return challenge.cost[dev].map((usual, phase) => {
    if (phase < at.phase) return null;
    if (phase > at.phase) return usual;
    const duel = forecast(challenge, [...picks, dev]).duels.find(d => d.dev === dev)!;
    if (duel.phaseHp.end === 0) return 100 - duel.devHp.end;
    return Math.min(MAX_COST, Math.max(101, Math.round((100 * duel.phaseHp.start) / Math.max(1, duel.phaseHp.start - duel.phaseHp.end))));
  });
}

/** HP (%) needed to finish everything still up. */
export const billOf = (costs: readonly (number | null)[]): number => costs.reduce<number>((sum, c) => sum + (c ?? 0), 0);

export interface Guess {
  wins: boolean;
  /** HP points the last one has to spare, or is short of. */
  margin: number;
}

/** The rest of a plan done by hand from a standing, with the costs on the screen, as a player would. */
export function guess(rows: readonly (readonly (number | null)[])[], from: Standing): Guess {
  let phase = from.phase;
  let share = 1; // of what the rows say about that phase
  let hp = 100;
  let short = 0;
  for (const row of rows) {
    hp = 100;
    short = 0;
    while (phase < PHASES.length) {
      const price = (row[phase] ?? 0) * share;
      if (price > hp) {
        short = price - hp + row.slice(phase + 1).reduce<number>((sum, c) => sum + (c ?? 0), 0);
        share -= hp / (row[phase] ?? 1);
        break;
      }
      hp -= price;
      phase++;
      share = 1;
    }
  }
  return phase >= PHASES.length ? { wins: true, margin: hp } : { wins: false, margin: short };
}

/** What the page lets a player conclude about a team before the fight. */
export function guessLineup(challenge: Matchup & Pick<DailyRepoChallenge, 'cost'>, lineup: Lineup, lookAhead: 1 | 2): Guess {
  const known = lineup.slice(0, lookAhead);
  return guess(lineup.slice(lookAhead).map(dev => costNow(challenge, known, dev)), forecast(challenge, known));
}

// ─── Result ───────────────────────────────────────────────────────────────────

/** One square per phase. A draw keeps the last square dark: the repository was not beaten. */
export function attemptSquares(a: Pick<Attempt, 'won' | 'cleared'>): boolean[] {
  const lit = a.won ? PHASES.length : Math.min(a.cleared, PHASES.length - 1);
  return PHASES.map((_, i) => i < lit);
}

const SQUARE = { lit: '🟩', dark: '⬛' } as const;
export const squaresText = (a: Pick<Attempt, 'won' | 'cleared'>) => attemptSquares(a).map(on => (on ? SQUARE.lit : SQUARE.dark)).join('');

/** The grid to paste in a chat. It says how it went, never who was picked. */
export function shareGrid(title: string, attempts: Pick<Attempt, 'won' | 'cleared' | 'duels'>[]): string {
  const winAt = attempts.findIndex(a => a.won);
  const score = winAt >= 0 ? `${winAt + 1}/${MAX_ATTEMPTS}  ❤️${attempts[winAt].duels[attempts[winAt].duels.length - 1].devHp.end}%` : `X/${MAX_ATTEMPTS}`;
  return [title, ...attempts.map((a, i) => squaresText(a) + (i === attempts.length - 1 ? `  ${score}` : ''))].join('\n');
}

/** What decided the battle, in the same terms the plan was made in. */
export type Cause =
  /** The last one standing and the HP they had left. */
  | { key: 'win'; dev: number; hp: number }
  /** Everyone fell on the last blow of the last phase. */
  | { key: 'draw' }
  /** What was missing, and what the last developer would have needed to finish. */
  | { key: 'short'; phase: number; left: number; dev: number; need: number }
  /** The costs said they could just make it, and they didn't: too close to call. */
  | { key: 'close'; phase: number; left: number; dev: number; need: number };

export function explain(challenge: Matchup & Pick<DailyRepoChallenge, 'cost'>, attempt: Attempt): Cause {
  const { duels, won, lineup } = attempt;
  const last = duels[duels.length - 1];
  if (won) return { key: 'win', dev: last.dev, hp: last.devHp.end };
  const phase = last.phaseHp.end > 0 ? last.phase : last.phase + 1;
  if (phase >= PHASES.length) return { key: 'draw' };
  const dev = lineup[TEAM_SIZE - 1];
  const need = billOf(costNow(challenge, lineup.slice(0, TEAM_SIZE - 1), dev));
  return { key: need > 100 ? 'short' : 'close', phase, left: last.phaseHp.end > 0 ? last.phaseHp.end : 100, dev, need };
}

/** Every lineup and whether it wins. */
export function solve(challenge: Matchup): { lineup: Lineup; won: boolean }[] {
  return allLineups(challenge.offer.length).map(lineup => ({ lineup, won: runLineup(challenge, lineup).won }));
}
