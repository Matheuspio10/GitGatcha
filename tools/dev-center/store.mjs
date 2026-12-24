import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { randomUUID, createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { z } from 'zod';

export const source = 'docs/planning/roadmap.json',
  target = 'docs/GIT_GACHA_MASTER_ROADMAP.md';
const dir = 'docs/private/central',
  ledger = dir + '/records.json',
  pending = dir + '/pending.json';
const script = path.resolve('scripts/roadmap.mjs');
const read = (p) => fs.readFileSync(p, 'utf8');
const json = (o) => JSON.stringify(o, null, 2) + '\n';
const line = z.string().trim().min(1).max(20000);
const list = z.array(line);
const task = z.strictObject({
  id: line,
  phase: line,
  priority: line,
  status: line,
  type: line,
  size: line,
  horizon: line,
  order: z.number().int().positive().nullable(),
  title: line,
  owner: line,
  deps: list,
  files: list,
  cost: z.string(),
  risk: z.string(),
  metric: z.string(),
  why: line,
  player: z.string(),
  solution: line,
  tests: z.string(),
  acceptance: list.min(1),
  deadline: z.iso.date().optional(),
  alternatives: z.string().optional(),
  decision: line.optional(),
  evidence: line.optional(),
  verdict: z.enum(['SEGUIR', 'ITERAR', 'PARAR']).optional(),
});
const dict = z.record(z.string(), line);
const plan = z.strictObject({
  $comment: line,
  version: z.literal(1),
  updatedAt: z.iso.date(),
  sizes: dict,
  priorities: dict,
  horizons: dict,
  phases: z
    .array(z.strictObject({ id: line.regex(/^F\d+$/), name: line, goal: line, why: line, status: line }))
    .min(1),
  decisions: z.array(
    z.strictObject({
      id: line.regex(/^D-\d+$/),
      topic: line,
      options: line,
      recommendation: line,
      status: z.enum(['PENDENTE', 'APROVADA', 'REJEITADA', 'ADIADA']),
      answer: z.string().nullable(),
    }),
  ),
  tasks: z.array(task).min(1),
});
const record = z.strictObject({
  id: line,
  kind: line,
  title: line,
  date: z.iso.date(),
  status: line,
  notes: z.string().max(60000),
  link: z.string(),
  data: z.record(z.string(), z.union([z.number(), z.string()])).optional(),
});
const schema = z.strictObject({ plan, records: z.array(record) });
export function validate(input) {
  const state = schema.parse(input);
  for (const group of [state.records, state.plan.phases, state.plan.decisions, state.plan.tasks]) {
    if (new Set(group.map((x) => x.id)).size !== group.length) throw Error('ID duplicado');
  }
  for (const t of state.plan.tasks) {
    for (const k of ['priority', 'size', 'horizon'])
      if (!Object.hasOwn(state.plan[k === 'priority' ? 'priorities' : k + 's'], t[k])) throw Error(k);
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gg-plan-'));
  try {
    fs.mkdirSync(path.dirname(path.join(tmp, source)), { recursive: true });
    fs.writeFileSync(path.join(tmp, source), json(state.plan));
    execFileSync(process.execPath, [script], { cwd: tmp, stdio: 'pipe', timeout: 15000 });
    return { state, markdown: read(path.join(tmp, target)) };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
const hash = (s) => createHash('sha256').update(s).digest('hex');
function raw() {
  return [
    read(source),
    fs.existsSync(target) ? read(target) : '',
    fs.existsSync(ledger) ? read(ledger) : '[]',
  ];
}
export function current() {
  const files = raw();
  return { revision: hash(json(files)), plan: JSON.parse(files[0]), records: JSON.parse(files[2]) };
}
function atomic(file, s) {
  const tmp = file + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(tmp, s, { flush: true, mode: 0o600 });
    fs.renameSync(tmp, file);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}
const paths = [source, target, ledger];
function recover() {
  if (!fs.existsSync(pending)) return;
  const { before, after } = JSON.parse(read(pending));
  const now = raw();
  if (now.some((s, i) => s !== before[i] && s !== after[i]))
    throw Error('Conflito externo durante recuperação. Confira pending.json.');
  paths.forEach((p, i) => {
    if (now[i] !== before[i]) atomic(p, before[i]);
  });
  fs.unlinkSync(pending);
}
function locked(fn) {
  fs.mkdirSync(dir, { recursive: true });
  const lock = dir + '/lock';
  try {
    fs.writeFileSync(lock, String(process.pid), { flag: 'wx' });
  } catch (e) {
    if (e.code !== 'EEXIST') throw e;
    const pid = Number(read(lock));
    if (pid > 0) {
      try {
        process.kill(pid, 0);
      } catch (err) {
        if (err.code === 'ESRCH' && read(lock) === String(pid)) {
          fs.unlinkSync(lock);
          return locked(fn);
        }
      }
    }
    throw Error('Gravação ocupada. Confira o bloqueio no manual.');
  }
  try {
    recover();
    return fn();
  } finally {
    fs.unlinkSync(lock);
  }
}
export const init = () => locked(() => current());
export const backups = () =>
  fs
    .readdirSync(dir)
    .filter((x) => /^\d+-[a-f0-9-]+\.json$/.test(x))
    .sort()
    .reverse();
export function restore(name) {
  if (!backups().includes(name)) throw Error('Backup desconhecido');
  const { data, checksum } = JSON.parse(read(dir + '/' + name));
  if (hash(json(data)) !== checksum) throw Error('Backup corrompido');
  return data;
}
function snapshot({ plan, records }) {
  const name = Date.now() + '-' + randomUUID() + '.json',
    data = { plan, records };
  atomic(dir + '/' + name, json({ data, checksum: hash(json(data)) }));
  return name;
}
export const backup = () => locked(() => snapshot(current()));
export function save(revision, input, action = 'edit') {
  return locked(() => {
    const before = raw(),
      old = current();
    if (revision !== old.revision) throw Error('Conflito de revisão. Recarregue antes de editar.');
    const changed = json(input.plan) !== json(old.plan);
    if (changed) input.plan.updatedAt = new Date().toLocaleDateString('sv-SE');
    const { state, markdown } = validate(input);
    if (action === 'edit') {
      for (const k of ['tasks', 'decisions', 'phases'])
        if (old.plan[k].some((x) => !state.plan[k].some((y) => x.id === y.id)))
          throw Error('Preserve os IDs existentes');
      for (const t of state.plan.tasks)
        if (
          t.status === 'DONE' &&
          !t.evidence &&
          !old.plan.tasks.some((x) => x.id === t.id && x.status === 'DONE')
        )
          throw Error('Informe a evidência de conclusão');
    }
    const name = snapshot(old);
    const after = [changed ? json(state.plan) : before[0], markdown, json(state.records)];
    if (Buffer.byteLength(json(state)) > 3600000)
      throw Error('Limite local de 3,6 MB. Arquive os registros antes de continuar.');
    if (current().revision !== revision) throw Error('Conflito externo');
    atomic(pending, json({ before, after }));
    try {
      paths.forEach((p, i) => {
        if (raw()[i] !== before[i]) throw Error('Conflito externo');
        if (after[i] !== before[i] && (i !== 1 || before[i].replaceAll('\r\n', '\n') !== markdown))
          atomic(p, after[i]);
      });
      execFileSync(process.execPath, [script, '--check'], { stdio: 'pipe' });
      fs.appendFileSync(
        dir + '/history.jsonl',
        JSON.stringify({ date: new Date(), name, action, revision, next: current().revision }) + '\n',
      );
      fs.unlinkSync(pending);
    } catch (e) {
      recover();
      throw e;
    }
    return current();
  });
}
