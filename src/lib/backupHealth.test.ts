import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BACKUP_MAX_AGE_HOURS, backupAlert, backupHealth, checkBackup, type BackupArtifact } from './backupHealth';

const NOW = Date.parse('2026-12-24T06:00:00Z');
const backup = (hoursAgo: number, over: Partial<BackupArtifact> = {}): BackupArtifact => ({
  name: 'gitgacha-2026-12-23T1407Z.sql.gz.age', size_in_bytes: 700_000, created_at: new Date(NOW - hoursAgo * 3_600_000).toISOString(), expired: false, ...over,
});

test('the newest backup decides, in any order', () => {
  assert.deepEqual(backupHealth([backup(70), backup(16), backup(40)], NOW), { state: 'ok', ageHours: 16 });
  assert.deepEqual(backupHealth([backup(BACKUP_MAX_AGE_HOURS)], NOW).state, 'ok');
  assert.deepEqual(backupHealth([backup(BACKUP_MAX_AGE_HOURS + 1)], NOW), { state: 'late', ageHours: 49 });
});

test('expired, empty and unrelated files are not backups', () => {
  assert.deepEqual(backupHealth([backup(1, { expired: true }), backup(1, { size_in_bytes: 0 }), backup(1, { name: 'coverage' })], NOW), { state: 'missing' });
  assert.deepEqual(backupHealth([], NOW), { state: 'missing' });
});

test('only a late or missing backup is worth a message', () => {
  assert.equal(backupAlert({ state: 'ok', ageHours: 16 }), null);
  assert.equal(backupAlert({ state: 'unknown' }), null);
  assert.match(backupAlert({ state: 'late', ageHours: 60 })!, /60 horas/);
  assert.match(backupAlert({ state: 'missing' })!, /nenhum backup/);
});

test('the daily check warns once when it should, and survives GitHub and the webhook being down', async t => {
  const env = process.env.ALERT_WEBHOOK_URL;
  const realFetch = globalThis.fetch;
  t.mock.method(console, 'error', () => {});
  t.after(() => { globalThis.fetch = realFetch; if (env === undefined) delete process.env.ALERT_WEBHOOK_URL; else process.env.ALERT_WEBHOOK_URL = env; });
  process.env.ALERT_WEBHOOK_URL = 'https://discord.test/hook';

  let sent: string[] = [];
  const stub = (artifacts: BackupArtifact[] | null, hook: () => Response) => {
    sent = [];
    globalThis.fetch = (async (url: string, init?: RequestInit) => {
      if (String(url).includes('api.github.com')) return artifacts ? Response.json({ artifacts }) : new Response('', { status: 503 });
      sent.push(JSON.parse(String(init?.body)).content);
      return hook();
    }) as typeof fetch;
  };

  stub([backup(16)], () => new Response(null, { status: 204 }));
  assert.equal((await checkBackup(NOW)).state, 'ok');
  assert.equal(sent.length, 0);

  stub([backup(60)], () => new Response(null, { status: 204 }));
  assert.equal((await checkBackup(NOW)).state, 'late');
  assert.equal(sent.length, 1);

  stub(null, () => new Response(null, { status: 204 }));
  assert.equal((await checkBackup(NOW)).state, 'unknown');
  assert.equal(sent.length, 0);

  stub([], () => { throw new TypeError('fetch failed'); });
  assert.equal((await checkBackup(NOW)).state, 'missing');
});
