import { test } from 'node:test';
import assert from 'node:assert';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  FAILURE_MAX_PER_HOUR, FAILURE_REPEAT_HOURS, RESERVE_ALERT_BELOW,
  cronFailureText, describeError, failureAlerter, reserveAlertText, routeFailureText,
} from './failureAlert';

const HOUR = 3_600_000;
const NOW = Date.UTC(2026, 11, 24, 3);
const always = async () => true;

test('an alert has the route and the kind of error, never the message', () => {
  const err = Object.assign(new Error('Unique constraint on ana@example.com'), { name: 'PrismaClientKnownRequestError', code: 'P2002' });
  const text = routeFailureText('POST /api/inventory/open', 500, err);
  assert.match(text, /POST \/api\/inventory\/open/);
  assert.match(text, /PrismaClientKnownRequestError P2002/);
  assert.ok(!text.includes('ana'));
});

test('anything that is not a plain name is left out of the description', () => {
  assert.strictEqual(describeError(Object.assign(new Error('x'), { name: 'ana@example.com', code: 'a b' })), 'erro desconhecido');
  assert.strictEqual(describeError('ana@example.com'), 'erro desconhecido');
  assert.strictEqual(describeError(null), 'erro desconhecido');
  assert.strictEqual(describeError(new TypeError('x')), 'TypeError');
  assert.strictEqual(describeError({ name: 'PrismaClientInitializationError', errorCode: 'P1001' }), 'PrismaClientInitializationError P1001');
  assert.strictEqual(describeError({ name: 'AxiosError', code: 'ERR_BAD_REQUEST', response: { status: 401, data: 'ana' } }), 'AxiosError ERR_BAD_REQUEST HTTP 401');
});

test('parallel failures of one route are told once, and again after the window', async () => {
  const sent: string[] = [];
  const tell = failureAlerter(always, async t => sent.push(t));
  await Promise.all(Array.from({ length: 20 }, () => tell('open', 'packs', NOW)));
  assert.deepStrictEqual(sent, ['packs']);
  await tell('open', 'packs', NOW + FAILURE_REPEAT_HOURS * HOUR - 1);
  assert.strictEqual(sent.length, 1);
  await tell('open', 'packs', NOW + FAILURE_REPEAT_HOURS * HOUR);
  assert.strictEqual(sent.length, 2);
});

test('when everything breaks, one server sends a handful of messages and stops asking the database', async () => {
  let sent = 0;
  let asked = 0;
  const tell = failureAlerter(async () => { asked++; return true; }, async () => { sent++; });
  for (let i = 0; i < 50; i++) await tell(`route ${i}`, 'x', NOW);
  assert.strictEqual(sent, FAILURE_MAX_PER_HOUR);
  assert.strictEqual(asked, FAILURE_MAX_PER_HOUR * 2);
  assert.strictEqual(await tell('route 99', 'x', NOW + HOUR), true);
});

test('a failure another server already told is not repeated', async () => {
  let sent = 0;
  const tell = failureAlerter(async key => key !== 'alert:open', async () => { sent++; });
  assert.strictEqual(await tell('open', 'x', NOW), false);
  assert.strictEqual(await tell('buy', 'x', NOW), true);
  assert.strictEqual(sent, 1);
});

test('the daily maintenance lists every step that failed', () => {
  assert.match(cronFailureText([{ step: 'Sprints', error: 'Error' }]), /em 1 etapa\.[\s\S]*\n- Sprints: Error$/);
  assert.match(cronFailureText([{ step: 'Sprints', error: 'Error' }, { step: 'Liga Dev', error: 'TypeError' }]), /em 2 etapas\./);
});

test('the reserve is only reported when nearly empty', () => {
  assert.strictEqual(reserveAlertText(RESERVE_ALERT_BELOW), null);
  assert.match(reserveAlertText(0)!, /0 sorteios/);
});

test('every route tells its failures, under its own name', () => {
  const api = join(process.cwd(), 'src/app/api');
  const files = readdirSync(api, { recursive: true, encoding: 'utf8' }).map(f => f.replaceAll('\\', '/')).filter(f => f.endsWith('route.ts'));
  assert.ok(files.length > 40);
  let named = 0;
  for (const file of files) {
    const source = readFileSync(join(api, file), 'utf8');
    const path = `/api/${file.replace(/\/route\.ts$/, '')}`;
    if (path !== '/api/cron/rebuild-fallback-pool') assert.ok(!source.includes('console.error('), `${file}: use routeError, or the owner never hears about it`);
    for (const part of source.split(/^(?=export (?:async function|const) (?:GET|POST|PUT|PATCH|DELETE)\b)/m)) {
      const method = /^export (?:async function|const) (\w+)/.exec(part)?.[1];
      for (const call of part.matchAll(/routeError\(\w+, '[\w.]+', '([^']*)'/g)) {
        assert.strictEqual(call[1], `${method} ${path}`, file);
        named++;
      }
    }
  }
  assert.ok(named > 40);
});
