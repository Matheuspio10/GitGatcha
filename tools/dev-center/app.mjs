import { states, blocked, queue, prompt, gate, report, interval } from './model.mjs';

const $ = (q) => document.querySelector(q),
  view = $('article'),
  dlg = $('dialog');
let state,
  ref,
  page = 'Visão geral',
  filters = {},
  timer,
  controller,
  docPath = 'docs/GAME_VISION.md',
  last;
const esc = (v) =>
  String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const btn = (a, s, v = '', c = '') =>
  `<button type="button" class="${c}" data-act="${a}" data-v="${esc(v)}">${s}</button>`;
const pill = (s, c = '') => `<span class="pill ${esc(c)}">${esc(s)}</span>`;
const line = (a, title, sub, v, end = '›') =>
  btn(a, `<div>${esc(title)}<small>${esc(sub)}</small></div>${end}`, v, 'line');
const icon = (k) => ref.icons[k] || '';
const groups = {
  Central: { 'Visão geral': 'LayoutDashboard', Missões: 'Terminal', Decisões: 'Flag' },
  Desenvolvimento: {
    Roadmap: 'Map',
    Backlog: 'ListChecks',
    Kanban: 'Columns3',
    Dependências: 'Workflow',
    'Bugs e QA': 'Bug',
  },
  Produto: {
    Sistemas: 'Layers',
    'Retenção e F5': 'Target',
    'Repo do Dia': 'Github',
    Playtests: 'Users',
    Experimentos: 'FlaskConical',
    Ideias: 'Lightbulb',
  },
  Balanceamento: {
    Cartas: 'Layers',
    Packs: 'Package',
    'Batalhas 3v3': 'Swords',
    'Meta competitivo': 'ChartNoAxesCombined',
    Economia: 'Wallet',
  },
  Operação: {
    GitHub: 'Github',
    Custos: 'CircleDollarSign',
    Riscos: 'ShieldCheck',
    Engenharia: 'Cpu',
    Documentação: 'BookOpen',
    Histórico: 'History',
    'Dados e backups': 'Archive',
  },
};
const kinds = [
  'Sessão',
  'Bug',
  'Teste',
  'Playtest',
  'Experimento',
  'Métrica',
  'Ideia',
  'Risco',
  'Versão',
  'Integração',
  'Custo',
  'GitHub',
  'Batalhas 3v3',
  'Packs',
  'Cartas',
  'Economia',
  'Retenção e F5',
  'Meta competitivo',
  'Repo do Dia',
  'Decisão F5',
];
const day = () => new Date().toLocaleDateString('sv-SE');
const data = () => ({ plan: state.plan, records: state.records });
const task = (id) => state.plan.tasks.find((t) => t.id === id);
const record = (id) => state.records.find((r) => r.id === id);
function toast(s) {
  clearTimeout(timer);
  const o = $('output');
  o.hidden = false;
  o.textContent = s;
  timer = setTimeout(() => (o.hidden = true), 5200);
}
function fail(e) {
  if (dlg.open) $('#error').textContent = e.message;
  else toast(e.message);
}
async function api(url, body, signal) {
  const res = await fetch(
    '/' + url,
    body
      ? {
          method: 'POST',
          body: JSON.stringify(body),
          headers: { 'Content-Type': 'application/json' },
          signal,
        }
      : {},
  );
  const x = await res.json();
  if (!res.ok || x.error) throw Error(x.error || 'Operação recusada');
  return x;
}
async function commit(d, path = 'save', name) {
  $('#sync').textContent = 'Salvando…';
  try {
    state = await api(path, { revision: state.revision, data: d, name });
    dlg.close();
    render();
    toast('Salvo em arquivo · versão anterior preservada');
  } finally {
    $('#sync').textContent = '↻ Atualizar';
  }
}
function modal(title, html) {
  dlg.innerHTML = `<div class="title"><h2>${esc(title)}</h2>${btn('close', 'Fechar ×')}</div><p id="error" role="alert"></p>${html}`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
const opts = (arr, v) =>
  arr
    .map((x) => {
      const [key, label] = Array.isArray(x) ? x : [x, x];
      return `<option value="${esc(key)}" ${key === v ? 'selected' : ''}>${esc(label)}</option>`;
    })
    .join('');
function field(k, label, v = '', type = 'text', required = true) {
  const attrs = `name="${k}" ${required ? 'required' : ''}`;
  return `<label class="${type === 'area' ? 'wide' : ''}">${esc(label)}${Array.isArray(type) ? `<select ${attrs}>${opts(type, v)}</select>` : type === 'area' ? `<textarea ${attrs}>${esc(v)}</textarea>` : `<input ${attrs} type="${type}" ${type === 'number' ? 'step="any"' : ''} value="${esc(v)}">`}</label>`;
}
const submit = (s) => `<div class="row"><button class="primary">${s}</button></div>`;
const title = (s, actions = '') => `<div class="title"><h1>${esc(s)}</h1>${actions}</div>`;
const link = (path, label) => btn('doc', esc(label), path);
const todo = (t) =>
  line(
    'task',
    t.title,
    `${t.id}  ·  ${t.phase}  ·  ${t.owner}`,
    t.id,
    pill(t.priority, t.priority) + ' ' + pill(t.status, t.status),
  );
const recLine = (r) => line('record', r.title, `${r.date} · ${r.kind} · ${r.status}`, r.id);
const decisionLine = (d) =>
  line(
    'decision',
    d.topic,
    `${d.id} · ${d.answer || d.recommendation}`,
    d.id,
    pill(d.status, d.status === 'APROVADA' ? 'green' : 'gold'),
  );
function art() {
  const robot = [
    '00100000100',
    '00010001000',
    '00111111100',
    '01111111110',
    '11001110011',
    '11111111111',
    '10111111101',
    '10100000101',
    '00011011000',
  ];
  return `<svg class="art" viewBox="0 0 350 235" aria-hidden="true">${['#947afa', '#f5b656', '#65f0cb'].map((c, i) => `<g transform="translate(${[38, 170, 102][i]} ${[50, 47, 22][i]}) rotate(${[-19, 18, -5][i]} 68 90)"><rect width="136" height="183" rx="13" fill="#101726" stroke="${c}" stroke-width="2"/><rect x="7" y="7" width="122" height="169" rx="10" fill="${c}" fill-opacity=".09" stroke="${c}" stroke-opacity=".48"/><g fill="${c}"><text x="17" y="29" font-family="monospace" font-size="13">&lt;/&gt;</text><text x="90" y="29" font-size="12">✦ ✦</text>${robot.map((row, y) => [...row].map((b, x) => (+b ? `<rect x="${24 + x * 8}" y="${48 + y * 8}" width="8" height="8"/>` : '')).join('')).join('')}<path d="M17 138H119 M17 149H85 M17 160H65" stroke="${c}" stroke-width="3"/></g></g>`).join('')}</svg>`;
}
function home() {
  const p = state.plan,
    next = queue(p)[0],
    pending = p.decisions.filter((d) => d.status === 'PENDENTE'),
    open = p.tasks.filter((t) => t.priority === 'P0' && t.status !== 'DONE');
  const latest = state.records.find((r) => r.kind === 'Retenção e F5' && r.data);
  const tile = (name, n, sub, color, dest, k) =>
    btn(
      'go',
      `<div class="row between"><span>${name}</span>${icon(k)}</div><strong class="${color}">${esc(n)}</strong><small>${esc(sub)}</small>`,
      dest,
      'tile',
    );
  return (
    title('Visão geral', btn('new', '＋ Nova tarefa', '', 'primary')) +
    `<div class="hero">${art()}<span class="label violet">PRODUTO　 /　 PORTÃO F5</span><h2>Quem volta amanhã?</h2><p>${latest ? esc(latest.title) + ' · ' + esc(latest.status) + ' · ' + esc(latest.date) : '60 PRs entre outubro e novembro. Nenhum novo cadastro e só uma conta com ação voluntária desde outubro.'}</p><div class="row">${btn('go', 'Avaliar retenção →', 'Retenção e F5', 'primary')}${link('docs/RELATORIO_EXECUTIVO.md', 'Auditoria · 23 dez 2026')}</div></div>
 <div class="stats">${tile('Contas de março', 20, 'Auditoria · 23/12/26', 'blue', 'Documentação', 'Users')}${tile('Ação voluntária', 1, 'Desde out. até a auditoria', 'gold', 'Retenção e F5', 'Activity')}${tile('Críticas abertas', open.length, 'Prioridade P0', 'red', 'Backlog', 'ShieldCheck')}${tile('Decisões pendentes', pending.length, 'Aguardando o dono', 'violet', 'Decisões', 'Flag')}</div>
 <div class="cols"><section><div class="row between"><h2>Próxima missão</h2>${pill(next?.phase || '—', 'green')}</div>${next ? `<p><code>${next.id}</code></p><h2>${esc(next.title)}</h2><p>${esc(next.why)}</p><div class="row">${btn('task', 'Abrir missão', next.id, 'primary')}${btn('prompt', 'Gerar prompt', next.id)}</div>` : 'Sem missão liberada.'}</section>
 <section><h2>Decisões do dono</h2>${
   pending
     .filter((d) => ['D-01', 'D-10'].includes(d.id))
     .map(decisionLine)
     .join('') || 'Sem bloqueio de nome ou cobrança.'
 }${btn('go', 'Todas as decisões →', 'Decisões')}</section></div>
 <section><div class="row between"><h2>Fila liberada</h2>${btn('go', 'Roadmap →', 'Roadmap')}</div>${queue(p).slice(1, 5).map(todo).join('')}</section>`
  );
}
function planning() {
  const p = state.plan;
  const selects = {
    phase: ['Fase', ...p.phases.map((x) => x.id)],
    status: ['Estado', ...states],
    priority: ['Prioridade', ...Object.keys(p.priorities)],
    type: ['Área', ...new Set(p.tasks.map((t) => t.type))],
    owner: ['Responsável', ...new Set(p.tasks.map((t) => t.owner))],
  };
  return (
    title(page, btn('new', '＋ Nova tarefa', '', 'primary')) +
    `<div class="row filters"><input id="q" placeholder="Filtrar tarefas…" aria-label="Filtrar tarefas" value="${esc(filters.q)}">${Object.entries(
      selects,
    )
      .map(
        ([k, [label, ...arr]]) =>
          `<select aria-label="${label}" data-filter="${k}">${opts([['', label], ...arr], filters[k])}</select>`,
      )
      .join('')}${btn('reset', 'Limpar')}</div><div id="list">${list()}</div>`
  );
}
function list() {
  const p = state.plan,
    ts = p.tasks
      .filter((t) =>
        Object.entries(filters).every(
          ([k, v]) =>
            !v || (k === 'q' ? JSON.stringify(t).toLowerCase().includes(v.toLowerCase()) : t[k] === v),
        ),
      )
      .sort((a, b) => (a.order ?? 9999) - (b.order ?? 9999));
  if (!ts.length) return 'Nenhuma tarefa com esses filtros.';
  if (page === 'Kanban')
    return `<p>Arraste entre colunas ou abra a tarefa para mudar o estado.</p><div class="board">${[
      ...states.slice(3, 9),
      ...states.slice(0, 3),
      'DEPRECATED',
    ]
      .map((s) => {
        const own = ts.filter((t) => t.status === s);
        return `<section data-drop="${s}"><h3>${pill(s, s)}　${own.length}</h3>${own.map((t) => `<button draggable="true" class="tile" data-act="task" data-v="${t.id}">${pill(t.priority, t.priority)} <code>${t.id}</code><br>${esc(t.title)}</button>`).join('')}</section>`;
      })
      .join('')}</div>`;
  if (page === 'Roadmap')
    return p.phases
      .map((x) => {
        const own = ts.filter((t) => t.phase === x.id),
          n = own.filter((t) => t.status === 'DONE').length;
        return own.length
          ? `<section><h2>${x.id} · ${esc(x.name)}　${pill(x.status)}</h2><p>${esc(x.goal)}</p><progress max="${own.length}" value="${n}"></progress><details ${x.id === 'F1' ? 'open' : ''}><summary>${n} de ${own.length} concluídas</summary>${own.map(todo).join('')}</details></section>`
          : '';
      })
      .join('');
  if (page === 'Dependências') {
    const paths = new Map();
    function chain(t) {
      if (!paths.has(t.id))
        paths.set(t.id, [
          ...(t.deps.map((id) => chain(task(id))).sort((a, b) => b.length - a.length)[0] || []),
          t.id,
        ]);
      return paths.get(t.id);
    }
    return `<section><h2>Maior cadeia de pré-requisitos</h2><div class="row">${ts
      .map(chain)
      .sort((a, b) => b.length - a.length)[0]
      .map((id) => btn('task', id, id))
      .join(' → ')}</div></section><section>${ts
      .map((t) =>
        line(
          'task',
          t.id + ' · ' + t.title,
          (t.deps.join(' + ') || 'Início') +
            ' → ' +
            t.id +
            ' → ' +
            (p.tasks
              .filter((x) => x.deps.includes(t.id))
              .map((x) => x.id)
              .join(', ') || 'Fim'),
          t.id,
          pill(blocked(p, t).join(' · ') || 'Sem dependência aberta'),
        ),
      )
      .join('')}</section>`;
  }
  return `<section><h2>${ts.length} tarefas</h2>${ts.map(todo).join('')}</section>`;
}

function edit(kind, id, status) {
  const p = state.plan,
    t = kind === 'task',
    d = kind === 'decision';
  const old = t ? task(id) : d ? p.decisions.find((x) => x.id === id) : record(id);
  const x =
    old ||
    (t
      ? {
          id: '',
          title: '',
          phase: 'F1',
          priority: 'P2',
          status: 'PLANNED',
          type: 'ops',
          owner: 'agente',
          horizon: '30d',
          size: 'P',
          order: null,
          deps: [],
          files: [],
          acceptance: [],
          solution: '',
          why: '',
          player: '—',
          cost: 'R$ 0',
          risk: '',
          metric: '—',
          tests: '—',
        }
      : d
        ? { id: '', topic: '', options: '', recommendation: '', status: 'PENDENTE', answer: '' }
        : {
            id: crypto.randomUUID(),
            title: '',
            kind: kinds.includes(kind) ? kind : 'Sessão',
            date: day(),
            link: '',
            notes: '',
            status: 'Aberto',
          });
  const labels = {
    title: 'Título',
    phase: 'Fase',
    priority: 'Prioridade',
    status: 'Estado',
    type: 'Área',
    owner: 'Responsável',
    horizon: 'Horizonte',
    size: 'Tamanho',
    order: 'Ordem',
    deadline: 'Prazo',
    decision: 'Decisão',
    deps: 'Dependências · um ID por linha',
    files: 'Arquivos · um por linha',
    acceptance: 'Aceite · um por linha',
    solution: 'Solução',
    why: 'Motivo',
    player: 'Impacto no jogador',
    cost: 'Custo',
    risk: 'Risco',
    metric: 'Métrica',
    tests: 'Testes',
    alternatives: 'Alternativas',
    evidence: 'Evidência de conclusão',
    topic: 'Assunto',
    options: 'Opções',
    recommendation: 'Recomendação',
    answer: 'Resposta do dono',
    kind: 'Categoria',
    date: 'Data',
    link: 'Referência',
    notes: 'Notas e evidências',
  };
  const types = {
    phase: p.phases.map((x) => x.id),
    priority: Object.keys(p.priorities),
    size: Object.keys(p.sizes),
    horizon: Object.keys(p.horizons),
    status: t ? states : d ? ['PENDENTE', 'APROVADA', 'REJEITADA', 'ADIADA'] : 'text',
    order: 'number',
    date: 'date',
    deadline: 'date',
    decision: ['', ...p.decisions.map((x) => x.id)],
    kind: kinds,
  };
  const keys = t
    ? Object.keys(labels).slice(0, 23)
    : d
      ? ['topic', 'options', 'recommendation', 'status', 'answer']
      : ['title', 'kind', 'date', 'status', 'link', 'notes'];
  if (!old && kind === 'Experimento')
    x.notes =
      'Hipótese\n\nPúblico e período\n\nMudança e controle\n\nMétrica e limiar de decisão\n\nResultado e limitações\n\nPróxima ação';
  if (!old && kind === 'Playtest')
    x.notes =
      'Versão e dispositivo\n\nPrimeiro atrito observado\n\nEntendeu a derrota?\n\nVoltaria sem convite? Por quê?\n\nAção proposta';
  if (!old && kind === 'Bug')
    x.notes = 'Versão e impacto\n\nComo reproduzir\n\nEsperado e observado\n\nEvidência e teste de regressão';
  if (!old && kind === 'Teste')
    x.notes =
      'Versão e ambiente\n\nComando ou roteiro\n\nResultado esperado\n\nResultado observado e evidência';
  if (t && id === 'GG-GROWTH-004') {
    keys.push('verdict');
    labels.verdict = 'Decisão explícita do dono em F5';
    types.verdict = ['', 'SEGUIR', 'ITERAR', 'PARAR'];
  }
  const multiline =
    'deps files acceptance solution why player risk tests alternatives evidence notes answer title recommendation options'.split(
      ' ',
    );
  const fields = keys
    .map((k) =>
      field(
        k,
        labels[k],
        k === 'status' && status ? status : Array.isArray(x[k]) ? x[k].join('\n') : x[k],
        types[k] || (multiline.includes(k) ? 'area' : 'text'),
        !'deps files order deadline decision alternatives risk metric tests cost player answer link notes evidence verdict'
          .split(' ')
          .includes(k),
      ),
    )
    .join('');
  modal(
    old ? x.id : 'Novo registro',
    `<p>${t || d ? 'Plano público · não inclua dados privados.' : 'Registro privado · use apenas dados agregados.'}</p>${
      t && old
        ? `<div class="row">${btn('prompt', 'Gerar prompt', id)}${p.tasks
            .filter((o) => o.deps.includes(id))
            .map((o) => btn('task', 'Libera ' + o.id, o.id))
            .join('')}</div><p>Bloqueios · ${esc(blocked(p, x).join(', ') || 'nenhum')}</p>`
        : ''
    }<form id="edit">${!old && (t || d) ? field('id', t ? 'ID · GG-AREA-000' : 'ID · D-00') : ''}${fields}${submit('Salvar')}</form>`,
  );
  $('#edit').onsubmit = async (e) => {
    e.preventDefault();
    try {
      const obj = { ...x, ...Object.fromEntries(new FormData(e.target)) };
      if (t) {
        for (const k of ['deps', 'files', 'acceptance'])
          obj[k] = obj[k]
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean);
        obj.order = obj.order ? Number(obj.order) : null;
        for (const k of ['decision', 'deadline', 'alternatives', 'evidence', 'verdict']) if (!obj[k]) delete obj[k];
        if (id === 'GG-GROWTH-004' && obj.status === 'DONE' && !obj.verdict)
          throw Error('Registre a decisão do dono para concluir F5.');
        if (
          obj.status === 'DONE' &&
          old?.status !== 'DONE' &&
          !confirm('Todos os critérios foram verificados?')
        )
          return;
      }
      if (d && !obj.answer) obj.answer = null;
      if (d && obj.status === 'APROVADA' && !obj.answer) throw Error('Registre a resposta do dono.');
      const copy = structuredClone(data()),
        arr = t ? copy.plan.tasks : d ? copy.plan.decisions : copy.records;
      if (old?.data && old.kind !== obj.kind) throw Error('Preserve a categoria do resultado.');
      if (old) arr[arr.findIndex((v) => v.id === id)] = obj;
      else if (t || d) arr.push(obj);
      else arr.unshift(obj);
      await commit(copy);
    } catch (err) {
      fail(err);
    }
  };
}
const ranks = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'],
  languages = ['Neutral', 'Python', 'Rust', 'JavaScript', 'Go', 'Mixed'];
const rules = ['formula', 'Fórmula', 'fame', ['fame', 'impact']],
  runs = [
    ['n', 'Repetições · até 100.000', 1000],
    ['seed', 'Semente', 1234],
  ];
const modes = {
  'Batalhas 3v3': [
    'battle',
    '180 cartas por lado, sorteadas por raridade final. A desafia B. Neutral desativa sinergias, Mixed usa Python, Rust e Go. Treino limitado pelo motor. O controle troca B por neutros com os mesmos atributos. Inclui passivas e tipos. Frequências de eventos são descritivas.',
    'systems/BATTLE',
    ...runs,
    ['a', 'Trio A', 'Legendary', ranks],
    ['b', 'Trio B', 'Rare', ranks],
    ['la', 'Stack A', 'Neutral', languages],
    ['lb', 'Stack B', 'Python', languages],
    ['ta', 'Treino A', 0],
    ['tb', 'Treino B', 0],
    rules,
    ['boost', 'Ajuste experimental de ATK A (%) · ±50', 0],
  ],
  Packs: [
    'packs',
    'Probabilidades por pack antes da promoção por estrelas. A simulação aplica a garantia mínima e o pity sequencial. Considera todas as entregas bem-sucedidas.',
    'systems/PACKS_AND_ECONOMY',
    ...runs,
    ['id', 'Pack', 'javascript-coven', []],
    ['pity', 'Packs sem lendária · 0 a 29', 0],
  ],
  Cartas: [
    'card',
    'Perfil sintético. A fórmula atual é fame. Compare com impact sem mudar o jogo.',
    'systems/CARDS_AND_GITHUB',
    ['followers', 'Seguidores', 800],
    ['totalStars', 'Estrelas', 12000],
    ['publicRepos', 'Repositórios', 32],
    ['publicGists', 'Gists', 5],
    ['totalForks', 'Forks', 500],
    ['accountAgeYears', 'Anos de conta', 6],
    rules,
  ],
  'Retenção e F5': [
    'gate',
    'Somente pessoas externas que concluíram o primeiro Repo do Dia e já tiveram sete dias de observação. Exclua conhecidos e recompensas automáticas. A recomendação D-06 exige 100 pessoas, D1 ≥ 20% e D7 ≥ 6%. A decisão continua com o dono.',
    'product/ANALYTICS',
    ['n', 'Pessoas elegíveis', ''],
    ['d1', 'Voltaram no D1', ''],
    ['d7', 'Voltaram no D7', ''],
    ['wac', 'WAC3 · ≥ 3 dias na semana', ''],
    ['source', 'Período e fonte', '', 'text'],
  ],
  Economia: [
    'economy',
    'Cenário de fluxo constante em BITS por jogador. Sem sorteios ou pagamentos reais. Separe concessões automáticas das ações voluntárias.',
    'systems/PACKS_AND_ECONOMY',
    ['users', 'Jogadores', 100],
    ['days', 'Dias', 30],
    ['start', 'Saldo inicial', 0],
    ['earn', 'Ganho voluntário por dia', 659],
    ['auto', 'Crédito automático por dia', 0],
    ['out', 'Outros gastos por dia', 0],
    ['id', 'Pack', 'javascript-coven', []],
    ['buy', 'Packs desejados por dia', 2],
  ],
  Custos: [
    'cost',
    'Hipótese mensal editável em dólar e real. Planos contratados e consumo atuais desconhecidos. Valores de referência de dezembro de 2026.',
    'product/COSTS',
    ['users', 'DAU', 100],
    ['host', 'Vercel · US$', 20],
    ['db', 'Neon · US$', 7],
    ['extra', 'Outros fixos · US$', 0],
    ['rate', 'Câmbio · R$/US$', 5.85],
    ['per', 'R$ por usuário por dia', 0],
    ['income', 'Receita mensal hipotética · R$', 0],
  ],
  GitHub: [
    'github',
    'Registre uma janela manual agregada da API Search. Referência de dezembro de 2026. Não há conexão com tokens ou com produção.',
    'product/COSTS',
    ['limit', 'Limite de buscas por minuto', 30],
    ['used', 'Buscas no último minuto', ''],
    ['errors', 'Erros de limite', ''],
    ['source', 'Janela e fonte', '', 'text'],
  ],
  'Meta competitivo': [
    'meta',
    'Importe contagens por composição no mesmo recorte. Partidas espelho devem contar uma vitória em duas aparições.',
    'systems/BATTLE',
    ['name', 'Composição', '', 'text'],
    ['all', 'Aparições de todos os times', ''],
    ['n', 'Aparições desta composição', ''],
    ['wins', 'Vitórias desta composição', ''],
  ],
};
function logbook(ks) {
  const rows = state.records.filter((r) => ks.includes(r.kind));
  return `<section><div class="row between"><h2>Registros privados · ${rows.length}</h2>${ks.map((k) => btn('add', '＋ ' + k, k)).join('')}</div>${rows.map(recLine).join('') || '<p>Sem evidências registradas nesta categoria.</p>'}</section>`;
}
function lab() {
  const [mode, help, path, ...fields] = modes[page];
  const official =
    page === 'Retenção e F5'
      ? `<section><h2>O que conta como retorno</h2><p>WAC3 mede quantas pessoas terminam o desafio em três dias distintos na semana. A auditoria de março não mede o Repo do Dia.</p>${todo(task('GG-GROWTH-004'))}</section>`
      : '';
  return (
    title(page, link('docs/' + path + '.md', 'Consultar regras')) +
    `<div class="cols"><section><h2>${['gate', 'github', 'meta'].includes(mode) ? 'Dados agregados' : 'Cenário local'}</h2><p>${help}</p><form id="lab">${fields.map(([k, l, v, t]) => field(k, l, v, k === 'id' ? ref.packs.map((p) => [p.id, p.name + ' · ' + p.cost + ' BITS']) : t || 'number')).join('')}${submit('Calcular')}</form></section><section><h2>Resultado</h2><div id="result"><p>Preencha o cenário para ver os resultados.</p></div></section></div>` +
    official +
    (mode === 'battle' ? '<section><h2>Experimento de referência · 100 mil partidas</h2><p>Raras de Python venceram 24,37% contra lendárias neutras. Com as raras neutras, foram 7,92%. Semente 1234, fame, sem treino. A diferença inclui efeitos de tipo e passivas.</p>' + link('tools/dev-center/REPORT.md', 'Ver análise') + '</section>' : '') +
    logbook(page === 'Retenção e F5' ? [page, 'Decisão F5', 'Métrica'] : [page === 'Custos' ? 'Custo' : page])
  );
}
async function calculate(form) {
  const [mode] = modes[page],
    params = Object.fromEntries(
      [...new FormData(form)].map(([k, v]) => [k, form.elements[k].type === 'number' ? Number(v) : v]),
    );
  const out = $('#result');
  let result;
  const { n, users, days, all, wins, used, limit } = params;
  if (
    Object.entries(params).some(
      ([k, v]) =>
        typeof v === 'number' &&
        (!Number.isFinite(v) ||
          v > 1e9 ||
          (v < 0 && k !== 'boost') ||
          (!Number.isInteger(v) && !['cost', 'card'].includes(mode))),
    )
  )
    throw Error('Confira os valores e use contagens inteiras não negativas.');
  if (mode === 'gate') result = { ...gate(params), WAC3: params.wac };
  else if (mode === 'cost') {
    const total = (params.host + params.db + params.extra) * params.rate + params.per * users * 30;
    result = {
      'R$ por mês': total.toFixed(2),
      'R$ por ano': (12 * total).toFixed(2),
      'R$ por DAU/mês': users ? (total / users).toFixed(2) : '—',
      'Saldo mensal em R$': (params.income - total).toFixed(2),
    };
  } else if (mode === 'economy') {
    const price = ref.packs.find((p) => p.id === params.id).cost;
    if (!price || days > 3650 || users > 1000000)
      throw Error('Use um pack pago, até 3.650 dias e um milhão de jogadores.');
    let balance = params.start,
      count = 0,
      spent = 0;
    for (let i = 0; i < days; i++) {
      balance += params.earn + params.auto;
      const spend = Math.min(balance, params.out);
      spent += spend;
      balance -= spend;
      const purchased = Math.min(Math.floor(balance / price), params.buy);
      count += purchased;
      balance -= purchased * price;
    }
    result = {
      'Saldo final individual': balance,
      'Packs por pessoa': count,
      'Emissão total': users * days * (params.earn + params.auto),
      'Remoção total': users * (spent + count * price),
      'Variação líquida': users * (balance - params.start),
    };
  } else if (mode === 'github') {
    if (!limit) throw Error('Informe o limite');
    result = {
      Uso: ((100 * used) / limit).toFixed(1) + '%',
      Disponível: Math.max(0, limit - used),
      Alerta:
        used >= limit || params.errors
          ? 'Limite ou erros'
          : used >= limit * 0.7
            ? 'Atenção'
            : 'Abaixo de 70%',
    };
  } else if (mode === 'meta') {
    if (!n || n > all || wins > n) throw Error('Confira a amostra');
    result = { Presença: ((100 * n) / all).toFixed(2) + '%', 'Vitórias · IC 95%': interval(wins, n) };
  } else {
    controller?.abort();
    controller = new AbortController();
    out.innerHTML = 'Simulando… ' + btn('cancel', 'Cancelar');
    try {
      result = (await api('lab', { mode, params }, controller.signal)).result;
    } catch (e) {
      out.textContent = e.name === 'AbortError' ? 'Cancelado' : e.message;
      return;
    }
    if (!out.isConnected) return;
  }
  last = {
    id: crypto.randomUUID(),
    kind: page === 'Custos' ? 'Custo' : page,
    date: day(),
    title: page + ' · ' + (params.source || params.name || params.id || params.n || day()),
    status: result['Leitura preliminar'] || 'Calculado',
    notes:
      Object.entries(result)
        .map((x) => x.join(' · '))
        .join('\n') +
      '\n\n' +
      JSON.stringify({ mode, params }, null, 2),
    data: params,
    link: modes[page][2],
  };
  out.innerHTML =
    Object.entries(result)
      .map(([k, v]) => `<div class="line"><div>${esc(k)}</div><b class="green">${esc(v)}</b></div>`)
      .join('') + btn('keep', 'Salvar resultado', '', 'primary');
}

const sections = {
  'Bugs e QA': [
    ['Bug', 'Teste'],
    ['QA', 'SEC', 'UI'],
    ['testing/QA_AND_PLAYTESTS', 'AUDIT_FINDINGS'],
  ],
  'Repo do Dia': [
    ['Repo do Dia', 'Experimento'],
    ['PVE', 'QA'],
    ['experimental/MODES', 'GAME_VISION'],
  ],
  Playtests: [['Playtest'], ['QA'], ['testing/QA_AND_PLAYTESTS', 'systems/PLAYER_EXPERIENCE']],
  Experimentos: [
    ['Experimento', 'Métrica'],
    ['ANALYTICS', 'GROWTH'],
    ['product/ANALYTICS', 'product/GROWTH', 'product/MARKET'],
  ],
  Ideias: [['Ideia'], ['LAB', 'RUN'], ['experimental/INNOVATION_LAB', 'experimental/MODES']],
  Riscos: [
    ['Risco'],
    ['SEC', 'INFRA', 'GITHUB'],
    ['backup', 'product/PRIVACY_AND_LICENSING', 'CURRENT_STATE_AUDIT'],
  ],
  Engenharia: [
    ['Integração'],
    ['CORE', 'ADMIN', 'INFRA'],
    ['architecture/ARCHITECTURE', 'architecture/DEV_CENTER', 'systems/CARDS_AND_GITHUB', 'product/COSTS'],
  ],
  Histórico: [['Versão', 'Sessão'], [], ['PROJECT_STATUS']],
  Missões: [['Sessão'], [], ['planning/NEXT_MISSION']],
};
function area() {
  const [ks, tags, paths] = sections[page],
    p = state.plan;
  const tasks = page === 'Missões' ? queue(p) : p.tasks.filter((t) => tags.includes(t.id.split('-')[1]));
  let extra = '';
  if (page === 'Engenharia')
    extra = `<section><h2>Arquitetura do jogo</h2><div class="row">${['Navegador', 'Next.js · API', 'Serviços', 'Prisma', 'Neon'].map((x) => pill(x, 'blue')).join(' → ')}</div><p>GitHub fornece perfis e busca. GitHub e Google permitem autenticação. Vercel hospeda a aplicação e GitHub Actions executa CI e backup. Disponibilidade externa não conferida.</p>${link('prisma/schema.prisma', 'Modelos e relações')}<details><summary>Rotas e testes locais</summary><pre>${esc(ref.files.filter((f) => f.startsWith('src/')).join('\n'))}</pre></details></section>`;
  if (page === 'Histórico')
    extra = `<section><h2>Git · branch local</h2><pre>${esc(ref.history.join('\n'))}</pre></section>`;
  if (page === 'Missões')
    extra = `<section><h2>Próximo trabalho liberado</h2><pre>${esc(prompt(p, tasks[0]))}</pre>${tasks.length ? btn('prompt', 'Gerar prompt', tasks[0].id, 'primary') : ''}</section>`;
  if (page === 'Repo do Dia')
    extra =
      '<section><h2>Hipótese aprovada para teste · D-04</h2><p>Uma equipe emprestada enfrenta o mesmo repositório para todos. Observe se a pessoa entende o rival, troca uma carta depois de perder e retorna sem lembrete. Diversão ainda sem validação.</p></section>';
  return (
    title(page) +
    `<div class="row">${paths.map((x) => link('docs/' + x + '.md', x.split('/').pop())).join('')}</div><br>` +
    extra +
    logbook(ks) +
    (tasks.length ? `<section><h2>Plano oficial</h2>${tasks.map(todo).join('')}</section>` : '')
  );
}
function systems() {
  const inventory = [
    ['Cartas e raridade','Testes locais','Seguidores definem a faixa. Estrelas podem promover a carta.','systems/CARDS_AND_GITHUB','Cartas'],
    ['Packs e garantia','Testes locais','Sorteio uniforme dentro do filtro e garantia de lendária. Resiliência da reserva permanece aberta.','systems/PACKS_AND_ECONOMY','Packs'],
    ['Combate automático','Simulado','Composição, ordem, tipo, treino e sinergias afetam o resultado.','systems/BATTLE','Batalhas 3v3'],
    ['BITS e progressão','Testes parciais','O ledger registra entradas e saídas. Pagamentos automáticos distorcem atividade.','systems/PACKS_AND_ECONOMY','Economia'],
    ['Primeira sessão','Atritos documentados','Conferir sobreposição no tutorial, equipe e replay móvel.','systems/PLAYER_EXPERIENCE','Bugs e QA'],
    ['Liga e social','Implementados','A utilidade de uma liga depende de participantes recorrentes.','systems/RETENTION_AND_SOCIAL','Meta competitivo'],
    ['Minha carta','Planejado · F3','Testar identidade como porta de entrada antes do cadastro.','product/GROWTH','Experimentos'],
    ['Repo do Dia','Hipótese · D-04','Desafio comum com equipe emprestada. Validar retorno voluntário.','experimental/MODES','Repo do Dia'],
    ['Medição','Parcial','Separar conclusão, retorno e compartilhamento.','product/ANALYTICS','Retenção e F5'],
    ['Serviços e banco','Operação não verificada','Rotas, autenticação, modelos e limites externos.','architecture/ARCHITECTURE','Engenharia'],
    ['Mercado','Pesquisa','Comparar a promessa inicial e o motivo para voltar.','product/MARKET','Ideias'],
    ['Monetização','Aguarda D-10','Nenhuma cobrança autorizada.','product/MONETIZATION','Custos'],
  ];
  return title(page, link('docs/GAME_DESIGN_DOCUMENT.md','Documento de design')) +
    '<div class="grid">' + inventory.map(([name,status,summary,doc,dest]) =>
      `<section>${pill(status)}<h2>${name}</h2><p>${summary}</p><div class="row">${link('docs/'+doc+'.md','Fonte')}${btn('go',dest,dest)}</div></section>`
    ).join('') + '</div>';
}
function documentView() {
  const content = ref.docs[docPath] || '';
  return (
    title('Documentação') +
    `<section><label>Enciclopédia · ${Object.keys(ref.docs).length} fontes<select id="doc">${opts(Object.keys(ref.docs), docPath)}</select></label><div class="prose">${esc(
      content,
    )
      .replace(/^#{1,2} (.*)$/gm, '<h2>$1</h2>')
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')}</div></section>`
  );
}
function render() {
  $('nav').innerHTML = Object.entries(groups)
    .map(
      ([g, items]) =>
        `<small>${g}</small>` +
        Object.entries(items)
          .map(([s, k]) => btn('go', icon(k) + s, s, s === page ? 'active' : ''))
          .join(''),
    )
    .join('');
  $('#crumb').textContent =
    Object.keys(groups).find((k) => Object.hasOwn(groups[k], page)) + '   /   ' + page;
  $('#sync').textContent = '↻ Atualizar';
  const p = state.plan;
  if (page === 'Visão geral') view.innerHTML = home();
  else if (page === 'Sistemas') view.innerHTML = systems();
  else if (page in modes) view.innerHTML = lab();
  else if (page in sections) view.innerHTML = area();
  else if (page === 'Decisões')
    view.innerHTML =
      title(page, btn('decision', '＋ Decisão', '', 'primary')) +
      `<section>${p.decisions.map(decisionLine).join('')}</section>`;
  else if (page === 'Documentação') view.innerHTML = documentView();
  else if (page === 'Dados e backups')
    view.innerHTML =
      title(page) +
      `<section><h2>Revisão ${state.revision.slice(0, 10)}</h2><p>JSON e relatório contêm registros privados. CSV inclui apenas tarefas. Importar ou restaurar substitui o plano e registros, com backup prévio.</p><div class="row">${['JSON', 'CSV', 'Markdown'].map((x) => btn('export', x, x)).join('')}${btn('print', 'Imprimir relatório')}${btn('backup', 'Criar backup', '', 'primary')}</div><br><label>Importar exportação JSON<input type="file" id="upload" accept=".json"></label></section><section><h2>Histórico de backups</h2>${state.backups.map((x) => line('restore', new Date(Number(x.split('-')[0])).toLocaleString('pt-BR'), x, x, 'Restaurar')).join('') || 'Sem cópias.'}</section>` +
      logbook(kinds);
  else view.innerHTML = planning();
}
function go(s) {
  controller?.abort();
  dlg.close();
  page = s;
  filters = {};
  if (matchMedia('(max-width:940px)').matches) document.body.classList.remove('compact');
  render();
  window.scrollTo(0, 0);
}
function results(q) {
  const match = (s) => s.toLowerCase().includes(q.toLowerCase());
  $('#results').innerHTML =
    Object.values(groups)
      .flatMap(Object.keys)
      .filter(match)
      .map((s) => line('go', s, 'Seção', s))
      .join('') +
      state.plan.tasks
        .filter((t) => match(JSON.stringify(t)))
        .map(todo)
        .join('') +
      state.plan.decisions
        .filter((d) => match(JSON.stringify(d)))
        .map(decisionLine)
        .join('') +
      state.records
        .filter((r) => match(JSON.stringify(r)))
        .map(recLine)
        .join('') +
      Object.entries(ref.docs)
        .filter((x) => match(x.join(' ')))
        .map(([s, c]) => line('doc', s, c.split('\n').find(match)?.slice(0, 120), s))
        .join('') || 'Sem resultados.';
}
function download(format) {
  const csv = (s) =>
    '"' + (/^[\s]*[=+@-]/.test(String(s)) ? "'" : '') + String(s ?? '').replaceAll('"', '""') + '"';
  const keys = Array.from(new Set(state.plan.tasks.flatMap(Object.keys)));
  const text =
    format === 'JSON'
      ? JSON.stringify(data(), null, 2)
      : format === 'Markdown'
        ? report(state)
        : '\uFEFF' +
          [keys, ...state.plan.tasks.map((t) => keys.map((k) => t[k]))]
            .map((row) => row.map(csv).join(';'))
            .join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  a.download = 'gitgacha-' + day() + '.' + (format === 'Markdown' ? 'md' : format.toLowerCase());
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function load() {
  [state, ref] = await Promise.all([api('state'), api('reference')]);
  render();
}
const actions = {
  menu: () => document.body.classList.toggle('compact'),
  close: () => dlg.close(),
  go,
  reload: () => location.reload(),
  search: () => {
    modal(
      'Busca global',
      '<input id="find" aria-label="Buscar" placeholder="Tarefas, decisões, documentos…"><div id="results"></div>',
    );
    $('#find').focus();
    results('');
  },
  task: (id) => edit('task', id),
  new: () => edit('task'),
  decision: (id) => edit('decision', id),
  add: (k) => edit(k),
  record: (id) => edit('record', id),
  prompt: (id) =>
    modal(
      'Missão para Codex ou Claude Code',
      `<pre id="prompt">${esc(prompt(state.plan, task(id)))}</pre>${btn('copy', 'Copiar prompt', '', 'primary')}`,
    ),
  copy: async () => {
    await navigator.clipboard.writeText($('#prompt').textContent);
    dlg.close();
    toast('Prompt copiado');
  },
  reset: () => go(page),
  doc: (f) => {
    docPath = f;
    go('Documentação');
  },
  keep: async () => {
    if (!record(last.id)) await commit({ ...data(), records: [last, ...state.records] });
  },
  cancel: () => controller?.abort(),
  export: download,
  print: () => {
    modal('Relatório', `<pre>${esc(report(state))}</pre>`);
    window.print();
  },
  backup: async () => {
    await api('backup', {});
    state = await api('state');
    render();
    toast('Backup criado');
  },
  restore: (name) => {
    if (confirm('Restaurar o plano e os registros desta cópia?')) return commit(null, 'restore', name);
  },
};
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-act]');
  if (!b) {
    if (e.target === dlg && e.clientX < dlg.getBoundingClientRect().left) dlg.close();
    return;
  }
  try {
    await actions[b.dataset.act](b.dataset.v);
  } catch (err) {
    fail(err);
  }
});
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    actions.search();
  }
  if (e.key === 'Escape' && matchMedia('(max-width:940px)').matches)
    document.body.classList.remove('compact');
});
document.addEventListener('input', ({ target: t }) => {
  if (t.id === 'find') results(t.value);
  if (t.id === 'q' || t.dataset.filter) {
    filters[t.dataset.filter || 'q'] = t.value;
    $('#list').innerHTML = list();
  }
});
document.addEventListener('change', async ({ target: t }) => {
  if (t.id === 'doc') actions.doc(t.value);
  if (t.id === 'upload' && t.files.length)
    try {
      if (t.files[0].size > 3900000) throw Error('Arquivo muito grande');
      const d = JSON.parse(await t.files[0].text());
      if (
        confirm(
          'Substituir pelo arquivo com ' +
            d.plan.tasks.length +
            ' tarefas e ' +
            d.records.length +
            ' registros?',
        )
      )
        await commit(d, 'import');
    } catch (e) {
      fail(e);
    }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id === 'lab') calculate(e.target).catch(fail);
});
document.addEventListener('dragstart', (e) => {
  if (e.target.draggable) e.dataTransfer.setData('text/plain', e.target.dataset.v);
});
document.addEventListener('dragover', (e) => {
  if (e.target.closest('[data-drop]')) e.preventDefault();
});
document.addEventListener('drop', (e) => {
  const col = e.target.closest('[data-drop]'),
    id = e.dataTransfer.getData('text/plain');
  if (col && task(id)) {
    e.preventDefault();
    edit('task', id, col.dataset.drop);
  }
});
load().catch(fail);
setInterval(async () => {
  if (!state || document.hidden) return;
  try {
    const x = await api('state');
    if (x.revision !== state.revision) $('#sync').textContent = 'Alteração externa · recarregar';
  } catch {
    $('#sync').textContent = 'Sem conexão';
  }
}, 12000);
