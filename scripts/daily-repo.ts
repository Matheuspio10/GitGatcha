/**
 * Generates the Repo of the Day prototype challenges (GG-PVE-001), or checks the saved ones.
 *
 *   node --import tsx scripts/daily-repo.ts                                  → report on the saved file (no database)
 *   node --env-file=.env.local --import tsx scripts/daily-repo.ts --write    → draw new offers and save them
 *
 * --write reads public repository facts from GitHub and card numbers from the
 * local (dev) database. It only reads. The file gets card ids, never who the
 * developers are: production decides that when the page opens, so someone who
 * left the game there is not shown even if dev doesn't know it.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fork } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { isCombatLanguage } from '../src/lib/battleConfig';
import { arrowsLineup, bestSolution, biggestThree, evaluate, isPuzzle, ordersOf, runLineup, solidity, type DailyRepoChallenge, type OfferedDev, type RepoFacts } from '../src/lib/dailyRepo';
import { combatLanguages, fairestSeed, rivalFromFacts, searchOffers, unluckyLosers, type Candidate, type Target } from '../src/lib/dailyRepoGenerator';
import { mulberry32 } from '../src/lib/seededRng';

const FILE = 'src/lib/dailyRepoChallenges.json';
/** Offers looked at per repository. The same number and the same data give the same challenges. */
const STEPS = Number(process.env.STEPS ?? 1500);
/** Best offers each repository hands over, so the week can avoid borrowing someone twice. */
const SHORTLIST = 12;

/** The five days of the prototype. The file is sorted by the share of winning lineups. */
const DAYS: { repo: string; slug: string; seed: number; target: Target }[] = [
  { repo: 'BrasilAPI/BrasilAPI', slug: 'brasilapi', seed: 101, target: { share: { min: 0.15, max: 0.25 }, arrowsWin: true } },
  { repo: 'curl/curl', slug: 'curl', seed: 202, target: { share: { min: 0.1, max: 0.18 }, arrowsWin: true, singleStatLoses: true } },
  { repo: 'mastodon/mastodon', slug: 'mastodon', seed: 303, target: { share: { min: 0.05, max: 0.12 }, arrowsWin: false, singleStatLoses: true } },
  { repo: 'jupyter/notebook', slug: 'jupyter', seed: 404, target: { share: { min: 0.035, max: 0.09 }, arrowsWin: false, singleStatLoses: true } },
  { repo: 'rust-lang/rust', slug: 'rust', seed: 505, target: { share: { min: 0.03, max: 0.06 }, arrowsWin: false, singleStatLoses: true } },
];

async function github(path: string): Promise<Response> {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com${path}`, { headers: { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) } });
  if (!res.ok) throw new Error(`GitHub ${res.status} on ${path}`);
  return res;
}

async function repoFacts(repo: string): Promise<RepoFacts> {
  const [info, languages, contributors] = await Promise.all([
    github(`/repos/${repo}`).then(r => r.json() as Promise<{ created_at: string; open_issues_count: number }>),
    github(`/repos/${repo}/languages`).then(r => r.json() as Promise<Record<string, number>>),
    // One per page: the number of the last page is the count
    github(`/repos/${repo}/contributors?per_page=1&anon=true`).then(r => Number(/[?&]page=(\d+)>; rel="last"/.exec(r.headers.get('link') ?? '')?.[1] ?? 1)),
  ]);
  return {
    createdAt: info.created_at.slice(0, 10),
    openIssues: info.open_issues_count,
    contributors,
    languages: combatLanguages(languages),
    checkedAt: new Date().toISOString().slice(0, 10),
  };
}

/** Dev was copied from production on this day (ROADMAP.md): older cards have the same id in both. */
const DEV_COPY = new Date('2026-10-13T00:00:00Z');

async function cardPool(): Promise<Record<string, OfferedDev[]>> {
  const { prisma } = await import('../src/lib/prisma');
  const cards = await prisma.card.findMany({
    where: { removedAt: null, createdAt: { lt: DEV_COPY }, rarity: { in: ['Common', 'Uncommon', 'Rare'] } },
    select: { id: true, primaryLanguage: true, rarity: true, atk: true, def: true, hp: true },
    orderBy: { id: 'asc' },
  });
  await prisma.$disconnect();
  const pool: Record<string, OfferedDev[]> = { Common: [], Uncommon: [], Rare: [] };
  for (const { id, primaryLanguage: language, rarity, atk, def, hp } of cards) {
    if (isCombatLanguage(language)) pool[rarity].push({ cardId: id, language, rarity: rarity as OfferedDev['rarity'], atk, def, hp });
  }
  console.log(`Cards: ${Object.entries(pool).map(([r, l]) => `${l.length} ${r}`).join(', ')}`);
  return pool;
}

const pct = (x: number) => `${(100 * x).toFixed(1)}%`;

function report(challenges: DailyRepoChallenge[]) {
  console.table(challenges.map(c => {
    const v = evaluate(c);
    return {
      repo: c.repo,
      rival: c.rival.map(p => `${p.language} ${p.atk}/${p.def}/${p.hp}`).join(' · '),
      'lineups that win': `${v.winners.length} (${pct(v.winShare)})`,
      'biggest 3': v.biggestWins ? 'WIN' : `lose (${pct(solidity(c, biggestThree(c)))} on other seeds)`,
      'one stat': (['atk', 'def', 'hp'] as const).map(by => `${by} ${ordersOf(biggestThree(c, by)).filter(l => runLineup(c, l).won).length}/6`).join(' '),
      unlucky: unluckyLosers(c),
      arrows: `${v.arrowsWin ? 'win' : 'lose'} (${pct(solidity(c, arrowsLineup(c)))})`,
      puzzle: isPuzzle(v),
    };
  }));
}

/** Searches the offers of one day and returns the best ones, the least lucky first. */
function searchDay(day: (typeof DAYS)[number], facts: RepoFacts, pool: Record<string, OfferedDev[]>): Candidate[] {
  const base = { id: '', repo: day.repo, slug: day.slug, seed: day.seed, facts, rival: rivalFromFacts(facts) };
  const good = searchOffers(base, pool, day.target, mulberry32(day.seed * 1009), STEPS);
  console.log(`${day.repo}: ${STEPS} offers looked at, ${good.length} good`);
  return good.sort((a, b) => b.winnersSolidity - a.winnersSolidity).slice(0, SHORTLIST);
}

/** The search is pure CPU: one process per repository (this same script, see the end of the file). */
function searchInChild(index: number, facts: RepoFacts, pool: Record<string, OfferedDev[]>): Promise<Candidate[]> {
  return new Promise((resolve, reject) => {
    const child = fork(fileURLToPath(import.meta.url), ['--day', String(index)]);
    child.on('message', found => resolve(found as Candidate[]));
    child.on('error', reject);
    child.on('exit', code => { if (code) reject(new Error(`Search of ${DAYS[index].repo} failed (${code})`)); });
    child.send({ facts, pool });
  });
}

async function write() {
  const [pool, facts] = await Promise.all([cardPool(), Promise.all(DAYS.map(d => repoFacts(d.repo)))]);
  const shortlists = await Promise.all(DAYS.map((_, i) => searchInChild(i, facts[i], pool)));

  const used = new Set<string>();
  const repeats = (c: Candidate) => c.challenge.offer.filter(d => used.has(d.cardId)).length;
  const out: DailyRepoChallenge[] = [];
  for (const [i, list] of shortlists.entries()) {
    if (list.length === 0) throw new Error(`No puzzle found for ${DAYS[i].repo}; look longer (STEPS=${STEPS * 2})`);
    const [chosen] = [...list].sort((a, b) => repeats(a) - repeats(b) || b.winnersSolidity - a.winnersSolidity);
    const challenge = fairestSeed(chosen, DAYS[i].target);
    challenge.offer.forEach(d => used.add(d.cardId));
    const hash = createHash('sha256').update(JSON.stringify([challenge.seed, challenge.rival, challenge.offer])).digest('hex').slice(0, 6);
    out.push({ ...challenge, id: `${DAYS[i].slug}-${hash}`, solution: [...bestSolution(challenge)!] });
  }
  out.sort((a, b) => evaluate(b).winShare - evaluate(a).winShare); // easiest first
  writeFileSync(FILE, `${JSON.stringify(out, null, 2)}\n`);
  report(out);
}

function check() {
  const saved = JSON.parse(readFileSync(FILE, 'utf8')) as DailyRepoChallenge[];
  report(saved);
  if (!saved.every(c => isPuzzle(evaluate(c)))) process.exitCode = 1;
}

const dayArg = process.argv.indexOf('--day');
if (dayArg > 0) {
  process.once('message', (input: { facts: RepoFacts; pool: Record<string, OfferedDev[]> }) => {
    process.send!(searchDay(DAYS[Number(process.argv[dayArg + 1])], input.facts, input.pool), () => process.disconnect());
  });
} else if (process.argv.includes('--write')) {
  write().catch(err => { console.error(err); process.exit(1); });
} else {
  check();
}
