import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { current, validate, save, backup, backups, restore, init, source, target } from './store.mjs';
import { queue, gate, blocked, prompt } from './model.mjs';
import { simulate, packs } from './lab.mjs';

const root = process.cwd();
const copy = () => {
  const { plan, records } = current();
  return { plan, records };
};
test('transaction, CLI, conflict, import, rollback and restart', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'center-'));
  try {
    for (const file of [source, target, 'scripts/roadmap.mjs']) fs.cpSync(file, path.join(tmp, file));
    process.chdir(tmp);
    const original = init(),
      name = backup(),
      a = copy(),
      other = copy();
    const next = queue(a.plan)[0];
    next.title = 'TEST ONLY';
    save(original.revision, a);
    assert.match(fs.readFileSync(target, 'utf8'), /TEST ONLY/);
    assert.throws(() => save(original.revision, other), /Conflito/);
    const cli = (...args) =>
      execFileSync(
        process.execPath,
        ['--import', import.meta.resolve('tsx'), path.join(root, 'tools/dev-center/index.mjs'), ...args],
        { encoding: 'utf8' },
      );
    assert.match(cli('next'), /TEST ONLY/);
    cli('note', next.id, 'Evidence');
    assert.equal(current().records[0].notes, 'Evidence');
    save(current().revision, restore(name), 'restore');
    // Saving stamps the current day, so only that field may differ from the original.
    const restored = { ...original.plan, updatedAt: current().plan.updatedAt };
    assert.deepEqual(current().plan, restored);
    assert.ok(backups().length >= 4);
    const before = [source, target, 'docs/private/central/records.json'].map((p) =>
      fs.readFileSync(p, 'utf8'),
    );
    const after = ['{', ...before.slice(1)];
    fs.writeFileSync('docs/private/central/pending.json', JSON.stringify({ before, after }));
    fs.writeFileSync(source, '{');
    assert.deepEqual(init().plan, restored);
    assert.throws(() => restore('../foo'));
  } finally {
    process.chdir(root);
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
test('reject invalid fields, duplicate ids, cycles and missing references', () => {
  for (const change of [
    (t) => t.push(t[0]),
    (t) => (t[0].status = 'UNKNOWN'),
    (t) => (t[0].deps = [t[0].id]),
    (t) => (t[1].deps = ['GG-XXX-999']),
    (t) => (t[0].acceptance = []),
  ]) {
    const d = copy();
    change(d.plan.tasks);
    assert.throws(() => validate(d));
  }
});
test('roadmap policy, prompt, F5 thresholds', () => {
  const { plan } = copy(),
    t = queue(plan)[0];
  assert.ok(prompt(plan, t).includes(t.acceptance[0]));
  const launch = plan.tasks.find((x) => x.id === 'GG-GROWTH-004');
  const later = { phase: 'F6', deps: [] };
  launch.status = 'DONE';
  launch.verdict = 'PARAR';
  assert.deepEqual(blocked(plan, later), ['F5']);
  launch.verdict = 'SEGUIR';
  assert.deepEqual(blocked(plan, later), []);
  assert.ok(
    blocked(plan, { phase: 'F1', decision: 'D-01', deps: [] }).includes('D-01') ||
      plan.decisions.find((d) => d.id === 'D-01').status === 'APROVADA',
  );
  for (const [n, d1, d7, result] of [
    [99, 30, 10, 'Amostra insuficiente'],
    [100, 9, 7, 'Parar'],
    [100, 10, 7, 'Iterar uma vez'],
    [100, 20, 5, 'Iterar uma vez'],
    [100, 20, 6, 'Seguir'],
  ])
    assert.equal(gate({ n, d1, d7 })['Leitura preliminar'], result);
  assert.throws(() => gate({ n: 2, d1: 3, d7: 0 }));
});
test('seeded combat and paired control', () => {
  const params = {
    n: 80,
    seed: 12,
    a: 'Rare',
    b: 'Legendary',
    la: 'Neutral',
    lb: 'Neutral',
    ta: 0,
    tb: 0,
    boost: 0,
  };
  const battle = () => simulate({ mode: 'battle', params });
  const r = battle();
  assert.deepEqual(r, battle());
  assert.equal(r['Vitórias A'] + r['Vitórias B'], 80);
  assert.equal(r['A contra B neutra'], r['A · IC Wilson 95%']);
  params.n = 100001;
  assert.throws(battle);
});
test('pack guarantees, exception, deterministic draws, real stats', () => {
  for (const p of packs) {
    const run = () => simulate({ mode: 'packs', params: { id: p.id, n: 30, pity: 29, seed: 44 } });
    const r = run();
    assert.deepEqual(run(), r);
    assert.equal(r['Packs com lendária'] > 0, !p.allCommon);
    assert.equal(
      Object.entries(r)
        .filter(([k]) => k.includes('cartas /'))
        .reduce((s, [, v]) => s + parseInt(v), 0),
      30 * p.cardCount,
    );
  }
  assert.equal(
    simulate({
      mode: 'card',
      params: {
        followers: 5000,
        totalStars: 0,
        totalForks: 0,
        publicGists: 0,
        publicRepos: 3,
        accountAgeYears: 2,
      },
    }).Final,
    'Legendary',
  );
});
