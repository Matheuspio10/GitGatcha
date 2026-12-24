/**
 * Concurrency tests: fires bursts of parallel requests at a running dev server
 * (purchase, pack opening, daily reward, challenge stakes, private leagues, missions) and checks that each
 * one-time action happens exactly once and that BITS add up.
 *
 * Talks to the real routes through HTTP, signed in as throwaway players it
 * creates in the DEV database (session cookies minted with NEXTAUTH_SECRET) and
 * deletes at the end. Refuses to run against anything but the Neon dev branch
 * and a local server.
 *
 *   npm run dev -- -p 3005                                     (another terminal)
 *   node --env-file=.env.local --import tsx scripts/concurrency-test.ts [http://localhost:3005]
 */
import { randomBytes } from 'node:crypto';
import { encode } from 'next-auth/jwt';
import { prisma } from '../src/lib/prisma';
import { addBits } from '../src/lib/bitsLedger';
import { ALL_PACKS } from '../src/lib/packDefinitions';
import { GIFT_DAILY_SEND_LIMIT, GIFT_MIN_LEVEL } from '../src/lib/gifts';
import { closeRound, copyLineups, noteLeagueVisit, saveLineup } from '../src/lib/leagueService';
import { recordSeasonProgress } from '../src/lib/seasonService';
import { closeDueSprints } from '../src/lib/sprintService';
import { getStoredPrizes, purgeOldPrizes, storePrize } from '../src/lib/storedPrizeService';
import { storedText } from '../src/lib/storedText';
import { withUserLock } from '../src/lib/userLock';
import { githubIdFromAvatar } from '../src/lib/devRemoval';
import { TEAM_MISSION_POOL } from '../src/lib/missionUtils';
import { LEAGUE_GROUP_CODE_ALPHABET, LEAGUE_GROUP_MAX_PER_PLAYER, LEAGUE_PARTICIPATION_BITS, leagueRewardFor } from '../src/lib/league';

const DEV_DB_HOST = 'ep-weathered-hill';
const BASE_URL = process.argv[2] ?? 'http://localhost:3005';
const RUN = randomBytes(3).toString('hex');

function guard() {
  const db = process.env.DATABASE_URL ?? '';
  if (!db.includes(DEV_DB_HOST)) throw new Error(`Refusing to run: DATABASE_URL is not the Neon dev branch (${DEV_DB_HOST}).`);
  const host = new URL(BASE_URL).hostname;
  if (host !== 'localhost' && host !== '127.0.0.1') throw new Error(`Refusing to run against ${BASE_URL}: local servers only.`);
  if (!process.env.NEXTAUTH_SECRET) throw new Error('NEXTAUTH_SECRET is missing (use --env-file=.env.local).');
}

// ---------------------------------------------------------------- players

interface Player { id: string; username: string; cookie: string }
const created: string[] = [];
const visitors: string[] = [];

async function makePlayer(label: string, bits: number): Promise<Player> {
  const username = `cc${RUN}${label}`;
  const email = `${username}@concurrency.test`;
  // Starts at 0 and gets its BITS through the ledger, so the history matches the balance
  const user = await prisma.user.create({
    data: { email, username, name: username, hasSetupProfile: true, currency: 0 },
    select: { id: true },
  });
  created.push(user.id);
  if (bits > 0) await addBits(user.id, bits, 'starting_bits');
  const token = await encode({
    token: { sub: user.id, email, name: username, username, hasSetupProfile: true },
    secret: process.env.NEXTAUTH_SECRET!,
  });
  return { id: user.id, username, cookie: `next-auth.session-token=${token}` };
}

/** Gives the player `n` cards that already exist in the game (any rarity). */
async function giveCards(player: Player, n: number, skip: number): Promise<string[]> {
  const cards = await prisma.card.findMany({ select: { id: true }, orderBy: { id: 'asc' }, skip, take: n });
  await prisma.userCard.createMany({ data: cards.map(c => ({ userId: player.id, cardId: c.id })) });
  return cards.map(c => c.id);
}

async function cleanup() {
  await prisma.productEvent.deleteMany({ where: { anonId: { in: visitors } } });
  if (created.length === 0) return;
  await prisma.battle.deleteMany({ where: { OR: [{ challengerId: { in: created } }, { defenderId: { in: created } }] } });
  await prisma.userMission.deleteMany({ where: { userId: { in: created } } });
  await prisma.cardTrade.deleteMany({ where: { OR: [{ proposerId: { in: created } }, { receiverId: { in: created } }] } });
  await prisma.cardGift.deleteMany({ where: { OR: [{ senderId: { in: created } }, { receiverId: { in: created } }] } });
  await prisma.friendship.deleteMany({ where: { OR: [{ userId: { in: created } }, { friendId: { in: created } }] } });
  await prisma.leagueGroup.deleteMany({ where: { OR: [{ ownerId: { in: created } }, { members: { some: { userId: { in: created } } } }] } });
  await prisma.userCard.deleteMany({ where: { userId: { in: created } } });
  await prisma.recentPull.deleteMany({ where: { userId: { in: created } } });
  await prisma.user.deleteMany({ where: { id: { in: created } } });
}

// ---------------------------------------------------------------- requests

interface Res { status: number; body: Record<string, unknown> }

async function call(player: Player, method: string, path: string, body?: unknown): Promise<Res> {
  const res = await fetch(BASE_URL + path, {
    method,
    headers: { cookie: player.cookie, 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let json: Record<string, unknown> = {};
  try { json = JSON.parse(text); } catch { json = { raw: text.slice(0, 200) }; }
  return { status: res.status, body: json };
}

/** n requests released together. */
function burst(n: number, fn: (i: number) => Promise<Res>): Promise<Res[]> {
  return Promise.all(Array.from({ length: n }, (_, i) => fn(i)));
}

function summary(results: Res[]): string {
  const counts = new Map<string, number>();
  for (const r of results) {
    const key = `${r.status}${r.body.code ? ` ${r.body.code}` : ''}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts].map(([k, v]) => `${v}× ${k}`).join(', ');
}

// ---------------------------------------------------------------- checks

let failures = 0;
function check(name: string, ok: boolean, detail = '') {
  if (!ok) failures++;
  console.log(`  ${ok ? '✔' : '✖'} ${name}${detail ? ` — ${detail}` : ''}`);
}

async function ledgerMatches(player: Player): Promise<{ ok: boolean; detail: string }> {
  const [user, sum] = await Promise.all([
    prisma.user.findUnique({ where: { id: player.id }, select: { currency: true } }),
    prisma.bitsTransaction.aggregate({ where: { userId: player.id }, _sum: { amount: true } }),
  ]);
  const history = sum._sum.amount ?? 0;
  return { ok: user?.currency === history, detail: `balance ${user?.currency}, history ${history}` };
}

async function inventoryCount(player: Player, packId: string): Promise<number> {
  const user = await prisma.user.findUnique({ where: { id: player.id }, select: { inventory: true } });
  return (Array.isArray(user?.inventory) ? user.inventory : []).filter(i => (i as { packId?: string })?.packId === packId).length;
}

const ok200 = (r: Res) => r.status === 200 && r.body.success !== false;
const no500 = (results: Res[]) => results.every(r => r.status < 500 || r.status === 503);

// ---------------------------------------------------------------- tests

async function testPurchase() {
  console.log('\nPurchase: 10 parallel buys with BITS for exactly 3');
  const pack = ALL_PACKS.filter(p => p.cost > 0).sort((a, b) => a.cost - b.cost)[0];
  const player = await makePlayer('buy', pack.cost * 3 + pack.cost - 1);
  const results = await burst(10, () => call(player, 'POST', '/api/store/booster', { packId: pack.id }));
  console.log(`  ${pack.id} (${pack.cost} BITS): ${summary(results)}`);
  check('exactly 3 purchases succeed', results.filter(ok200).length === 3);
  check('the rest is "not enough BITS"', results.filter(r => !ok200(r)).every(r => r.body.code === 'common.notEnoughBits'));
  check('3 packs in the inventory', (await inventoryCount(player, pack.id)) === 3);
  const user = await prisma.user.findUnique({ where: { id: player.id }, select: { currency: true } });
  check('balance is what was left', user?.currency === pack.cost - 1, `balance ${user?.currency}`);
  const ledger = await ledgerMatches(player);
  check('BITS history matches the balance', ledger.ok, ledger.detail);
}

async function testOpen() {
  console.log('\nOpening: 5 parallel opens of the only pack in the inventory');
  const pack = ALL_PACKS.filter(p => p.cost > 0).sort((a, b) => a.cost - b.cost)[0];
  const player = await makePlayer('open', 0);
  await prisma.user.update({
    where: { id: player.id },
    data: { inventory: [{ packId: pack.id, packName: pack.name, acquiredAt: new Date().toISOString(), source: 'purchase' }] },
    select: { id: true },
  });
  const results = await burst(5, () => call(player, 'POST', '/api/inventory/open', { packId: pack.id }));
  console.log(`  ${summary(results)}`);
  const opened = results.filter(ok200);
  const left = await inventoryCount(player, pack.id);
  if (opened.length === 0 && results.some(r => r.status === 503)) {
    // GitHub/reserve could not draw: the pack must be back, never lost
    check('no card could be drawn, and the pack came back', left === 1, `${left} left`);
  } else {
    check('exactly 1 opening succeeds', opened.length === 1);
    check('the others are "pack not in inventory"', results.filter(r => !ok200(r)).every(r => r.body.code === 'inventory.packNotInInventory'));
    check('the inventory is empty', left === 0, `${left} left`);
    const cards = (opened[0]?.body.cards as unknown[] | undefined)?.length ?? 0;
    const owned = await prisma.userCard.aggregate({ where: { userId: player.id }, _sum: { quantity: true } });
    check('every drawn card is in the collection', (owned._sum.quantity ?? 0) === cards, `${cards} drawn, ${owned._sum.quantity ?? 0} owned`);
  }
  check('no server errors', no500(results));
}

async function testDaily() {
  console.log('\nDaily reward: 8 parallel claims');
  const player = await makePlayer('daily', 0);
  const results = await burst(8, () => call(player, 'POST', '/api/store/daily'));
  console.log(`  ${summary(results)}`);
  check('exactly 1 claim succeeds', results.filter(r => r.status === 200 && r.body.success === true).length === 1);
  check('the rest is "already claimed"', results.filter(r => r.body.success !== true).every(r => r.body.code === 'store.dailyAlreadyClaimed'));
  const user = await prisma.user.findUnique({ where: { id: player.id }, select: { loginStreak: true } });
  check('streak moved one day', user?.loginStreak === 1, `streak ${user?.loginStreak}`);
  const rewards = await prisma.bitsTransaction.count({ where: { userId: player.id, reason: 'daily_login' } });
  check('paid once', rewards === 1, `${rewards} payments`);
  const ledger = await ledgerMatches(player);
  check('BITS history matches the balance', ledger.ok, ledger.detail);
}

async function testChallengeCreation() {
  console.log('\nChallenge creation: 5 parallel open challenges with the same cards');
  const player = await makePlayer('chal', 150);
  const cardIds = await giveCards(player, 3, 0);
  const results = await burst(5, () => call(player, 'POST', '/api/battle/challenge', { open: true, cardIds, stake: 100 }));
  console.log(`  ${summary(results)}`);
  check('exactly 1 challenge is created', results.filter(ok200).length === 1);
  const pending = await prisma.battle.count({ where: { challengerId: player.id, status: 'PENDING' } });
  check('1 pending challenge in the database', pending === 1, `${pending} pending`);
  const user = await prisma.user.findUnique({ where: { id: player.id }, select: { currency: true } });
  check('the stake was taken once', user?.currency === 50, `balance ${user?.currency}`);
  const ledger = await ledgerMatches(player);
  check('BITS history matches the balance', ledger.ok, ledger.detail);
  check('no server errors', no500(results));
}

async function testChallengeAccept() {
  console.log('\nChallenge accept: 2 players × 3 parallel accepts of one open challenge');
  const [a, b, c] = await Promise.all([makePlayer('ca', 500), makePlayer('cb', 500), makePlayer('cc', 500)]);
  const [aCards, bCards, cCards] = await Promise.all([giveCards(a, 3, 3), giveCards(b, 3, 6), giveCards(c, 3, 9)]);
  const create = await call(a, 'POST', '/api/battle/challenge', { open: true, cardIds: aCards, stake: 100 });
  const battleId = (create.body.battle as { id?: string } | undefined)?.id ?? (create.body.battleId as string | undefined) ?? (create.body.id as string | undefined);
  check('challenge created', ok200(create) && !!battleId, `${create.status} ${JSON.stringify(create.body).slice(0, 120)}`);
  if (!battleId) return;

  const results = await burst(6, i => call(i % 2 ? c : b, 'POST', `/api/battle/challenge/${battleId}`, { cardIds: i % 2 ? cCards : bCards }));
  console.log(`  ${summary(results)}`);
  check('exactly 1 accept wins', results.filter(ok200).length === 1);
  check('the others are told someone accepted first', results.filter(r => !ok200(r)).every(r => r.body.code === 'challenge.alreadyAccepted'));
  const battle = await prisma.battle.findUnique({ where: { id: battleId }, select: { status: true, defenderId: true, winnerId: true } });
  check('the battle is completed once', battle?.status === 'COMPLETED', `status ${battle?.status}`);
  check('the defender is one of the two', battle?.defenderId === b.id || battle?.defenderId === c.id);

  // Stakes only move between the players: challenge_* rows of the three sum to zero
  const stakes = await prisma.bitsTransaction.aggregate({
    where: { userId: { in: [a.id, b.id, c.id] }, reason: { in: ['challenge_stake', 'challenge_payout', 'challenge_refund'] } },
    _sum: { amount: true },
  });
  check('stakes are conserved (no BITS created or lost)', (stakes._sum.amount ?? 0) === 0, `net ${stakes._sum.amount ?? 0}`);
  const outsider = battle?.defenderId === b.id ? c : b;
  const outsiderStakes = await prisma.bitsTransaction.count({ where: { userId: outsider.id, reason: 'challenge_stake' } });
  check('the player who lost the race paid nothing', outsiderStakes === 0, `${outsiderStakes} stake rows`);
  for (const p of [a, b, c]) {
    const ledger = await ledgerMatches(p);
    check(`BITS history matches the balance (${p.username.slice(-2)})`, ledger.ok, ledger.detail);
  }
  check('no server errors', no500(results));
}

/** Puts one mission on the player's board, assigned now. */
async function holdMission(player: Player, period: string, def: { description: string; type: string; targetValue: string; reward: number }, completed = false) {
  const mission = (await prisma.mission.findFirst({ where: def })) ?? (await prisma.mission.create({ data: def }));
  await prisma.userMission.create({ data: { userId: player.id, missionId: mission.id, period, completed, progress: completed ? 1 : 0 } });
}

const missionsOf = (player: Player, period: string) => prisma.userMission.findMany({ where: { userId: player.id, period }, include: { mission: true } });
const missionPayments = (player: Player) => prisma.bitsTransaction.findMany({ where: { userId: player.id, reason: 'mission' }, select: { amount: true } });

const RETIRED = { description: 'Push a commit to GitHub today', type: 'GITHUB_ACTIVITY', targetValue: 'PushEvent', reward: 150 };
const DONE = { description: 'Win a Battle', type: 'WIN_BATTLE', targetValue: '1', reward: 100 };

/** Three cards with different combat languages, and a board where only the team mission can still pay. */
async function missionPlayer(label: string, team: typeof RETIRED, completed = false) {
  const player = await makePlayer(label, 0);
  const cards = await prisma.card.findMany({ where: { primaryLanguage: { in: ['Python', 'JavaScript', 'HTML'] }, removedAt: null }, distinct: ['primaryLanguage'], select: { id: true } });
  await prisma.userCard.createMany({ data: cards.map(c => ({ userId: player.id, cardId: c.id })) });
  for (const period of ['daily', 'weekly']) await holdMission(player, period, DONE, true);
  await holdMission(player, 'dev', team, completed);
  return { player, cardIds: cards.map(c => c.id) };
}

async function testTeamMissions() {
  console.log('\nTeam mission: "fight 3 battles" with 4 battles at once');
  const { player, cardIds } = await missionPlayer('ma', TEAM_MISSION_POOL.find(m => m.type === 'FIGHT')!);
  const results = await burst(4, () => call(player, 'POST', '/api/battle', { cardIds, leagueMode: 'OPEN' }));
  console.log(`  ${summary(results)}`);
  const fought = results.filter(ok200).length;
  check('at least 3 battles happened', fought >= 3, `${fought}`);
  const [row] = await missionsOf(player, 'dev');
  check('the mission is complete, win or lose', row.completed && row.progress === 3, `${row.progress}/3`);
  const paid = await missionPayments(player);
  check('and paid once', paid.length === 1 && paid[0].amount === 150, JSON.stringify(paid));
  const ledger = await ledgerMatches(player);
  check('BITS history matches the balance', ledger.ok, ledger.detail);

  console.log('\nTeam mission: the old GitHub mission gives way');
  const [open, done] = await Promise.all([missionPlayer('mb', RETIRED), missionPlayer('mc', RETIRED, true)]);
  await burst(4, i => call(i % 2 ? open.player : done.player, 'POST', '/api/battle', { cardIds: i % 2 ? open.cardIds : done.cardIds, leagueMode: 'OPEN' }));
  const [openRows, doneRows] = await Promise.all([missionsOf(open.player, 'dev'), missionsOf(done.player, 'dev')]);
  check('an unfinished one becomes a team mission', openRows.length === 1 && openRows[0].mission.type.startsWith('FIGHT'), openRows.map(r => r.mission.description).join());
  check('one already paid stays until midnight', doneRows.length === 1 && doneRows[0].mission.type === RETIRED.type && doneRows[0].completed);
  check('and is not paid again', (await missionPayments(done.player)).length === 0);
  const gone = await call(open.player, 'POST', '/api/missions/dev-check');
  check('there is no way left to claim GitHub activity', gone.status === 404 || gone.status === 405, `${gone.status}`);
}

async function testChallengeMissions() {
  console.log('\nTeam mission: an open challenge counts for both sides');
  const def = TEAM_MISSION_POOL.find(m => m.type === 'FIGHT_MIXED')!;
  const [a, b] = await Promise.all([missionPlayer('md', def), missionPlayer('me', def)]);
  const create = await call(a.player, 'POST', '/api/battle/challenge', { open: true, cardIds: a.cardIds, stake: 0 });
  const battleId = (create.body.battle as { id?: string } | undefined)?.id ?? (create.body.battleId as string | undefined) ?? (create.body.id as string | undefined);
  const accept = await call(b.player, 'POST', `/api/battle/challenge/${battleId}`, { cardIds: b.cardIds });
  check('the challenge was fought', ok200(create) && ok200(accept), `${create.status} ${accept.status}`);
  for (const { player } of [a, b]) {
    const [row] = await missionsOf(player, 'dev');
    check(`3 languages count (${player.username.slice(-2)})`, row.completed && (await missionPayments(player)).length === 1);
  }
}

/** Accepted friends, and every player at the level that may give cards. */
async function befriend(...players: Player[]) {
  await prisma.user.updateMany({ where: { id: { in: players.map(p => p.id) } }, data: { level: GIFT_MIN_LEVEL } });
  for (let i = 0; i < players.length; i++) {
    for (let j = i + 1; j < players.length; j++) {
      await prisma.friendship.create({ data: { userId: players[i].id, friendId: players[j].id, status: 'ACCEPTED' } });
    }
  }
}

async function testGiftSameCard() {
  console.log('\nGift: 6 parallel gifts of the same card to 2 friends');
  const [a, b, c] = await Promise.all([makePlayer('ga', 1000), makePlayer('gb', 0), makePlayer('gc', 0)]);
  await befriend(a, b, c);
  const [cardId] = await giveCards(a, 1, 12);
  const results = await burst(6, i => call(a, 'POST', '/api/gifts', { cardId, toUsername: (i % 2 ? c : b).username }));
  console.log(`  ${summary(results)}`);
  check('exactly 1 gift goes through', results.filter(ok200).length === 1);
  check('the others are told the card is gone', results.filter(r => !ok200(r)).every(r => r.body.code === 'gifts.cardNotFound'));
  const owners = await prisma.userCard.findMany({ where: { cardId, userId: { in: [a.id, b.id, c.id] } }, select: { userId: true } });
  check('the card exists once, with a friend', owners.length === 1 && owners[0].userId !== a.id, JSON.stringify(owners));
  const fees = await prisma.bitsTransaction.count({ where: { userId: a.id, reason: 'card_gift' } });
  check('the fee is paid once', fees === 1, `${fees} fee rows`);
  const ledger = await ledgerMatches(a);
  check('BITS history matches the balance', ledger.ok, ledger.detail);
  check('no server errors', no500(results));
}

async function testGiftCross() {
  console.log(`\nGift: 2 friends giving each other 4 cards each at once (limit ${GIFT_DAILY_SEND_LIMIT}/day)`);
  const [a, b] = await Promise.all([makePlayer('xa', 5000), makePlayer('xb', 5000)]);
  await befriend(a, b);
  const [aCards, bCards] = await Promise.all([giveCards(a, 4, 13), giveCards(b, 4, 17)]);
  const results = await burst(8, i => (i % 2
    ? call(a, 'POST', '/api/gifts', { cardId: aCards[i >> 1], toUsername: b.username })
    : call(b, 'POST', '/api/gifts', { cardId: bCards[i >> 1], toUsername: a.username })));
  console.log(`  ${summary(results)}`);
  const sentA = await prisma.cardGift.count({ where: { senderId: a.id } });
  const sentB = await prisma.cardGift.count({ where: { senderId: b.id } });
  check(`each sends exactly ${GIFT_DAILY_SEND_LIMIT} (no deadlock, limit held)`, sentA === GIFT_DAILY_SEND_LIMIT && sentB === GIFT_DAILY_SEND_LIMIT, `a ${sentA}, b ${sentB}`);
  check('the rest hit a daily limit', results.filter(r => !ok200(r)).every(r => r.body.code === 'gifts.dailySendLimit' || r.body.code === 'gifts.dailyReceiveLimit'));
  const total = await prisma.userCard.count({ where: { userId: { in: [a.id, b.id] }, cardId: { in: [...aCards, ...bCards] } } });
  check('no card was lost or copied', total === 8, `${total} cards`);
  for (const p of [a, b]) {
    const ledger = await ledgerMatches(p);
    check(`BITS history matches the balance (${p.username.slice(-2)})`, ledger.ok, ledger.detail);
  }
  check('no server errors', no500(results));
}

async function propose(from: Player, to: Player, offered: string[], requested: string[]): Promise<string | undefined> {
  const res = await call(from, 'POST', '/api/trades', { toUsername: to.username, offered, requested });
  check('trade proposed', ok200(res), `${res.status} ${JSON.stringify(res.body).slice(0, 120)}`);
  return res.body.id as string | undefined;
}

const holder = async (cardId: string, players: Player[]) =>
  prisma.userCard.findMany({ where: { cardId, userId: { in: players.map(p => p.id) } }, select: { userId: true } });

async function testTradeAccept() {
  console.log('\nTrade: 6 parallel accepts of one proposal');
  const [a, b] = await Promise.all([makePlayer('ta', 3000), makePlayer('tb', 3000)]);
  await befriend(a, b);
  const [[x], [y]] = await Promise.all([giveCards(a, 1, 21), giveCards(b, 1, 22)]);
  const id = await propose(a, b, [x], [y]);
  if (!id) return;
  const results = await burst(6, () => call(b, 'POST', `/api/trades/${id}`, { action: 'accept' }));
  console.log(`  ${summary(results)}`);
  check('exactly 1 accept goes through', results.filter(ok200).length === 1);
  check('the others are told it was answered', results.filter(r => !ok200(r)).every(r => r.body.code === 'trades.notPending'));
  const [hx, hy] = await Promise.all([holder(x, [a, b]), holder(y, [a, b])]);
  check('the cards swapped once', hx.length === 1 && hx[0].userId === b.id && hy.length === 1 && hy[0].userId === a.id);
  const fees = await prisma.bitsTransaction.count({ where: { userId: { in: [a.id, b.id] }, reason: 'card_trade' } });
  check('each side paid its fee once', fees === 2, `${fees} fee rows`);
  for (const p of [a, b]) {
    const ledger = await ledgerMatches(p);
    check(`BITS history matches the balance (${p.username.slice(-2)})`, ledger.ok, ledger.detail);
  }
  check('no server errors', no500(results));
}

async function testTradeVersusGift() {
  console.log('\nTrade vs gift: accepting a trade while the proposer gives the same card away');
  const [a, b, c] = await Promise.all([makePlayer('va', 3000), makePlayer('vb', 3000), makePlayer('vc', 0)]);
  await befriend(a, b, c);
  const [[x], [y]] = await Promise.all([giveCards(a, 1, 23), giveCards(b, 1, 24)]);
  const id = await propose(a, b, [x], [y]);
  if (!id) return;
  const results = await burst(6, i => (i % 2
    ? call(b, 'POST', `/api/trades/${id}`, { action: 'accept' })
    : call(a, 'POST', '/api/gifts', { cardId: x, toUsername: c.username })));
  console.log(`  ${summary(results)}`);
  const [hx, hy] = await Promise.all([holder(x, [a, b, c]), holder(y, [a, b, c])]);
  check('the contested card exists once, away from the proposer', hx.length === 1 && hx[0].userId !== a.id, JSON.stringify(hx));
  const traded = hx[0]?.userId === b.id;
  check('the other card moved only if the trade won', hy.length === 1 && hy[0].userId === (traded ? a.id : b.id));
  check('exactly one of the two went through', results.filter(ok200).length === 1, summary(results));
  for (const p of [a, b, c]) {
    const ledger = await ledgerMatches(p);
    check(`BITS history matches the balance (${p.username.slice(-2)})`, ledger.ok, ledger.detail);
  }
  check('no server errors', no500(results));
}

async function testLeagueClose() {
  console.log('\nDev League: 4 parallel closes of one round');
  // A round long gone, so nothing else in the database is due with it
  const roundId = '2020-01-06';
  const startsAt = new Date(`${roundId}T00:00:00Z`);
  await prisma.leagueRound.deleteMany({ where: { id: roundId } });
  await prisma.leagueRound.create({ data: { id: roundId, startsAt, endsAt: new Date(startsAt.getTime() + 7 * 24 * 3600_000) } });
  try {
    const players = await Promise.all([makePlayer('la', 0), makePlayer('lb', 0), makePlayer('lc', 0)]);
    const points = [300, 120, 120]; // the last two tie for 2nd
    await prisma.leagueLineup.createMany({
      data: players.map((p, i) => ({ roundId, userId: p.id, cardIds: ['x1', 'x2', 'x3', 'x4', 'x5'], captainId: 'x1', cost: 10, points: points[i] })),
    });
    const results = await Promise.all([0, 1, 2, 3].map(() => closeRound(roundId, new Date())));
    check('exactly 1 close goes through', results.filter(Boolean).length === 1, JSON.stringify(results));
    const lineups = await prisma.leagueLineup.findMany({ where: { roundId }, select: { userId: true, position: true, rewardBits: true } });
    const pos = (p: Player) => lineups.find(l => l.userId === p.id)?.position;
    check('ranked with ties', pos(players[0]) === 1 && pos(players[1]) === 2 && pos(players[2]) === 2);
    check('nobody is paid by the close', await prisma.bitsTransaction.count({ where: { userId: { in: players.map(p => p.id) } } }) === 0);
    for (const [i, p] of players.entries()) {
      const claims = await burst(4, () => call(p, 'POST', '/api/rewards/stored'));
      check(`1 of 4 parallel claims pays (${p.username.slice(-2)})`, claims.filter(ok200).length === 1 && no500(claims), summary(claims));
      const rows = await prisma.bitsTransaction.findMany({ where: { userId: p.id, reason: 'league_reward' }, select: { amount: true } });
      const expected = LEAGUE_PARTICIPATION_BITS + leagueRewardFor(i === 0 ? 1 : 2);
      check(`paid once, ${expected} BITS (${p.username.slice(-2)})`, rows.length === 1 && rows[0].amount === expected, JSON.stringify(rows));
      const ledger = await ledgerMatches(p);
      check(`BITS history matches the balance (${p.username.slice(-2)})`, ledger.ok, ledger.detail);
    }
  } finally {
    await prisma.leagueRound.deleteMany({ where: { id: roundId } });
  }
}

async function testLeagueGithub() {
  console.log('\nDev League: who can field a lineup, and whose lineup repeats');
  // Rounds long gone: the market made here is not the one of a real round
  const now = new Date('2019-06-05T12:00:00Z');
  const [first, second] = ['2019-06-10', '2019-06-17'];
  const more = ['2019-06-24', '2019-07-01'];
  await prisma.leagueRound.deleteMany({ where: { id: { in: [first, second, ...more] } } });
  try {
    const cards = await prisma.card.findMany({ where: { removedAt: null, avatarUrl: { contains: 'avatars.githubusercontent.com/u/' } }, select: { id: true, avatarUrl: true }, orderBy: { id: 'asc' }, take: 40 });
    const linked = new Set((await prisma.account.findMany({ where: { provider: 'github' }, select: { providerAccountId: true } })).map(a => a.providerAccountId));
    const [me, ...others] = cards.filter(c => !linked.has(String(githubIdFromAvatar(c.avatarUrl)))).slice(0, 7);
    for (const id of [first, second]) {
      const startsAt = new Date(`${id}T00:00:00Z`);
      await prisma.leagueRound.create({ data: { id, startsAt, endsAt: new Date(startsAt.getTime() + 7 * 24 * 3600_000) } });
      await prisma.leaguePrice.createMany({ data: [me, ...others].map(c => ({ roundId: id, cardId: c.id, price: 2, form: 0 })) });
    }
    const [none, dev, swapped] = await Promise.all([makePlayer('gh1', 0), makePlayer('gh2', 0), makePlayer('gh3', 0)]);
    const without = others.slice(0, 5).map(c => c.id);
    const withMe = [me.id, ...without.slice(1)];
    const attempt = (p: Player, ids: string[]) => saveLineup(p.id, ids, ids[1], now).then(() => 'saved', (e: { code?: string; message: string }) => e.code ?? e.message);
    const link = (p: Player, githubId: string) => prisma.account.create({ data: { userId: p.id, type: 'oauth', provider: 'github', providerAccountId: githubId } });

    const http = await call(none, 'POST', '/api/league/lineup', { cardIds: without, captainId: without[0] });
    check('the route refuses a player without GitHub (403)', http.status === 403, summary([http]));
    check('without GitHub: refused', (await attempt(none, without)) === 'league.githubRequired');
    // No Signature card: recognised by the GitHub id alone
    await link(dev, String(githubIdFromAvatar(me.avatarUrl)));
    const self = await attempt(dev, withMe);
    check('fielding themself: refused', self === 'league.self', self);
    check('with GitHub, someone else: saved', (await attempt(dev, without)) === 'saved');
    // Holds the Signature of an account they swapped for another one
    await link(swapped, `cc${RUN}`);
    await prisma.userCard.create({ data: { userId: swapped.id, cardId: me.id, edition: 'signature' } });
    check('an older account of theirs: refused', (await attempt(swapped, withMe)) === 'league.self');

    // Lineups from before the rule
    await prisma.leagueLineup.createMany({ data: [[none, without], [swapped, withMe]].map(([p, ids]) => ({ roundId: first, userId: (p as Player).id, cardIds: ids as string[], captainId: (ids as string[])[1], cost: 10 })) });
    const round = { id: second, startsAt: new Date(`${second}T00:00:00Z`) };
    await copyLineups(round);
    const repeated = await prisma.leagueLineup.findMany({ where: { roundId: second }, select: { userId: true } });
    check('only the valid lineup repeats', repeated.length === 1 && repeated[0].userId === dev.id, `${repeated.length} repeated`);
    check('repeating again adds nothing', (await copyLineups(round)) === 0);

    // dev never opens the game: 2 repeats in all, then it stops, unless they visit
    const next = (id: string) => ({ id, startsAt: new Date(`${id}T00:00:00Z`) });
    const has = (id: string) => prisma.leagueLineup.count({ where: { roundId: id, userId: dev.id } });
    for (const id of more) await prisma.leagueRound.create({ data: { id, startsAt: next(id).startsAt, endsAt: new Date(next(id).startsAt.getTime() + 7 * 24 * 3600_000) } });
    await copyLineups(next(more[0]));
    await copyLineups(next(more[1]));
    check('without a visit it repeats twice and stops', await has(more[0]) === 1 && await has(more[1]) === 0);
    await noteLeagueVisit(dev.id, new Date(`${more[1]}T12:00:00Z`));
    await copyLineups(next(more[1]));
    check('a visit after the round started does not put it back', await has(more[1]) === 0);
    await noteLeagueVisit(dev.id, new Date(`${more[1]}T03:00:00Z`));
    await copyLineups(next(more[1]));
    check('a visit in time lets it go on', await has(more[1]) === 1);
  } finally {
    await prisma.leagueRound.deleteMany({ where: { id: { in: [first, second, ...more] } } });
  }
}

async function testStarterStep() {
  console.log('\nFirst steps: the starter pack step with a visitor\'s cards already in the account');
  const p = await makePlayer('st', 0);
  await prisma.user.update({ where: { id: p.id }, data: { hasSetupProfile: false } });
  await giveCards(p, 5, 60); // the free pack opened before signing up
  await call(p, 'POST', '/api/user/setup', { username: p.username });
  const claim = () => call(p, 'POST', '/api/onboarding', { action: 'claim', step: 'open-pack' });
  const early = await claim();
  check('can not be claimed before opening it', early.status === 400, summary([early]));
  const opened = await call(p, 'POST', '/api/inventory/open', { packId: 'open-source-heroes' });
  check('the starter pack opens', ok200(opened), summary([opened]));
  const claims = await burst(4, claim);
  check('then 1 of 4 parallel claims pays', claims.filter(ok200).length === 1 && no500(claims), summary(claims));
  const ledger = await ledgerMatches(p);
  check('BITS history matches the balance', ledger.ok, ledger.detail);
}

async function testStoredPrizes() {
  console.log('\nStored prizes: an absent player gets nothing until they claim');
  // A Sprint from before anyone here had a card: only the players made below take part
  const sprintId = 'daily:2019-06-05';
  await prisma.sprint.deleteMany({ where: { id: sprintId } });
  const theme = await prisma.sprint.findFirst({ where: { kind: 'daily' }, orderBy: { startsAt: 'desc' }, select: { theme: true } });
  const language = theme!.theme.replace(/^lang:/, '');
  const card = await prisma.card.findFirst({ where: { primaryLanguage: language }, select: { id: true } });
  const [winner, late] = await Promise.all([makePlayer('pa', 0), makePlayer('pb', 0)]);
  try {
    if (!card) { check(`a ${language} card exists`, false); return; }
    await prisma.userCard.create({ data: { userId: winner.id, cardId: card.id, createdAt: new Date('2019-01-01T00:00:00Z') } });
    await prisma.sprint.create({ data: { id: sprintId, kind: 'daily', theme: theme!.theme, startsAt: new Date('2019-06-05T00:00:00Z'), endsAt: new Date('2019-06-06T00:00:00Z') } });
    await Promise.all([1, 2, 3].map(() => closeDueSprints(new Date('2019-06-06T01:00:00Z'))));
    const row = await prisma.storedPrize.findMany({ where: { userId: winner.id } });
    check('3 parallel closes store one prize, for 7 days', row.length === 1 && row[0].expiresAt.toISOString() === '2019-06-13T12:00:00.000Z', `${row.length}`);
    check('the balance did not move', (await ledgerMatches(winner)).ok && await prisma.bitsTransaction.count({ where: { userId: winner.id } }) === 0);
    check('expired: not shown', (await getStoredPrizes(winner.id)).length === 0);
    const expired = await call(winner, 'POST', '/api/rewards/stored');
    check('expired: not paid', expired.status === 404, summary([expired]));
    await prisma.storedPrize.updateMany({ where: { userId: winner.id }, data: { expiresAt: new Date(Date.now() - 29 * 86_400_000) } });
    await purgeOldPrizes();
    check('kept for 30 days after expiring', await prisma.storedPrize.count({ where: { userId: winner.id } }) === 1);
    await prisma.storedPrize.updateMany({ where: { userId: winner.id }, data: { expiresAt: new Date(Date.now() - 31 * 86_400_000) } });
    await purgeOldPrizes();
    check('then forgotten', await prisma.storedPrize.count({ where: { userId: winner.id } }) === 0);

    // The saved team climbs while its owner is away; the same rise in their own battle is paid at once
    await withUserLock(late.id, tx => recordSeasonProgress(tx, late.id, 1250, true));
    const promoted = await getStoredPrizes(late.id);
    check('a promotion won while away waits', promoted.length > 0 && promoted.every(p => p.reason === 'rank_promotion') && await prisma.bitsTransaction.count({ where: { userId: late.id } }) === 0, `${promoted.length}`);
    await withUserLock(winner.id, tx => recordSeasonProgress(tx, winner.id, 1250));
    check('the same promotion in their own battle is paid at once', await prisma.bitsTransaction.count({ where: { userId: winner.id, reason: 'rank_promotion' } }) === promoted.length);

    // Storing and claiming at the same time: nothing lost, nothing twice
    await Promise.all([
      ...Array.from({ length: 6 }, (_, i) => withUserLock(late.id, tx => storePrize(tx, `cc${RUN}:${i % 3}`, late.id, 100, 'battle_reward', storedText('openChallengeDetail')))),
      ...Array.from({ length: 3 }, () => call(late, 'POST', '/api/rewards/stored')),
    ]);
    await call(late, 'POST', '/api/rewards/stored');
    const total = promoted.reduce((sum, p) => sum + p.amount, 0) + 300;
    const user = await prisma.user.findUnique({ where: { id: late.id }, select: { currency: true } });
    check('claims and new prizes at once add up', user?.currency === total && (await ledgerMatches(late)).ok, `${user?.currency} of ${total}`);
  } finally {
    await prisma.sprint.deleteMany({ where: { id: sprintId } });
  }
}

async function testLeagueGroupJoin() {
  console.log(`\nPrivate leagues: a player one short of the cap (${LEAGUE_GROUP_MAX_PER_PLAYER}) joins 3 leagues at once, one of them 3 times`);
  const [owner, p] = await Promise.all([makePlayer('go', 0), makePlayer('gp', 0)]);
  const code = () => Array.from(randomBytes(8), b => LEAGUE_GROUP_CODE_ALPHABET[b % LEAGUE_GROUP_CODE_ALPHABET.length]).join('');
  const groups = await Promise.all(Array.from({ length: LEAGUE_GROUP_MAX_PER_PLAYER + 2 }, (_, i) => prisma.leagueGroup.create({
    data: { name: `cc ${RUN} ${i}`, code: code(), ownerId: owner.id, firstRoundId: '2026-10-19', members: { create: { userId: owner.id } } },
    select: { id: true, code: true },
  })));
  const already = groups.slice(0, LEAGUE_GROUP_MAX_PER_PLAYER - 1);
  await prisma.leagueGroupMember.createMany({ data: already.map(g => ({ groupId: g.id, userId: p.id })) });
  const open = groups.slice(LEAGUE_GROUP_MAX_PER_PLAYER - 1).map(g => g.code);
  const codes = [open[0], open[1], open[2], open[0], open[0]];
  const results = await burst(codes.length, i => call(p, 'POST', '/api/league/groups/join', { code: codes[i] }));
  check('exactly 1 join goes through', results.filter(ok200).length === 1, summary(results));
  const count = await prisma.leagueGroupMember.count({ where: { userId: p.id } });
  check(`member of exactly ${LEAGUE_GROUP_MAX_PER_PLAYER} leagues`, count === LEAGUE_GROUP_MAX_PER_PLAYER, `${count}`);
  check('no server errors', no500(results));
}

async function testMeasurement() {
  console.log('\nMeasurement: a visitor who signs up, plays and then asks to be forgotten');
  const send = (cookie: string, method: string, body?: unknown, extra: Record<string, string> = {}) => fetch(BASE_URL + '/api/events', {
    method, headers: { cookie, 'content-type': 'application/json', ...extra }, body: body === undefined ? undefined : JSON.stringify(body),
  });
  const visit = { name: 'landing_view', props: { page: 'try', src: 'reddit' } };
  const cookiesOf = (res: Response) => res.headers.getSetCookie().map(c => c.split(';')[0]);
  /** Events are saved after the answer. */
  const eventsOf = async (where: { anonId: string } | { userId: string }, atLeast: number) => {
    for (let i = 0; ; i++) {
      const rows = await prisma.productEvent.findMany({ where, orderBy: { createdAt: 'asc' } });
      if (rows.length >= atLeast || i === 20) return rows;
      await new Promise(r => setTimeout(r, 250));
    }
  };

  const before = await prisma.productEvent.count();
  for (const header of ['sec-gpc', 'dnt']) check(`${header}: no id is given`, cookiesOf(await send('', 'POST', visit, { [header]: '1' })).length === 0);
  check('opted out: no id is given', cookiesOf(await send('gg_no_measure=1', 'POST', visit)).length === 0);
  check('an unknown event gets no id', cookiesOf(await send('', 'POST', { name: 'battle_finished', props: { mode: 'OPEN', won: true } })).length === 0);

  check('another site can not send events', cookiesOf(await send('', 'POST', visit, { 'sec-fetch-site': 'cross-site' })).length === 0);
  check('an action from nobody is not a new person', cookiesOf(await send('', 'POST', { name: 'share_clicked', props: { kind: 'daily', channel: 'copy' } })).length === 0);

  const anonCookie = cookiesOf(await send('', 'POST', visit)).find(c => c.startsWith('gg_anon='))!;
  const anonId = anonCookie.split('=')[1];
  visitors.push(anonId);
  await Promise.all(Array.from({ length: 5 }, () => send(anonCookie, 'POST', visit)));
  await new Promise(r => setTimeout(r, 1500));
  const visits = await eventsOf({ anonId }, 1);
  check('6 visits to one page in a day count once', visits.length === 1 && visits[0].userId === null, `${visits.length}`);
  check('nothing else was saved', await prisma.productEvent.count() === before + 1);

  const player = await makePlayer('msr', 0);
  await prisma.user.update({ where: { id: player.id }, data: { hasSetupProfile: false } });
  const both = { ...player, cookie: `${player.cookie}; ${anonCookie}` };
  const setup = await call(both, 'POST', '/api/user/setup', { username: player.username });
  check('signs up', ok200(setup), summary([setup]));
  const cardIds = await giveCards(player, 3, 40);
  const battle = await call(both, 'POST', '/api/battle', { cardIds, leagueMode: 'OPEN' });
  check('fights', ok200(battle), summary([battle]));
  const mine = await eventsOf({ userId: player.id }, 3);
  check('visit, sign-up and battle belong to the account', mine.map(e => e.name).sort().join() === 'battle_finished,landing_view,signup_completed', mine.map(e => e.name).join());

  // Another device: visits first, then signs in there
  const phoneCookie = cookiesOf(await send('', 'POST', visit)).find(c => c.startsWith('gg_anon='))!;
  const phoneAnon = phoneCookie.split('=')[1];
  visitors.push(phoneAnon);
  await eventsOf({ anonId: phoneAnon }, 1);
  const session = { name: 'session_start', props: { device: 'phone', locale: 'en' } };
  await send(both.cookie, 'POST', session); // the computer was first today
  await eventsOf({ userId: player.id }, 4);
  await send(`${player.cookie}; ${phoneCookie}`, 'POST', session);
  check('the other device joins the account too', (await eventsOf({ userId: player.id }, 5)).some(e => e.anonId === phoneAnon));

  const off = await send(both.cookie, 'DELETE');
  check('turning it off remembers the choice', off.status === 204 && cookiesOf(off).includes('gg_no_measure=1'));
  check('and erases what was measured', await prisma.productEvent.count({ where: { OR: [{ anonId }, { anonId: phoneAnon }, { userId: player.id }] } }) === 0);
  await send(`${player.cookie}; ${phoneCookie}`, 'POST', session);
  await new Promise(r => setTimeout(r, 1500));
  check('the choice follows the account to the other device', await prisma.productEvent.count({ where: { userId: player.id } }) === 0);
  await send(player.cookie, 'PUT');
  await send(player.cookie, 'POST', session);
  check('and can be undone', (await eventsOf({ userId: player.id }, 1)).length === 1);

  await prisma.productEvent.create({ data: { id: `cc${RUN}`, name: 'pack_opened', userId: player.id } });
  await prisma.userCard.deleteMany({ where: { userId: player.id } });
  await prisma.battle.deleteMany({ where: { challengerId: player.id } });
  await prisma.userMission.deleteMany({ where: { userId: player.id } });
  await prisma.user.delete({ where: { id: player.id } });
  check('deleting the account deletes its events', await prisma.productEvent.count({ where: { id: `cc${RUN}` } }) === 0);
}

// ---------------------------------------------------------------- main

async function main() {
  guard();
  const ping = await fetch(BASE_URL + '/api/store/packs').catch(() => null);
  if (!ping?.ok) throw new Error(`No server answering at ${BASE_URL} (start it with npm run dev -- -p 3005).`);
  console.log(`Concurrency tests against ${BASE_URL} (run ${RUN})`);
  try {
    await testPurchase();
    await testOpen();
    await testDaily();
    await testChallengeCreation();
    await testChallengeAccept();
    await testGiftSameCard();
    await testGiftCross();
    await testTradeAccept();
    await testTradeVersusGift();
    await testLeagueClose();
    await testLeagueGithub();
    await testStoredPrizes();
    await testStarterStep();
    await testLeagueGroupJoin();
    await testTeamMissions();
    await testChallengeMissions();
    await testMeasurement();
  } finally {
    await cleanup();
    await prisma.$disconnect();
  }
  console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
  if (failures) process.exitCode = 1;
}

main().catch(err => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
