/**
 * Proves that a backup can be restored: decrypts one with the owner's private
 * key into a throwaway Postgres on this computer, counts what came back and
 * throws the database away. It never connects to production or to Neon.
 *
 *   node scripts/restore-test.mjs --key C:\path\gitgacha-backup.key              the latest backup on GitHub
 *   node scripts/restore-test.mjs --key C:\path\gitgacha-backup.key --file x.age one already downloaded
 *
 * Needs Docker running, `age`, and `gh` signed in (only to download). The dump
 * goes from memory to memory: only the encrypted file is ever on the disk.
 */
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createGunzip } from 'node:zlib';
import { parseArgs } from 'node:util';

const REPO = 'Matheuspio10/GitGatcha';
const IMAGE = 'postgres:18-alpine';
const CONTAINER = `gitgacha-restore-test-${process.pid}`;
/** Tables whose rows have to come back, with what the owner calls them. */
const TABLES = { User: 'jogadores', UserCard: 'cartas de jogadores', Card: 'cartas', BitsTransaction: 'linhas do histórico de BITS', Battle: 'batalhas' };

class Problem extends Error {}

const run = (cmd, args) => execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const sql = query => run('docker', ['exec', CONTAINER, 'psql', '-h', '127.0.0.1', '-U', 'postgres', '-tA', '-c', query]);

function need(cmd, args, help) {
  try { run(cmd, args); } catch { throw new Problem(help); }
}

/** Resolves when the program ends well, and says which one didn't otherwise. */
function finished(child, name) {
  let stderr = '';
  child.stderr.on('data', d => { stderr = (stderr + d).slice(-2000); });
  return new Promise((resolve, reject) => {
    child.on('error', reject);
    child.on('close', code => (code === 0 ? resolve() : reject(new Problem(`${name} parou com erro:\n${stderr.trim()}`))));
  });
}

function download(dir) {
  const runs = JSON.parse(run('gh', ['run', 'list', '-R', REPO, '--workflow', 'backup.yml', '--status', 'success', '--limit', '1', '--json', 'databaseId']));
  if (!runs.length) throw new Problem('Nenhum backup com sucesso no GitHub.');
  console.log('Baixando o último backup…');
  run('gh', ['run', 'download', String(runs[0].databaseId), '-R', REPO, '-D', dir]);
  const file = readdirSync(dir, { recursive: true }).map(f => path.join(dir, String(f))).find(f => f.endsWith('.age') && statSync(f).isFile());
  if (!file) throw new Problem('O download não trouxe nenhum arquivo .age.');
  return file;
}

async function startPostgres() {
  run('docker', ['run', '-d', '--rm', '--name', CONTAINER, '--network', 'none', '--tmpfs', '/var/lib/postgresql', '-e', 'POSTGRES_HOST_AUTH_METHOD=trust', IMAGE]);
  for (let i = 0; i < 60; i++) {
    // Over TCP: the image's first, temporary server only listens on the socket
    try { run('docker', ['exec', CONTAINER, 'pg_isready', '-q', '-h', '127.0.0.1', '-U', 'postgres']); return; } catch { await new Promise(r => setTimeout(r, 1000)); }
  }
  throw new Problem('O Postgres descartável não ficou pronto em 60 segundos.');
}

async function restore(file, key) {
  const age = spawn('age', ['--decrypt', '-i', key, file], { stdio: ['ignore', 'pipe', 'pipe'] });
  const psql = spawn('docker', ['exec', '-i', CONTAINER, 'psql', '-q', '-v', 'ON_ERROR_STOP=1', '-h', '127.0.0.1', '-U', 'postgres'], { stdio: ['pipe', 'ignore', 'pipe'] });
  const ends = [finished(age, 'age (a chave é a certa?)'), finished(psql, 'psql')];
  const results = await Promise.allSettled([...ends, pipeline(age.stdout, createGunzip(), psql.stdin)]);
  // The programs explain a failure better than the broken pipe between them
  const failed = results.find(r => r.status === 'rejected');
  if (failed) throw failed.reason;
}

async function main() {
  const { values } = parseArgs({ options: { key: { type: 'string' }, file: { type: 'string' } } });
  if (!values.key) throw new Problem('Diga onde está a chave privada: --key C:\\caminho\\gitgacha-backup.key');
  for (const f of [values.key, values.file]) if (f && !existsSync(f)) throw new Problem(`Não achei o arquivo ${f}`);
  need('age', ['--version'], 'Falta o age: winget install FiloSottile.age');
  need('docker', ['info'], 'O Docker não está rodando. Abra o Docker Desktop e tente de novo.');

  const dir = mkdtempSync(path.join(tmpdir(), 'gitgacha-restore-'));
  try {
    const file = values.file ?? download(dir);
    const started = Date.now();
    console.log(`Restaurando ${path.basename(file)} (${Math.round(statSync(file).size / 1024)} KB)…`);
    await startPostgres();
    await restore(file, values.key);
    const seconds = Math.round((Date.now() - started) / 1000);

    const counts = Object.fromEntries(Object.keys(TABLES).map(t => [t, Number(sql(`SELECT count(*) FROM "${t}"`))]));
    const newest = sql('SELECT to_char(max("createdAt"), \'DD/MM/YYYY HH24:MI\') FROM "BitsTransaction"');
    // The history has to add up to the balances: a dump cut in the middle wouldn't
    const wrong = Number(sql('SELECT count(*) FROM (SELECT u."id" FROM "User" u LEFT JOIN "BitsTransaction" t ON t."userId" = u."id" GROUP BY u."id", u."currency" HAVING COALESCE(sum(t."amount"), 0) <> u."currency") x'));
    const today = new Date().toLocaleDateString('pt-BR');

    console.log(`\nRestaurado em ${seconds} s:`);
    for (const [t, label] of Object.entries(TABLES)) console.log(`  ${String(counts[t]).padStart(7)} ${label}`);
    console.log(`  último movimento de BITS: ${newest} (UTC)`);
    console.log(`  saldos de BITS que não batem com o histórico: ${wrong}`);
    const empty = Object.keys(TABLES).filter(t => counts[t] === 0);
    if (empty.length) throw new Problem(`Voltaram vazias: ${empty.join(', ')}`);
    console.log(`\nLinha para docs/backup.md:\n| ${today} | ${path.basename(file).replace('.sql.gz.age', '')} | ${seconds} s | ${counts.User} | ${counts.UserCard} | ${counts.BitsTransaction} | ${wrong} |`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
    try { run('docker', ['rm', '-f', CONTAINER]); } catch { /* it never started */ }
  }
}

// Ctrl+C: the database goes away too
process.on('SIGINT', () => {
  try { run('docker', ['rm', '-f', CONTAINER]); } catch { /* it never started */ }
  process.exit(130);
});

main().catch(err => {
  console.error(`\n${err instanceof Problem ? err.message : (err.stderr || err.message)}`);
  process.exit(1);
});
