/**
 * Validates docs/planning/roadmap.json (the single source of the plan) and
 * renders docs/GIT_GACHA_MASTER_ROADMAP.md from it. No database, no network.
 *
 *   npm run roadmap            validate and write the Markdown
 *   npm run roadmap -- --check validate and fail if the Markdown is out of date
 */
import fs from 'node:fs';

const SOURCE = 'docs/planning/roadmap.json';
const TARGET = 'docs/GIT_GACHA_MASTER_ROADMAP.md';
const STATUSES = ['IDEA', 'RESEARCH', 'PLANNED', 'READY', 'IN_PROGRESS', 'BLOCKED', 'TESTING', 'PLAYTEST', 'DONE', 'DEPRECATED'];

const plan = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
const { phases, tasks, decisions, priorities, horizons, sizes } = plan;
const byId = new Map(tasks.map((t) => [t.id, t]));
const errors = [];

if (byId.size !== tasks.length) errors.push('duplicate task ids');
const decisionIds = new Set(decisions.map((d) => d.id));
const phaseIds = new Set(phases.map((p) => p.id));
const orders = new Set();
for (const t of tasks) {
  const bad = (msg) => errors.push(`${t.id}: ${msg}`);
  if (!/^GG-[A-Z]+-\d{3}$/.test(t.id)) bad('invalid id');
  if (!STATUSES.includes(t.status)) bad(`unknown status ${t.status}`);
  if (!(t.priority in priorities)) bad(`unknown priority ${t.priority}`);
  if (!(t.horizon in horizons)) bad(`unknown horizon ${t.horizon}`);
  if (!(t.size in sizes)) bad(`unknown size ${t.size}`);
  if (!phaseIds.has(t.phase)) bad(`unknown phase ${t.phase}`);
  if (!t.why || !t.solution || !t.acceptance?.length) bad('needs why, solution and acceptance');
  if (t.decision && !decisionIds.has(t.decision)) bad(`unknown decision ${t.decision}`);
  if (t.order != null) {
    if (orders.has(t.order)) bad(`order ${t.order} is used twice`);
    orders.add(t.order);
  }
  for (const d of t.deps) {
    const dep = byId.get(d);
    if (!dep) bad(`unknown dependency ${d}`);
    else if (t.order != null && dep.order != null && dep.order > t.order) bad(`comes before its dependency ${d}`);
    if (t.status === 'DONE' && dep && dep.status !== 'DONE') bad(`is DONE but ${d} is not`);
  }
}
const visiting = new Set();
const seen = new Set();
const visit = (id) => {
  if (visiting.has(id)) return errors.push(`dependency cycle through ${id}`);
  if (seen.has(id) || !byId.has(id)) return;
  visiting.add(id);
  byId.get(id).deps.forEach(visit);
  visiting.delete(id);
  seen.add(id);
};
tasks.forEach((t) => visit(t.id));
if (errors.length) {
  console.error(`${SOURCE} is invalid:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

const cell = (s) => String(s ?? '—').replace(/\|/g, '\\|');
const row = (...cells) => `| ${cells.map(cell).join(' | ')} |`;
const code = (list) => (list?.length ? list.map((x) => `\`${x}\``).join(', ') : '—');
const next = tasks.filter((t) => t.order != null && t.status !== 'DONE').sort((a, b) => a.order - b.order);

/** Longest dependency chain that ends at `id`. */
const chain = (id) => {
  const deps = byId.get(id).deps.map(chain);
  return [...deps.reduce((best, c) => (c.length > best.length ? c : best), []), id];
};
const critical = tasks.filter((t) => t.status !== 'DONE').map((t) => chain(t.id)).reduce((a, b) => (b.length > a.length ? b : a), []);

const L = [];
L.push(
  '# Git Gacha: Master Roadmap',
  '',
  `> **Gerado** de [\`planning/roadmap.json\`](planning/roadmap.json) por \`npm run roadmap\`. Não edite este arquivo. Atualizado em ${plan.updatedAt}.`,
  '> O histórico das PRs #1 a #78, as regras de ouro e o ambiente continuam no [`ROADMAP.md`](../ROADMAP.md) da raiz.',
  '',
  `**Tamanho:** ${Object.entries(sizes).map(([k, v]) => `${k} = ${v}`).join(' · ')}. **Prioridade:** ${Object.entries(priorities).map(([k, v]) => `${k} ${v}`).join(' · ')}.`,
  '',
  '## Visão geral',
  '',
  row('Fase', 'Nome', 'Objetivo', 'Estado', 'Tarefas', 'Feitas'),
  row('---', '---', '---', '---', '---:', '---:'),
  ...phases.map((p) => {
    const own = tasks.filter((t) => t.phase === p.id);
    return row(p.id, p.name, p.goal, p.status, own.length, own.filter((t) => t.status === 'DONE').length);
  }),
  '',
  '```mermaid',
  'flowchart LR',
  '  F0[F0 Auditoria] --> F1[F1 Integridade] --> F2[F2 Primeira sessão] --> F4[F4 Repo do Dia]',
  '  F1 --> F3[F3 Sua carta] --> F4 --> F5{F5 Portão: alguém volta?}',
  '  F5 -- sim --> F6[F6 Batalha com decisão] --> F9[F9 Hackathon] --> F10[F10 Comunidade]',
  '  F5 -- sim --> F7[F7 Cartas com história] --> F8[F8 Versão 1.0]',
  '  F5 -- quase --> F4',
  '  F5 -- não --> P[Parar de adicionar recursos]',
  '```',
  '',
  `**Caminho crítico:** ${critical.map((id) => `\`${id}\``).join(' → ')}`,
  '',
  '## Próximas tarefas, em ordem',
  '',
  row('#', 'ID', 'Tarefa', 'Prior.', 'Tam.', 'Prazo', 'Depende de', 'Quem'),
  row('---:', '---', '---', '---', '---', '---', '---', '---'),
  ...next.map((t) => row(t.order, `[${t.id}](#${t.id.toLowerCase()})`, t.title, t.priority, t.size, t.deadline ?? horizons[t.horizon], t.deps.join(', ') || '—', t.owner)),
  '',
  '## Decisões do dono',
  '',
  row('ID', 'Assunto', 'Opções', 'Recomendação', 'Estado', 'Resposta'),
  row('---', '---', '---', '---', '---', '---'),
  ...decisions.map((d) => row(d.id, d.topic, d.options, d.recommendation, d.status, d.answer)),
  '',
  '## Por prazo',
  '',
);
for (const [key, label] of Object.entries(horizons)) {
  const own = tasks.filter((t) => t.horizon === key);
  if (own.length) L.push(`- **${label}:** ${own.map((t) => `${t.title} (\`${t.id}\`)`).join('; ')}.`);
}
L.push('', '## Detalhe por fase', '');
for (const p of phases) {
  L.push(`### ${p.id}. ${p.name}`, '', `**Objetivo.** ${p.goal}`, '', `**Por quê.** ${p.why}`, '');
  for (const t of tasks.filter((x) => x.phase === p.id)) {
    const unlocks = tasks.filter((x) => x.deps.includes(t.id)).map((x) => x.id);
    L.push(
      `#### ${t.id}`,
      '',
      `**${t.title}** · ${t.priority} · ${t.status} · ${t.type} · tamanho ${t.size} · ${t.deadline ? `até ${t.deadline}` : horizons[t.horizon]} · ${t.owner}${t.decision ? ` · decisão ${t.decision}` : ''}`,
      '',
      `- **Por quê:** ${t.why}`,
      `- **Para o jogador:** ${t.player}`,
      `- **Solução:** ${t.solution}`,
      ...(t.alternatives ? [`- **Alternativa:** ${t.alternatives}`] : []),
      ...(t.files.length ? [`- **Arquivos:** ${code(t.files)}`] : []),
      `- **Pronto quando:** ${t.acceptance.join('; ')}.`,
      ...(t.tests && t.tests !== '—' ? [`- **Testes:** ${t.tests}`] : []),
      ...(t.metric && t.metric !== '—' ? [`- **Métrica:** ${t.metric}`] : []),
      ...(t.risk ? [`- **Risco:** ${t.risk}`] : []),
      ...(t.cost && t.cost !== 'R$ 0' ? [`- **Custo:** ${t.cost}`] : []),
      `- **Depende de:** ${code(t.deps)} · **Libera:** ${code(unlocks)}`,
      '',
    );
  }
}
const text = `${L.join('\n').trimEnd()}\n`;

if (process.argv.includes('--check')) {
  const current = fs.existsSync(TARGET) ? fs.readFileSync(TARGET, 'utf8').replace(/\r\n/g, '\n') : '';
  if (current !== text) {
    console.error(`${TARGET} is out of date: run npm run roadmap`);
    process.exit(1);
  }
  console.log(`${SOURCE} is valid and ${TARGET} is up to date (${tasks.length} tasks)`);
} else {
  fs.writeFileSync(TARGET, text);
  console.log(`${TARGET} written: ${tasks.length} tasks, ${next.length} in the next list, ${decisions.length} decisions`);
}
