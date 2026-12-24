import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { PRIZE_DAYS, prizeExpiry, prizeLastDay, prizeTotal } from './storedPrizes';

test('a prize waits at least PRIZE_DAYS, and the day shown is good until its end anywhere', () => {
  assert.strictEqual(PRIZE_DAYS, 7);
  for (const from of ['2026-12-24T00:00:00Z', '2026-12-24T06:00:00Z', '2026-12-24T12:00:00Z', '2026-12-24T12:00:01Z', '2026-12-24T23:59:59Z']) {
    const expires = prizeExpiry(new Date(from));
    const waits = (expires.getTime() - Date.parse(from)) / 86_400_000;
    assert.ok(waits >= 7 && waits < 8, `${from}: ${waits}`);
    assert.strictEqual(expires.getUTCHours(), 12);
  }
  // Stored by the 06:00 UTC cron: "until December 30", and it holds until noon UTC of the 31st
  const expires = prizeExpiry(new Date('2026-12-24T06:00:00Z')).toISOString();
  assert.strictEqual(expires, '2026-12-31T12:00:00.000Z');
  assert.strictEqual(prizeLastDay(expires, 'en'), 'December 30');
  assert.strictEqual(prizeTotal([{ amount: 1000 }, { amount: 200 }]), 1200);
  assert.strictEqual(prizeTotal([]), 0);
});

test('closing a competition never touches a balance: prizes are stored, not paid', () => {
  const paid = (file: string, from: string) => {
    const source = readFileSync(`src/lib/${file}`, 'utf8');
    const start = source.indexOf(from);
    assert.ok(start >= 0, `${file}: ${from}`);
    return source.slice(start, source.indexOf('\nexport ', start + 10));
  };
  for (const [file, from] of [['sprintService.ts', 'export async function closeDueSprints'], ['leagueService.ts', 'export async function closeRound'], ['seasonService.ts', 'export async function closeDueSeasons']]) {
    const body = paid(file, from);
    assert.ok(body.includes('storePrize('), file);
    assert.ok(!body.includes('addBits('), file);
  }
  const defender = readFileSync('src/lib/battleService.ts', 'utf8').split("afterBattle('Defender'")[1].split('}));')[0];
  assert.ok(defender.includes('storePrize(') && !defender.includes('addBits('));
});
