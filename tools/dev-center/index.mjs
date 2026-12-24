import http from 'node:http';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as icons from 'lucide-react';
import fs from 'node:fs';
import { execFileSync, fork } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { init, current, save, backup, backups, restore, validate, target } from './store.mjs';
import { prompt, queue, report } from './model.mjs';
import { packs, simulate } from './lab.mjs';

const [cmd, arg, value] = process.argv.slice(2);
const read = (p) => fs.readFileSync(p, 'utf8');
const git = (...args) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: 'pipe' }).trim().split(/\r?\n/);
  } catch {
    return [];
  }
};
const files = git('ls-files', 'docs/*.md', 'src/**/*.test.ts', 'src/app/api/**/route.ts');
const docs = () =>
  Object.fromEntries(
    [
      ...files.filter((f) => f.endsWith('.md') && !f.startsWith('docs/private/')),
      'prisma/schema.prisma',
      'AGENTS.md',
      'tools/dev-center/README.md',
      'tools/dev-center/REPORT.md',
    ]
      .filter((f) => fs.existsSync(f) && !fs.lstatSync(f).isSymbolicLink())
      .map((f) => [f, read(f)]),
  );
const { revision, plan, records } = init();
const data = { plan, records };
const id = () => randomUUID();
const print = (x) => console.log(typeof x === 'string' ? x : JSON.stringify(x, null, 2));
function server(port) {
  let active;
  const key = randomUUID();
  const session = 'docs/private/central/server.json';
  const host = '127.0.0.1:' + port;
  const app = http.createServer(async (req, res) => {
    const send = (obj, status = 200, mime = 'application/json') => {
      res.writeHead(status, {
        'Content-Type': mime + '; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy':
          "default-src 'self'; img-src 'self' data:; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'none'",
        'Cross-Origin-Resource-Policy': 'same-origin',
      });
      res.end(mime === 'application/json' ? JSON.stringify(obj) : obj);
    };
    try {
      const origin = 'http://' + host;
      if (req.headers.host !== host || (req.headers.origin && req.headers.origin !== origin))
        return send({}, 403);
      const path = req.url;
      if (req.method === 'GET') {
        if (path === '/health') return send({ service: 'GitGacha Development Center', pid: process.pid });
        if (path === '/state') return send({ ...current(), backups: backups() });
        if (path === '/reference')
          return send({
            docs: docs(),
            packs,
            files,
            history: git('log', '-90', '--first-parent', '--format=%h · %as · %s'),
            icons: Object.fromEntries(
              'LayoutDashboard Telescope Map ListChecks Columns3 Workflow BookOpen Layers Database History FlaskConical Swords Package Wallet Cards Settings Activity Github ChartNoAxesCombined ShieldCheck Archive Terminal Users Bug Lightbulb Flag CircleDollarSign Target ClipboardCheck Cpu ScrollText CircleHelp'
                .split(' ')
                .map((k) => [
                  k,
                  renderToStaticMarkup(
                    createElement(icons[k] || icons.Layers, { size: 18, strokeWidth: 1.7 }),
                  ),
                ]),
            ),
          });
        const mime = new Map([
          ['/', 'text/html'],
          ['/app.mjs', 'text/javascript'],
          ['/model.mjs', 'text/javascript'],
          ['/style.css', 'text/css'],
        ]).get(path);
        if (mime) return send(read('tools/dev-center' + (path === '/' ? '/index.html' : path)), 200, mime);
        return send({}, 404);
      }
      if (
        req.method !== 'POST' ||
        req.headers.origin !== origin ||
        req.headers['content-type'] !== 'application/json'
      )
        return send({}, 403);
      const chunks = [];
      let size = 0;
      for await (const part of req) {
        size += part.length;
        if (size > 4000000) return send({ error: 'Limite de 4 MB' }, 413);
        chunks.push(part);
      }
      const body = JSON.parse(Buffer.concat(chunks));
      if (path === '/shutdown' && body.key === key) {
        send({ ok: true });
        active?.kill();
        app.close();
        return;
      }
      if (path === '/backup') return send({ name: backup() });
      if (path === '/save' || path === '/import' || path === '/restore') {
        const data = path === '/restore' ? restore(body.name) : body.data;
        return send({
          ...save(body.revision, data, path.slice(1) === 'save' ? 'edit' : path.slice(1)),
          backups: backups(),
        });
      }
      if (path === '/lab') {
        if (active) return send({ error: 'Simulação em andamento' }, 409);
        if (size > 4096) return send({}, 413);
        const worker = (active = fork(new URL('lab.mjs', import.meta.url), [], {
          execArgv: process.execArgv,
          timeout: 240000,
        }));
        res.once('close', () => worker.kill());
        worker.once('message', (x) => send(x));
        worker.once('exit', () => {
          active = null;
          if (!res.writableEnded) send({ error: 'Interrompido ou tempo excedido' }, 408);
        });
        worker.once('error', () => send({ error: 'Falha no simulador' }, 500));
        worker.send(body);
        return;
      }
      send({}, 404);
    } catch (e) {
      send(
        {
          error:
            e.issues?.[0]?.path.join('.') ||
            e.stderr?.toString().slice(0, 400) ||
            (e.code ? 'Erro de arquivo. Confira o terminal e os backups.' : e.message),
        },
        409,
      );
    }
  });
  app.once('error', (e) => {
    if (e.code === 'EADDRINUSE' && port < 47900) server(port + 1);
    else throw e;
  });
  app.listen(port, '127.0.0.1', async () => {
    fs.writeFileSync(session, JSON.stringify({ port, key, pid: process.pid }));
    print('GitGacha · http://' + host + ' · Ctrl+C');
    if (cmd === 'open') {
      await fetch('http://' + host + '/health');
      openBrowser('http://' + host);
    }
  });
}
function openBrowser(url) {
  execFileSync('rundll32.exe', ['url.dll,FileProtocolHandler', url], { windowsHide: true });
}
async function launch() {
  const session = 'docs/private/central/server.json';
  if (fs.existsSync(session)) {
    const { port, key, pid } = JSON.parse(read(session));
    if (Number.isInteger(port) && port >= 47854 && port <= 47900) {
      const url = 'http://127.0.0.1:' + port;
      const health = await fetch(url + '/health', { signal: AbortSignal.timeout(2000), redirect: 'error' })
        .then((r) => r.json())
        .catch(() => null);
      if (health?.service === 'GitGacha Development Center' && health.pid === pid) {
        if (cmd === 'stop') {
          const r = await fetch(url + '/shutdown', {
            method: 'POST',
            redirect: 'error',
            headers: { Origin: url, 'Content-Type': 'application/json' },
            body: JSON.stringify({ key }),
          });
          if (!r.ok) throw Error('Não foi possível confirmar o servidor.');
          return print('Central encerrada.');
        }
        if (cmd === 'open') openBrowser(url);
        return print(url);
      }
    }
  }
  if (cmd === 'stop') return print('Central inativa.');
  server(47854);
}
switch (cmd) {
  case 'open':
  case 'stop':
  case 'serve':
    await launch();
    break;
  case 'status':
    print({
      revision,
      updatedAt: plan.updatedAt,
      tasks: plan.tasks.length,
      records: records.length,
      next: queue(plan)[0]?.id,
      decisions: plan.decisions.map((x) => [x.id, x.topic, x.status]),
    });
    break;
  case 'next':
    print(prompt(plan, queue(plan)[0]));
    break;
  case 'report':
    print(report(data));
    break;
  case 'validate':
    if (validate(data).markdown !== read(target).replaceAll('\r\n', '\n'))
      throw Error('Rode npm run roadmap');
    print('OK');
    break;
  case 'backup':
    print(backup());
    break;
  case 'backups':
    print(backups());
    break;
  case 'restore':
    if (value !== revision) throw Error('Informe a revisão atual');
    print(save(value, restore(arg), 'restore').revision);
    break;
  case 'docs':
    print(arg ? docs()[arg] : Object.keys(docs()));
    break;
  case 'show':
    print([...plan.tasks, ...plan.decisions, ...records].find((t) => t.id === arg));
    break;
  case 'search':
    print(
      [...plan.tasks, ...plan.decisions, ...records].filter((t) =>
        JSON.stringify(t).toLowerCase().includes(arg.toLowerCase()),
      ),
    );
    break;
  case 'note':
    records.unshift({
      id: id(),
      date: new Date().toLocaleDateString('sv-SE'),
      kind: 'Sessão',
      title: arg,
      link: arg,
      status: 'Aberto',
      notes: value,
    });
    print(save(revision, data).revision);
    break;
  case 'update': {
    const t = plan.tasks.find((t) => t.id === arg);
    if (!t || !value) throw Error('Informe ID e arquivo JSON');
    const patch = JSON.parse(read(value));
    if (patch.revision !== revision) throw Error('Confira a revisão');
    Object.assign(t, patch.fields, { id: arg });
    print(save(revision, data).revision);
    break;
  }
  case 'lab':
    print(simulate(JSON.parse(read(arg))));
    break;
  default:
    print(
      'status | next | validate | report | docs [path] | show ID | search text | note ID text | update ID patch.json | backup | backups | restore name revision | lab file.json',
    );
}
