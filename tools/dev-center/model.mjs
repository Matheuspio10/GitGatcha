export const states = [
  'IDEA',
  'RESEARCH',
  'PLANNED',
  'READY',
  'IN_PROGRESS',
  'BLOCKED',
  'TESTING',
  'PLAYTEST',
  'DONE',
  'DEPRECATED',
];
export function blocked(plan, t) {
  const deps = t.deps.filter((id) => plan.tasks.find((x) => x.id === id)?.status !== 'DONE');
  if (
    ['D-01', 'D-10'].includes(t.decision) &&
    !plan.decisions.some((x) => x.id === t.decision && x.status === 'APROVADA')
  )
    deps.push(t.decision);
  const launch = plan.tasks.find((x) => x.id === 'GG-GROWTH-004');
  if (+t.phase.slice(1) > 5 && (launch?.status !== 'DONE' || launch.verdict !== 'SEGUIR'))
    deps.push('F5');
  return deps;
}
export function queue(plan) {
  return plan.tasks
    .filter(
      (t) =>
        t.order != null &&
        !['DONE', 'DEPRECATED', 'BLOCKED', 'IDEA', 'RESEARCH'].includes(t.status) &&
        !blocked(plan, t).length,
    )
    .sort((a, b) => a.order - b.order);
}
export function prompt(plan, t) {
  if (!t) return 'Sem missão liberada.';
  const d = plan.decisions.find((x) => x.id === t.decision);
  return [
    t.id + ' · ' + t.title,
    'Leia AGENTS.md e docs/PROJECT_STATUS.md. Confira docs/planning/roadmap.json e o código atual.',
    'Estado ' + t.status + ' · ' + t.phase + ' · ' + t.priority + ' · ' + t.owner,
    'Dependências ' + (t.deps.join(', ') || '—') + ' · Bloqueios ' + (blocked(plan, t).join(', ') || '—'),
    d && [d.id, d.status, d.answer || d.recommendation].join(' · '),
    t.why,
    t.solution,
    'Efeito esperado — ' + t.player,
    'Arquivos — ' + t.files.join(', '),
    'Risco — ' + t.risk,
    'Métrica — ' + t.metric,
    'Aceite\n- ' + t.acceptance.join('\n- '),
    'Teste — ' + t.tests,
    'Respeite bloqueios e F5. Sem produção, publicação, merge, nome ou cobrança sem autorização. Preserve dados, sorteio uniforme, withUserLock e ledger de BITS.',
    'Rode tipos, lint e testes. Confira telas e concorrência quando aplicável. Registre evidências, pendências e próxima missão. Atualize documentos e rode npm run roadmap e npm run central:validate.',
  ]
    .filter(Boolean)
    .join('\n\n');
}
export function interval(k, n) {
  if (!n) return '—';
  const z = 1.96,
    p = k / n,
    a = p + (z * z) / (2 * n),
    b = z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n);
  const pct = (x) => (100 * x).toFixed(2) + '%';
  return pct(p) + ' (' + pct((a - b) / (1 + (z * z) / n)) + ' – ' + pct((a + b) / (1 + (z * z) / n)) + ')';
}
export function gate({ n, d1, d7 }) {
  if (![n, d1, d7].every((x) => Number.isInteger(x) && x >= 0 && x <= n)) throw Error('Contagens inválidas');
  return {
    Elegíveis: n,
    'D1 · IC 95%': interval(d1, n),
    'D7 · IC 95%': interval(d7, n),
    'Leitura preliminar':
      n < 100
        ? 'Amostra insuficiente'
        : d1 / n < 0.1
          ? 'Parar'
          : d1 / n >= 0.2 && d7 / n >= 0.06
            ? 'Seguir'
            : 'Iterar uma vez',
  };
}
export function report({ plan, records }) {
  return [
    '# GitGacha · ' + plan.updatedAt,
    '## Próxima missão',
    prompt(plan, queue(plan)[0]),
    '## Em ordem',
    ...queue(plan).map((t) => '- ' + t.id + ' ' + t.title),
    '## Decisões',
    ...plan.decisions.map(
      (d) => '- ' + d.id + ' ' + d.topic + ' · ' + d.status + ' · ' + (d.answer || d.recommendation),
    ),
    '## Registros privados',
    ...records.map((r) =>
      [r.date, r.kind, r.title, r.status, r.link, r.notes, JSON.stringify(r.data || {})].join(' · '),
    ),
  ].join('\n\n');
}
