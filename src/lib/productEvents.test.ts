import { test } from 'node:test';
import assert from 'node:assert';
import { ACTION_EVENTS, ACTION_REASONS, measureDay, onceKey, publicPage, visitSource } from './productEvents';
import { parseEvent } from './productEventSchemas';
import { MIN_FOR_PERCENT, computePanel as compute, panelText, shareText, weekStart, wilson, type MetricRows } from './productMetrics';

const TODAY = '2026-12-24'; // Thursday; its week starts on 21/12
type Rows = Omit<MetricRows, 'firsts'> & { firsts?: MetricRows['firsts'] };
const none: Rows = { events: [], actions: [], bitsRows: [], accounts: [], links: [] };
const ev = (person: string, day: string, name: string, src: string | null = null, count = 1, hour = '12') => ({ person, day, name, src, count, firstAt: `${day}T${hour}:00` });
/** `firsts` comes from the rows themselves unless something happened before them (the smallest day wins in the panel). */
const computePanel = (rows: Rows, today: string, weeks: number, excluded?: ReadonlySet<string>) => compute({
  ...rows,
  firsts: [
    ...(rows.firsts ?? []),
    ...rows.actions.map(a => ({ ...a, kind: 'action' as const })),
    ...rows.events.flatMap(({ person, day, name }): MetricRows['firsts'] => (ACTION_EVENTS as string[]).includes(name) ? [{ person, day, kind: 'action' as const }] : name === 'landing_view' || name === 'session_start' ? [{ person, day, kind: 'visit' as const }] : []),
  ],
}, today, weeks, excluded);

test('an automatic payment never counts as an action', () => {
  for (const reason of ['sprint_reward', 'league_reward', 'season_reward', 'mission', 'battle_reward', 'level_up', 'achievement', 'referral', 'challenge_payout', 'challenge_refund', 'league_refund', 'card_trade', 'opening_balance', 'starting_bits'] as const) {
    assert.ok(!ACTION_REASONS.includes(reason), reason);
  }
  const panel = computePanel({ ...none, bitsRows: [{ person: 'u:idle' }, { person: 'u:player' }], accounts: [{ person: 'u:idle', day: '2026-03-10' }, { person: 'u:player', day: '2026-03-10' }], actions: [{ person: 'u:player', day: '2026-12-22' }] }, TODAY, 2);
  assert.strictEqual(panel.weeks[1].active, 1);
  assert.strictEqual(panel.onlyPaid, 1);
});

test('opening a page is a visit, not an action', () => {
  assert.deepStrictEqual([...ACTION_EVENTS].sort(), ['battle_finished', 'daily_finished', 'guest_pack_opened', 'pack_opened', 'prize_claimed', 'share_clicked']);
  const panel = computePanel({ ...none, events: [ev('a:1', '2026-12-21', 'session_start'), ev('a:1', '2026-12-22', 'landing_view', 'x')] }, TODAY, 1);
  assert.strictEqual(panel.weeks[0].active, 0);
  assert.strictEqual(panel.funnel.visited, 1);
  assert.strictEqual(panel.funnel.cameBack, 0);
});

test('D1 and D7 count exact days, and only people who had time to come back', () => {
  const panel = computePanel({
    ...none,
    accounts: [{ person: 'u:a', day: '2026-12-07' }, { person: 'u:b', day: '2026-12-08' }, { person: 'u:c', day: '2026-12-23' }, { person: 'u:old', day: '2026-03-01' }],
    actions: [
      { person: 'u:a', day: '2026-12-07' }, { person: 'u:a', day: '2026-12-08' }, { person: 'u:a', day: '2026-12-14' },
      { person: 'u:b', day: '2026-12-08' }, { person: 'u:b', day: '2026-12-19' },
      { person: 'u:c', day: '2026-12-23' }, // its day 1 is today, which isn't over
      { person: 'u:old', day: '2026-12-08' }, // back, but not new
    ],
  }, TODAY, 3);
  const [w1, , w3] = panel.weeks;
  assert.strictEqual(w1.start, '2026-12-07');
  assert.deepStrictEqual([w1.active, w1.newcomers], [3, 2]);
  assert.deepStrictEqual(w1.d1, { hits: 1, base: 2 });
  assert.deepStrictEqual(w1.d7, { hits: 1, base: 2 });
  assert.deepStrictEqual(w1.d7OrLater, { hits: 2, base: 2 });
  assert.deepStrictEqual([w3.newcomers, w3.d1], [1, { hits: 0, base: 0 }]);
});

test('an account that first acts days later did not come back: it started', () => {
  const accounts = Array.from({ length: 10 }, (_, i) => ({ person: `u:${i}`, day: '2026-12-14' }));
  const { weeks: [w] } = computePanel({ ...none, accounts, actions: [{ person: 'u:0', day: '2026-12-15' }] }, TODAY, 2);
  assert.deepStrictEqual([w.newcomers, w.d1], [1, { hits: 0, base: 1 }]);
});

test('a regular is not new because the panel starts later than they did', () => {
  const days = Array.from({ length: 20 }, (_, i) => `2026-12-${String(i + 4).padStart(2, '0')}`);
  const rows = { ...none, events: days.flatMap(d => [ev('a:fan', d, 'landing_view', 'x'), ev('a:fan', d, 'daily_finished')]) };
  const wide = computePanel(rows, TODAY, 4);
  const narrow = computePanel({ ...rows, events: rows.events.filter(e => e.day >= '2026-12-14'), firsts: [{ person: 'a:fan', kind: 'action', day: '2026-12-04' }, { person: 'a:fan', kind: 'visit', day: '2026-12-04' }] }, TODAY, 2);
  assert.deepStrictEqual(narrow.weeks, wide.weeks.slice(2));
  assert.deepStrictEqual([narrow.weeks[0].newcomers, narrow.weeks[0].active, narrow.funnel.visited], [0, 1, 0]);
});

test('the first arrival of the day decides the source, in any row order', () => {
  const visits = Array.from({ length: 5 }, (_, i) => [ev(`a:${i}`, '2026-12-21', 'landing_view', 'direct', 1, '20'), ev(`a:${i}`, '2026-12-21', 'landing_view', 'reddit', 1, '09')]).flat();
  for (const events of [visits, [...visits].reverse()]) assert.deepStrictEqual(computePanel({ ...none, events }, TODAY, 1).sources, [{ src: 'reddit', people: 5 }]);
});

test('a visitor who creates an account is one person, from the first visit on', () => {
  const panel = computePanel({
    ...none,
    events: [ev('a:v', '2026-12-21', 'landing_view', 'reddit'), ev('a:v', '2026-12-21', 'guest_pack_opened'), ev('u:n', '2026-12-22', 'signup_completed'), ev('u:n', '2026-12-22', 'battle_finished', null, 3), ev('u:n', '2026-12-22', 'share_clicked', null, 2)],
    accounts: [{ person: 'u:n', day: '2026-12-22' }],
    links: [{ anon: 'a:v', user: 'u:n' }],
  }, TODAY, 1);
  assert.deepStrictEqual(panel.funnel, { visited: 1, acted: 1, signedUp: 1, battled: 1, shared: 1, cameBack: 1 });
  assert.deepStrictEqual([panel.weeks[0].newcomers, panel.weeks[0].d1, panel.weeks[0].shares], [1, { hits: 1, base: 1 }, 2]);
});

test('people the owner knows can be left out', () => {
  const rows = { ...none, accounts: [{ person: 'u:friend', day: '2026-12-21' }], actions: [{ person: 'u:friend', day: '2026-12-21' }] };
  assert.strictEqual(computePanel(rows, TODAY, 1).weeks[0].active, 1);
  assert.strictEqual(computePanel(rows, TODAY, 1, new Set(['u:friend'])).weeks[0].active, 0);
});

test('small groups are never shown on their own', () => {
  const visits = (src: string, n: number) => Array.from({ length: n }, (_, i) => ev(`a:${src}${i}`, '2026-12-21', 'landing_view', src));
  const panel = computePanel({ ...none, events: [...visits('reddit', 5), ...visits('x', 4), ...visits('github', 2)] }, TODAY, 1);
  assert.deepStrictEqual(panel.sources, [{ src: 'reddit', people: 5 }]);
  assert.strictEqual(panel.smallSources, 6);
  assert.ok(!/ x +4/.test(panelText(panel)));
});

test('a rate only appears with enough people, and with its margin', () => {
  assert.strictEqual(shareText({ hits: 3, base: 20 }), '3 de 20');
  assert.strictEqual(shareText({ hits: 0, base: 0 }), '-');
  assert.strictEqual(shareText({ hits: 20, base: 100 }), '20 de 100 (20%, entre 13 e 29%)');
  assert.ok(MIN_FOR_PERCENT >= 50);
  assert.deepStrictEqual(wilson({ hits: 0, base: 0 }), [0, 1]);
});

test('days turn at midnight in Brazil and weeks start on Monday', () => {
  assert.strictEqual(measureDay(new Date('2026-12-24T02:59:00Z')), '2026-12-23');
  assert.strictEqual(measureDay(new Date('2026-12-24T03:00:00Z')), '2026-12-24');
  assert.deepStrictEqual(['2026-12-21', '2026-12-24', '2026-12-27'].map(weekStart), ['2026-12-21', '2026-12-21', '2026-12-21']);
});

test('only known events with known properties are accepted', () => {
  assert.ok(parseEvent('landing_view', { page: 'try', src: 'x' }, true));
  assert.strictEqual(parseEvent('landing_view', { page: '/card/ana', src: 'x' }, true), null);
  assert.strictEqual(parseEvent('landing_view', { page: 'try', src: 'x', email: 'ana@example.com' }, true), null);
  assert.strictEqual(parseEvent('toString', {}, true), null);
  assert.strictEqual(parseEvent('daily_finished', { challenge: 'ana-example', solved: true, attempts: 1 }, true), null);
  assert.ok(parseEvent('daily_finished', { challenge: 'curl-8a6c04', solved: true, attempts: 1 }, true));
});

test('a browser cannot claim what only the server knows', () => {
  for (const [name, props] of [['battle_finished', { mode: 'OPEN', won: true }], ['signup_completed', { provider: 'github' }], ['pack_opened', { pack: 'mystery-box' }], ['guest_pack_opened', {}], ['blocked', { scope: 'x' }]] as const) {
    assert.strictEqual(parseEvent(name, props, true), null, name);
    assert.ok(parseEvent(name, props), name);
  }
});

test('visits count once a day, a challenge once, battles every time', () => {
  const at = new Date('2026-12-24T12:00:00Z');
  assert.strictEqual(onceKey('session_start', {}, at), '2026-12-24');
  assert.strictEqual(onceKey('landing_view', { page: 'try' }, at), '2026-12-24:try');
  assert.strictEqual(onceKey('daily_finished', { challenge: 'curl-8a6c04' }, at), 'curl-8a6c04');
  assert.strictEqual(onceKey('battle_finished', {}, at), null);
});

test('pages and sources lose what identifies someone', () => {
  assert.deepStrictEqual(['/', '/card/ana', '/u/ana', '/replay/123', '/lab/daily-repo', '/constructor', '/whatever/ana'].map(publicPage), ['home', 'card', 'player', 'replay', 'daily', 'other', 'other']);
  const from = (ref: string, invited = false) => visitSource(ref, 'git-gacha.vercel.app', invited);
  assert.deepStrictEqual([from(''), from('https://t.co/abc'), from('https://www.google.com.br/'), from('https://old.reddit.com/r/x'), from('https://git-gacha.vercel.app/wiki'), from('https://notgithub.com/'), from('https://github.com/ana', true)],
    ['direct', 'x', 'search', 'reddit', 'internal', 'other', 'invite']);
});
