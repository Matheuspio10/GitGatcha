'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { CaretDown, CaretUp, Check, Heart, Shield, Skull, Sword } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import { useGameText } from '@/i18n/gameText';
import { sizedAvatar } from '@/lib/avatarUrl';
import { cardPassive, cardPassiveMessage, type CombatLanguage } from '@/lib/battleConfig';
import { languageStyle } from '@/lib/cardVisuals';
import { ANONYMOUS_DEV_AVATAR } from '@/lib/devRemoval';
import { ageYears, costNow, edge, MAX_COST, type Attempt, type DailyRepoChallenge, type Duel, type RivalPhase, type Standing } from '@/lib/dailyRepo';
import type { Rarity } from '@/lib/rarity';

/** What the screen shows of a borrowed developer. */
export interface ShownDev {
  name: string;
  avatarUrl: string;
}

export const anonymousAvatar = ANONYMOUS_DEV_AVATAR;

/** One colour per place in the team, the same in the table, the plan and the stage. */
export const PLACE = [
  { bg: 'bg-indigo-400', border: 'border-indigo-400' },
  { bg: 'bg-amber-400', border: 'border-amber-400' },
  { bg: 'bg-pink-400', border: 'border-pink-400' },
] as const;

function LangHex({ language }: { language: string }) {
  const s = languageStyle(language);
  return <span aria-hidden className="gg-hex gg-hex--sm" style={{ '--gg-lang': s.color, '--gg-lang-ink': s.ink } as React.CSSProperties}>{s.abbr}</span>;
}

// ─── The table: who spends how much ───────────────────────────────────────────

/** Wins with HP to spare, wins with little left, or falls before the end. */
const costTone = (cost: number) => (cost > 100 ? 'bad' : cost > 80 ? 'ok' : 'good');
const TONE = {
  good: 'border-commit/60 bg-commit/15 text-commit',
  ok: 'border-amber-300/50 bg-amber-400/10 text-amber-200',
  bad: 'border-rose-400/40 bg-rose-500/10 text-rose-300',
} as const;

/** A cost or a sum of them; the plus says it is at least that. */
export const costLabel = (cost: number) => (cost >= MAX_COST ? `${MAX_COST}%+` : `${cost}%`);

/** Language advantage behind a number: it says why, at a glance. */
function EdgeIcon({ value }: { value: number }) {
  if (value === 1) return null;
  return value > 1 ? <CaretUp size={11} weight="fill" className="shrink-0" /> : <CaretDown size={11} weight="fill" className="shrink-0" />;
}

function CostCell({ cost, mult }: { cost: number; mult: number }) {
  return (
    <span className={clsx('flex h-9 w-full items-center justify-center gap-0.5 rounded-lg border font-mono text-sm font-bold tabular-nums', TONE[costTone(cost)])}>
      <EdgeIcon value={mult} />{costLabel(cost)}
    </span>
  );
}

/** Phones: name on its own line, then photo and numbers. Wider: all in one line. */
const COLUMNS = 'grid grid-cols-[2.25rem_repeat(3,minmax(0,1fr))] items-center gap-x-2 gap-y-1 sm:grid-cols-[2.25rem_minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]';

export function CostTable({ challenge, devs, picks, known, at, onToggle }: {
  challenge: DailyRepoChallenge;
  devs: ShownDev[];
  /** Offer indexes in team order. */
  picks: number[];
  /** The first of them, the ones the page plays ahead. */
  known: number[];
  /** Where the project stands after them: the numbers of everybody else are for that moment. */
  at: Standing;
  onToggle: (dev: number) => void;
}) {
  const t = useTranslations('dailyRepo');
  const full = picks.length === 3;
  return (
    <section>
      <p className="mb-2 px-1 text-[13px] leading-snug text-slate-300" aria-live="polite">
        {known.length > 0 ? t('table.captionLeft', { dev: devs[known[known.length - 1]].name }) : t('table.caption')}
      </p>
      <div className={clsx(COLUMNS, 'px-2.5 pb-1.5')}>
        <span className="sm:col-span-2" />
        {challenge.rival.map((p, i) => (
          <div key={p.key} className={clsx('flex min-w-0 flex-col items-center gap-0.5 text-center', i < at.phase && 'opacity-70')}>
            <LangHex language={p.language} />
            <p className="text-[13px] font-bold leading-tight text-white">{t('phase.short', { n: i + 1 })}</p>
            <p className="text-[12px] leading-tight text-slate-400">
              {i < at.phase ? t('phase.done') : i === at.phase && at.left < 100 ? t('phase.left', { left: at.left }) : p.language}
            </p>
          </div>
        ))}
      </div>
      <ul className="space-y-1.5">
        {devs.map((dev, i) => {
          const place = picks.indexOf(i);
          const picked = place >= 0;
          const { language } = challenge.offer[i];
          // Everyone keeps the numbers of the moment they enter, as far as the page plays ahead
          const costs = costNow(challenge, picked ? known.slice(0, place) : known, i);
          const spoken = costs.map((c, k) => (c === null ? null : `${t('phase.short', { n: k + 1 })} ${costLabel(c)}`)).filter(Boolean).join(', ');
          return (
            <li key={i}>
              <button
                type="button" onClick={() => onToggle(i)} aria-pressed={picked} disabled={full && !picked}
                aria-label={`${t('table.pick', { dev: dev.name, language, costs: spoken })}${picked ? ` ${t('table.place', { n: place + 1 })}` : ''}`}
                className={clsx(COLUMNS, 'w-full rounded-xl border-2 p-2 text-left transition-opacity', picked ? [PLACE[place].border, 'bg-white/5'] : 'border-slate-800 bg-slate-900/70 enabled:hover:border-slate-600', full && !picked && 'opacity-40')}
              >
                <span className="col-span-full flex min-w-0 items-baseline gap-2 sm:order-2 sm:col-span-1 sm:block">
                  <span className="block truncate text-[13px] font-bold leading-tight text-white">{dev.name}</span>
                  <span className="block shrink-0 text-[12px] leading-tight text-slate-400">{language}</span>
                </span>
                <span className="relative sm:order-1">
                  <img src={sizedAvatar(dev.avatarUrl, 36)} alt="" width={36} height={36} className="h-9 w-9 rounded-lg object-cover" />
                  {picked && <span className={clsx('absolute -left-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full font-mono text-[12px] font-extrabold text-ink-0', PLACE[place].bg)}>{place + 1}</span>}
                </span>
                {costs.map((c, k) => (
                  <span key={k} className={clsx('sm:order-3', picked && place < known.length && 'opacity-45')}>
                    {c === null
                      ? <span className="grid h-9 place-items-center text-slate-500"><Check size={16} weight="bold" /></span>
                      : <CostCell cost={c} mult={edge(challenge.offer[i], challenge.rival[k])} />}
                  </span>
                ))}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 px-1 text-[12px] text-slate-300">
        {(['good', 'ok', 'bad'] as const).map(k => (
          <span key={k} className="inline-flex items-center gap-1.5"><span className={clsx('h-3 w-3 rounded border', TONE[k])} /> {t(`table.legend.${k}`)}</span>
        ))}
        <span className="inline-flex items-center gap-1"><EdgeIcon value={2} /> {t('table.legend.strong')}</span>
        <span className="inline-flex items-center gap-1"><EdgeIcon value={0} /> {t('table.legend.weak')}</span>
      </p>
    </section>
  );
}

// ─── The plan: who takes what out of each phase ───────────────────────────────

/** Three bars, one per phase, filled by the developers who take it down. Used for the plan and for the result. */
export function PhaseBars({ duels, devs, lineup, open, compact }: {
  duels: Duel[];
  devs: ShownDev[];
  lineup: readonly number[];
  /** Shows a question mark on what nobody has taken yet. */
  open?: boolean;
  /** The three side by side on phones. */
  compact?: boolean;
}) {
  const t = useTranslations('dailyRepo');
  return (
    <div className={compact ? 'grid grid-cols-3 gap-2 lg:block lg:space-y-1.5' : 'space-y-1.5'}>
      {[0, 1, 2].map(phase => {
        const parts = duels.filter(d => d.phase === phase && d.phaseHp.start > d.phaseHp.end);
        const label = t('plan.bar', { n: phase + 1, parts: parts.map(d => t('plan.barPart', { dev: devs[d.dev].name, pct: d.phaseHp.start - d.phaseHp.end })).join(', ') || t('plan.barEmpty') });
        const done = parts.some(d => d.phaseHp.end === 0);
        return (
          <div key={phase} className={clsx(compact ? 'lg:flex lg:items-center lg:gap-2' : 'flex items-center gap-2')} role="img" aria-label={label}>
            <span className={clsx('block text-[12px] font-bold text-slate-300', compact ? 'mb-0.5 lg:mb-0 lg:w-14 lg:shrink-0' : 'w-14 shrink-0')} aria-hidden>{t('phase.short', { n: phase + 1 })}</span>
            <span className="relative flex h-6 min-w-0 flex-1 overflow-hidden rounded-md border border-slate-600 bg-black" aria-hidden>
              {parts.map((d, i) => {
                const width = d.phaseHp.start - d.phaseHp.end;
                const place = lineup.indexOf(d.dev);
                return (
                  <span key={i} className={clsx('flex h-full items-center justify-center overflow-hidden border-r border-black/50 font-mono text-[12px] font-extrabold text-ink-0', PLACE[place].bg)} style={{ width: `${width}%` }}>
                    {width >= (compact ? 45 : 22) ? `${width}%` : width >= 9 ? place + 1 : ''}
                  </span>
                );
              })}
              {open && !done && <span className="grid flex-1 place-items-center text-[13px] font-bold text-slate-400">?</span>}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** The same in words, one line per developer: the bars alone don't say who is who. */
export function WhoDidWhat({ duels, devs, lineup }: { duels: Duel[]; devs: ShownDev[]; lineup: readonly number[] }) {
  const t = useTranslations('dailyRepo.plan');
  return (
    <ul className="mt-2 space-y-1 text-[13px] text-slate-200">
      {lineup.map((dev, place) => {
        const parts = duels.filter(d => d.dev === dev && d.phaseHp.start > d.phaseHp.end)
          .map(d => t('tookPart', { pct: d.phaseHp.start - d.phaseHp.end, n: d.phase + 1 }));
        return (
          <li key={dev} className="flex items-start gap-2">
            <span className={clsx('mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[12px] font-extrabold text-ink-0', PLACE[place].bg)} aria-hidden>{place + 1}</span>
            <span className="min-w-0 [overflow-wrap:anywhere]"><b className="text-white">{devs[dev].name}</b>: {parts.join(', ') || t('tookNothing')}</span>
          </li>
        );
      })}
    </ul>
  );
}

// ─── Where the numbers come from ──────────────────────────────────────────────

/** The card numbers and powers behind the costs, folded: nobody needs them to play. */
export function WhyNumbers({ challenge, devs, date }: { challenge: DailyRepoChallenge; devs: ShownDev[]; date: string }) {
  const t = useTranslations('dailyRepo');
  const battleText = useGameText('gameBattle');
  const passive = (language: CombatLanguage, rarity: Rarity) => {
    const m = cardPassiveMessage(language, rarity);
    return battleText(`${m.key}.desc`, cardPassive(language, rarity).desc, m.values);
  };
  const stats = (s: { atk: number; def: number; hp: number }) => (
    <span className="inline-flex items-center gap-2 font-mono text-[12px] text-slate-200">
      <span className="inline-flex items-center gap-0.5" title={t('atk')}><Sword size={12} weight="fill" color="#ff5a5f" /><span className="sr-only">{t('atk')} </span>{s.atk}</span>
      <span className="inline-flex items-center gap-0.5" title={t('def')}><Shield size={12} weight="fill" color="#4f9dff" /><span className="sr-only">{t('def')} </span>{s.def}</span>
      <span className="inline-flex items-center gap-0.5" title={t('hp')}><Heart size={12} weight="fill" color="#3ddc97" /><span className="sr-only">{t('hp')} </span>{s.hp}</span>
    </span>
  );
  const phaseFact = (p: RivalPhase) => (p.key === 'issues' ? t('phase.issues.fact', { count: challenge.facts.openIssues })
    : p.key === 'debt' ? t('phase.debt.fact', { years: Math.floor(ageYears(challenge.facts)) }) : t('phase.release.fact', { count: challenge.facts.contributors }));
  const against = (language: CombatLanguage, test: (mult: number) => boolean) =>
    [...new Set(challenge.rival.filter(p => test(edge({ language }, p))).map(p => p.language))].join(', ');
  return (
    <details className="rounded-xl border border-slate-800 bg-slate-900/60 px-3">
      <summary className="min-h-11 cursor-pointer py-3 text-[13px] font-bold text-slate-200">{t('why.title')}</summary>
      <div className="space-y-3 pb-3 text-[13px] leading-snug text-slate-300">
        <p>{t('why.text')}</p>
        <ul className="space-y-2">
          {challenge.rival.map((p, i) => (
            <li key={p.key}>
              <span className="flex flex-wrap items-center gap-x-2"><b className="text-white">{t('phase.short', { n: i + 1 })}: {t(`phase.${p.key}.name`)}</b> {stats(p)}</span>
              {p.language}, {phaseFact(p)}. {passive(p.language, 'Rare')}
            </li>
          ))}
        </ul>
        <ul className="space-y-2 border-t border-slate-800 pt-3">
          {challenge.offer.map((d, i) => {
            const strong = against(d.language, m => m > 1);
            const weak = against(d.language, m => m < 1);
            return (
              <li key={i}>
                <span className="flex flex-wrap items-center gap-x-2"><b className="text-white">{devs[i].name}</b> {stats(d)}</span>
                {[d.language, strong && t('why.strong', { langs: strong }), weak && t('why.weak', { langs: weak })].filter(Boolean).join(', ')}. {passive(d.language, d.rarity)}
              </li>
            );
          })}
        </ul>
        <p className="border-t border-slate-800 pt-3 text-slate-400">{t('why.fictional', { date })}</p>
      </div>
    </details>
  );
}

// ─── The battle, one duel at a time ───────────────────────────────────────────

/** Timeline of a duel on the stage, in milliseconds: enter, trade blows, fall. */
const ENTER_MS = 350;
const FIGHT_MS = 1400;
const FALL_MS = 850;

/** 0 while the fighters enter, then up to 1 as the blows land. */
function useBlows(): number {
  const [share, setShare] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const x = Math.min(1, Math.max(0, (now - start - ENTER_MS) / FIGHT_MS));
      setShare(x);
      if (x < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return share;
}

function Fighter({ side, name, language, face, hp, share }: {
  side: 'dev' | 'phase';
  name: string;
  language: string;
  face?: string;
  hp: Duel['devHp'];
  share: number;
}) {
  const over = share >= 1;
  const down = over && hp.end <= 0;
  const fighting = share > 0 && !over;
  const lang = languageStyle(language);
  const towards = side === 'dev' ? 1 : -1;
  const value = Math.round(hp.start + (hp.end - hp.start) * share);
  return (
    <motion.div
      initial={{ x: -60 * towards, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: ENTER_MS / 1000, ease: 'easeOut' }}
      className="flex min-w-0 flex-1 flex-col items-center"
    >
      <motion.div
        animate={down
          ? { x: -14 * towards, y: 10, rotate: -10 * towards, filter: 'grayscale(1) brightness(0.55)' }
          : fighting ? { x: [0, 12 * towards, 0], y: 0, rotate: 0, filter: 'grayscale(0) brightness(1)' }
            : { x: 0, y: 0, rotate: 0, filter: 'grayscale(0) brightness(1)' }}
        transition={fighting && !down ? { x: { duration: 0.35, repeat: Infinity, ease: 'easeInOut' } } : { duration: 0.35 }}
        className="relative grid h-24 w-24 place-items-center"
      >
        {side === 'dev'
          ? <img src={sizedAvatar(face, 96)} alt="" width={96} height={96} className="h-24 w-24 rounded-2xl border-2 border-commit/70 object-cover" />
          : <span className="gg-hex" style={{ '--s': '88px', '--gg-lang': lang.color, '--gg-lang-ink': lang.ink, fontSize: 28 } as React.CSSProperties}>{lang.abbr}</span>}
        {down && <Skull size={44} weight="fill" className="absolute text-white" aria-hidden />}
      </motion.div>
      <p className="mt-2 w-full truncate text-center text-sm font-bold text-white">{name}</p>
      <p className="text-center text-[13px] text-slate-400">{language}</p>
      <span className="mt-1.5 block h-2.5 w-full overflow-hidden rounded-full border border-slate-700 bg-black">
        <span className={clsx('block h-full rounded-full', side === 'dev' ? 'bg-commit' : 'bg-rose-400')} style={{ width: `${value}%` }} />
      </span>
      <p className="mt-1 font-mono text-base font-bold tabular-nums text-slate-100">{value}%</p>
    </motion.div>
  );
}

function StageDuel({ challenge, duel, devs }: { challenge: DailyRepoChallenge; duel: Duel; devs: ShownDev[] }) {
  const t = useTranslations('dailyRepo.phase');
  const share = useBlows();
  const phase = challenge.rival[duel.phase];
  return (
    <div className="flex items-start justify-center gap-6">
      <Fighter side="dev" name={devs[duel.dev].name} language={challenge.offer[duel.dev].language} face={devs[duel.dev].avatarUrl} hp={duel.devHp} share={share} />
      <Fighter side="phase" name={`${duel.phase + 1}. ${t(`${phase.key}.name`)}`} language={phase.language} hp={duel.phaseHp} share={share} />
    </div>
  );
}

/** Plays the duels in order and calls onDone. It never says who won before the last one. */
export function Stage({ challenge, attempt, devs, onDone }: { challenge: DailyRepoChallenge; attempt: Attempt; devs: ShownDev[]; onDone: () => void }) {
  const t = useTranslations('dailyRepo.stage');
  const [at, setAt] = useState(0);
  const last = at >= attempt.duels.length - 1;
  useEffect(() => {
    const timer = setTimeout(() => (last ? onDone() : setAt(at + 1)), ENTER_MS + FIGHT_MS + FALL_MS + (last ? 400 : 0));
    return () => clearTimeout(timer);
  }, [at, last, onDone]);
  return (
    <section aria-label={t('title')} className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 p-4">
      <div className="mb-5"><PhaseBars duels={attempt.duels.slice(0, at)} devs={devs} lineup={attempt.lineup} /></div>
      <StageDuel key={at} challenge={challenge} duel={attempt.duels[at]} devs={devs} />
      <button type="button" onClick={onDone} className="mx-auto mt-4 block rounded-lg px-4 py-3 text-sm font-semibold text-slate-300 underline underline-offset-4 hover:text-white">
        {t('skip')}
      </button>
    </section>
  );
}
