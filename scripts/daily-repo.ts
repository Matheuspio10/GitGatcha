/**
 * Generates the Repo of the Day prototype challenges (GG-PVE-001), or checks the saved ones.
 *
 *   node --import tsx scripts/daily-repo.ts                                  → report on the saved file (no database)
 *   node --env-file=.env.local --import tsx scripts/daily-repo.ts --write    → look for new offers and save them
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
import { type DailyRepoChallenge, type OfferedDev, type RepoFacts } from '../src/lib/dailyRepo';
import { combatLanguages, DAYS, guesses, problemsOf, readability, rivalFromFacts, searchOffers, type Candidate } from '../src/lib/dailyRepoGenerator';
import type { Rarity } from '../src/lib/rarity';
import { mulberry32 } from '../src/lib/seededRng';

const FILE = 'src/lib/dailyRepoChallenges.json';
/** Offers looked at per repository. The same number and the same data give the same challenges. */
const STEPS = Number(process.env.STEPS ?? 150000);
/** Best offers each repository hands over, so the week can avoid borrowing someone twice. */
const SHORTLIST = 12;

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

async function cardPool(): Promise<OfferedDev[]> {
  const { prisma } = await import('../src/lib/prisma');
  const cards = await prisma.card.findMany({
    where: { removedAt: null, createdAt: { lt: DEV_COPY }, rarity: { in: ['Common', 'Uncommon', 'Rare'] } },
    select: { id: true, primaryLanguage: true, rarity: true, atk: true, def: true, hp: true },
    orderBy: { id: 'asc' },
  });
  await prisma.$disconnect();
  return cards.flatMap(({ id, primaryLanguage: language, rarity, atk, def, hp }) =>
    (isCombatLanguage(language) ? [{ cardId: id, language, rarity: rarity as Rarity, atk, def, hp }] : []));
}

function report(challenges: DailyRepoChallenge[]) {
  let ok = true;
  challenges.forEach((c, i) => {
    const list = guesses(c, c.twist);
    const problems = problemsOf(c, DAYS[i].target);
    if (problems.length) ok = false;
    console.log(`\n${i + 1}. ${c.repo} (${c.twist}): ${list.filter(g => g.won).length} of ${list.length} lineups win, the screen lets you work out ${Math.round(100 * readability(list))}%, solution ${c.solution.join('-')} (${c.best}% left)${problems.length ? `  PROBLEM: ${problems.join('; ')}` : ''}`);
    console.table(Object.fromEntries(c.offer.map((d, j) => [`${j} ${d.language}`, Object.fromEntries(c.rival.map((p, k) => [`${k + 1} ${p.language}`, c.cost[j][k]]))])));
  });
  return ok;
}

type Task = { facts: RepoFacts; pool: OfferedDev[] };

function searchDay(index: number, { facts, pool }: Task): Candidate[] {
  const { repo, seed, target } = DAYS[index];
  const found = searchOffers({ seed, rival: rivalFromFacts(facts) }, pool, target, mulberry32(seed * 1009), STEPS);
  console.log(`${repo}: ${STEPS} offers looked at, ${found.length} good`);
  return found.sort((a, b) => b.readability - a.readability || b.spare - a.spare).slice(0, SHORTLIST);
}

/** The search is pure CPU: one process per repository (this same script, see the end of the file). */
function searchInChild(index: number, task: Task): Promise<Candidate[]> {
  return new Promise((resolve, reject) => {
    const child = fork(fileURLToPath(import.meta.url), ['--day', String(index)]);
    child.on('message', found => resolve(found as Candidate[]));
    child.on('error', reject);
    child.on('exit', code => { if (code) reject(new Error(`Search of ${DAYS[index].repo} failed (${code})`)); });
    child.send(task);
  });
}

async function write() {
  const [pool, facts] = await Promise.all([cardPool(), Promise.all(DAYS.map(d => repoFacts(d.repo)))]);
  const shortlists = await Promise.all(DAYS.map((_, i) => searchInChild(i, { facts: facts[i], pool })));

  const used = new Set<string>();
  const repeats = (c: Candidate) => c.matchup.offer.filter(d => used.has(d.cardId)).length;
  const out = shortlists.map((list, i): DailyRepoChallenge => {
    const { repo, slug, target } = DAYS[i];
    if (list.length === 0) throw new Error(`No puzzle found for ${repo}; look longer (STEPS=${STEPS * 2})`);
    const [{ matchup, cost, winners, solution, spare }] = [...list].sort((a, b) => repeats(a) - repeats(b));
    matchup.offer.forEach(d => used.add(d.cardId));
    const hash = createHash('sha256').update(JSON.stringify(matchup)).digest('hex').slice(0, 6);
    return { id: `${slug}-${hash}`, repo, slug, twist: target.twist, facts: facts[i], ...matchup, cost, winners: winners.length, solution, best: spare };
  });
  writeFileSync(FILE, `${JSON.stringify(out, null, 2)}\n`);
  report(out);
}

const dayArg = process.argv.indexOf('--day');
if (dayArg > 0) {
  process.once('message', (task: Task) => {
    process.send!(searchDay(Number(process.argv[dayArg + 1]), task), () => process.disconnect());
  });
} else if (process.argv.includes('--write')) {
  write().catch(err => { console.error(err); process.exit(1); });
} else if (!report(JSON.parse(readFileSync(FILE, 'utf8')) as DailyRepoChallenge[])) {
  process.exitCode = 1;
}
