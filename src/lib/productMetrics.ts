/**
 * The weekly panel (docs/product/ANALYTICS.md), computed from what people did.
 * Pure: scripts/metrics.ts reads the rows and prints. Only totals come out.
 */
import { ACTION_EVENTS } from './productEvents';

/** A group smaller than this is not shown on its own: it would describe a person. */
export const MIN_GROUP = 5;
/** Below this many people a percentage says more than the data does. */
export const MIN_FOR_PERCENT = 50;

/** From this day on, every BITS movement has a row (bitsLedger.ts). */
export const HISTORY_SINCE = '2026-10-13';

/** People are "u:<user id>" or "a:<visitor id>"; days are "2026-12-24" (measureDay). */
export interface MetricRows {
  /** ProductEvent of the period, grouped by person, day, event and source. `firstAt` orders two in one day. */
  events: { person: string; day: string; name: string; src: string | null; count: number; firstAt: string }[];
  /** Days of the period with a voluntary action in the game's own tables (battles sent, BITS_REASON_IS_ACTION). */
  actions: { person: string; day: string }[];
  /** Days with any BITS row, automatic prizes included: only to say how many are left out. */
  bitsRows: { person: string }[];
  /**
   * Each person's first action and first visit ever, not just in the period: a
   * regular must not look new because the panel starts later than they did.
   */
  firsts: { person: string; kind: 'action' | 'visit'; day: string }[];
  /** Every account and the day it was created. */
  accounts: { person: string; day: string }[];
  /** Visitors who turned out to be a player. */
  links: { anon: string; user: string }[];
}

/** `hits` of `base` people. */
export interface Share { hits: number; base: number }

export interface WeekPanel {
  start: string;
  active: number;
  newcomers: number;
  d1: Share;
  d7: Share;
  d7OrLater: Share;
  dailyFinished: number;
  shares: number;
  blocked: number;
}

export interface Panel {
  weeks: WeekPanel[];
  funnel: { visited: number; acted: number; signedUp: number; battled: number; shared: number; cameBack: number };
  /** First arrival of each visitor, groups of MIN_GROUP or more. */
  sources: { src: string; people: number }[];
  /** People in the groups left out of `sources`. */
  smallSources: number;
  /** Accounts that only received BITS: they are not players. */
  onlyPaid: number;
}

export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** The Monday of the week of `day`. */
export function weekStart(day: string): string {
  return addDays(day, -((new Date(`${day}T00:00:00Z`).getUTCDay() + 6) % 7));
}

/** 95% confidence interval of a proportion (Wilson), in 0..1. */
export function wilson({ hits, base }: Share): [number, number] {
  if (base === 0) return [0, 1];
  const z = 1.96;
  const p = hits / base;
  const centre = p + (z * z) / (2 * base);
  const spread = z * Math.sqrt((p * (1 - p)) / base + (z * z) / (4 * base * base));
  const scale = 1 + (z * z) / base;
  return [Math.max(0, (centre - spread) / scale), Math.min(1, (centre + spread) / scale)];
}

/** The first day the panel needs rows from. */
export const panelStart = (today: string, weeks: number) => addDays(weekStart(today), -7 * (weeks - 1));

export function computePanel(rows: MetricRows, today: string, weeks: number, excluded: ReadonlySet<string> = new Set()): Panel {
  const from = panelStart(today, weeks);
  const userOf = new Map(rows.links.map(l => [l.anon, l.user]));
  const who = (person: string) => userOf.get(person) ?? person;
  const counts = (person: string) => !excluded.has(person);

  const events = rows.events.map(e => ({ ...e, person: who(e.person) })).filter(e => counts(e.person) && e.day >= from);
  const isAction = new Set<string>(ACTION_EVENTS);

  const actionDays = new Map<string, Set<string>>();
  const act = (person: string, day: string) => {
    if (!actionDays.has(person)) actionDays.set(person, new Set());
    actionDays.get(person)!.add(day);
  };
  for (const e of events) if (isAction.has(e.name)) act(e.person, e.day);
  for (const a of rows.actions) if (counts(a.person) && a.day >= from) act(a.person, a.day);

  // Day 0 is the person's first action ever. An account that never acted is not a player yet, and
  // must not enter the base on the day it finally acts as if it had come back
  const first = { action: new Map<string, string>(), visit: new Map<string, string>() };
  for (const f of rows.firsts) {
    const person = who(f.person);
    const seen = first[f.kind].get(person);
    if (counts(person) && (!seen || f.day < seen)) first[f.kind].set(person, f.day);
  }
  const accountDay = new Map(rows.accounts.map(a => [a.person, a.day]));
  // What the first accounts did was not all kept: they are not new, whenever they show up
  const start = new Map([...first.action].map(([person, day]) => {
    const created = accountDay.get(person);
    return [person, created && created < HISTORY_SINCE ? created : day] as const;
  }));

  const panelWeeks: WeekPanel[] = [];
  for (let w = 0; w < weeks; w++) {
    const monday = addDays(from, 7 * w);
    const next = addDays(monday, 7);
    const inWeek = (day: string) => day >= monday && day < next;
    const newcomers = [...start].filter(([, day]) => inWeek(day));
    /** Only who has had the whole of day `n` to come back. */
    const returned = (n: number, cameBack: (days: Set<string>, day0: string) => boolean): Share => {
      const base = newcomers.filter(([, day0]) => addDays(day0, n) < today);
      return { base: base.length, hits: base.filter(([person, day0]) => cameBack(actionDays.get(person) ?? new Set(), day0)).length };
    };
    const total = (name: string) => events.filter(e => e.name === name && inWeek(e.day)).reduce((sum, e) => sum + e.count, 0);
    panelWeeks.push({
      start: monday,
      active: [...actionDays.values()].filter(days => [...days].some(inWeek)).length,
      newcomers: newcomers.length,
      d1: returned(1, (days, day0) => days.has(addDays(day0, 1))),
      d7: returned(7, (days, day0) => days.has(addDays(day0, 7))),
      d7OrLater: returned(7, (days, day0) => [...days].some(d => d >= addDays(day0, 7))),
      dailyFinished: total('daily_finished'),
      shares: total('share_clicked'),
      blocked: new Set(events.filter(e => e.name === 'blocked' && inWeek(e.day)).map(e => e.person)).size,
    });
  }

  // People who arrived in these weeks: a player from before them is not a new visitor
  const visitors = [...first.visit].filter(([person, day]) => day >= from && (accountDay.get(person) ?? from) >= from);
  const isVisitor = new Set(visitors.map(([person]) => person));
  const did = (name: string) => {
    const people = new Set(events.filter(e => e.name === name).map(e => e.person));
    return visitors.filter(([person]) => people.has(person)).length;
  };

  const arrival = new Map<string, { firstAt: string; src: string }>();
  for (const e of events) {
    if (e.name !== 'landing_view' || !e.src || e.src === 'internal' || !isVisitor.has(e.person)) continue;
    const seen = arrival.get(e.person);
    if (!seen || e.firstAt < seen.firstAt) arrival.set(e.person, { firstAt: e.firstAt, src: e.src });
  }
  const bySource = new Map<string, number>();
  for (const { src } of arrival.values()) bySource.set(src, (bySource.get(src) ?? 0) + 1);
  const groups = [...bySource].map(([src, people]) => ({ src, people })).sort((a, b) => b.people - a.people || a.src.localeCompare(b.src));

  return {
    weeks: panelWeeks,
    funnel: {
      visited: visitors.length,
      acted: visitors.filter(([person]) => actionDays.has(person)).length,
      signedUp: did('signup_completed'),
      battled: did('battle_finished'),
      shared: did('share_clicked'),
      cameBack: visitors.filter(([person, day]) => [...(actionDays.get(person) ?? [])].some(d => d > day)).length,
    },
    sources: groups.filter(g => g.people >= MIN_GROUP),
    smallSources: groups.filter(g => g.people < MIN_GROUP).reduce((sum, g) => sum + g.people, 0),
    onlyPaid: new Set(rows.bitsRows.map(r => r.person).filter(p => counts(p) && !actionDays.has(p))).size,
  };
}

/** "3 de 20", and from MIN_FOR_PERCENT people on, the rate with its margin. */
export function shareText(share: Share): string {
  if (share.base === 0) return '-';
  const text = `${share.hits} de ${share.base}`;
  if (share.base < MIN_FOR_PERCENT) return text;
  const pct = (x: number) => Math.round(x * 100);
  const [low, high] = wilson(share);
  return `${text} (${pct(share.hits / share.base)}%, entre ${pct(low)} e ${pct(high)}%)`;
}

export function panelText(panel: Panel): string {
  const lines: [string, (w: WeekPanel) => string][] = [
    ['Pessoas com ação', w => String(w.active)],
    ['Novas', w => String(w.newcomers)],
    ['Voltaram no dia seguinte (D1)', w => shareText(w.d1)],
    ['Voltaram no 7º dia (D7)', w => shareText(w.d7)],
    ['Voltaram no 7º dia ou depois', w => shareText(w.d7OrLater)],
    ['Desafios terminados', w => String(w.dailyFinished)],
    ['Compartilhamentos', w => String(w.shares)],
    ['Pessoas barradas por limite', w => String(w.blocked)],
  ];
  const cells = [['Semana de', ...panel.weeks.map(w => `${w.start.slice(8)}/${w.start.slice(5, 7)}`)], ...lines.map(([label, cell]) => [label, ...panel.weeks.map(cell)])];
  const widths = cells[0].map((_, c) => Math.max(...cells.map(row => row[c].length)));
  const table = cells.map(row => row.map((cell, c) => (c === 0 ? cell.padEnd(widths[c]) : cell.padStart(widths[c]))).join('  ')).join('\n');

  const f = panel.funnel;
  const funnel: [string, number][] = [['Visitaram', f.visited], ['Fizeram algo no jogo', f.acted], ['Criaram conta', f.signedUp], ['Lutaram', f.battled], ['Compartilharam', f.shared], ['Voltaram em outro dia e jogaram', f.cameBack]];
  const sources = [...panel.sources.map(s => `  ${s.src.padEnd(12)} ${s.people}`), ...(panel.smallSources ? [`  outras, com menos de ${MIN_GROUP} pessoas cada: ${panel.smallSources}`] : [])];
  return [
    table,
    '',
    'Funil de quem chegou nestas semanas',
    ...funnel.map(([label, n]) => `  ${label.padEnd(32)} ${n}`),
    '',
    'De onde vieram',
    ...(sources.length ? sources : ['  nada registrado']),
    '',
    `Fora da conta: ${panel.onlyPaid} ${panel.onlyPaid === 1 ? 'conta que só recebeu' : 'contas que só receberam'} BITS automáticos.`,
  ].join('\n');
}
