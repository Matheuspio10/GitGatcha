'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { Check, Heart, Shield, Skull, Sword } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import { useGameText } from '@/i18n/gameText';
import { sizedAvatar } from '@/lib/avatarUrl';
import { cardPassive, cardPassiveMessage, type CombatLanguage } from '@/lib/battleConfig';
import { languageStyle } from '@/lib/cardVisuals';
import { ANONYMOUS_DEV_AVATAR } from '@/lib/devRemoval';
import { ageYears, edge, MAX_COST, type Attempt, type DailyRepoChallenge, type Duel, type RivalPhase, type Standing } from '@/lib/dailyRepo';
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

/** Comfortable, close to the limit, or can't beat it alone. */
const costTone = (cost: number) => (cost > 100 ? 'bad' : cost > 65 ? 'ok' : 'good');
const TONE = {
  good: 'border-commit/60 bg-commit/15 text-commit',
  ok: 'border-amber-300/50 bg-amber-400/10 text-amber-200',
  bad: 'border-rose-400/40 bg-rose-500/10 text-rose-300',
} as const;

const costLabel = (cost: number) => (cost >= MAX_COST ? `${MAX_COST}%+` : `${cost}%`);

function CostCell({ cost }: { cost: number }) {
  return <span className={clsx('grid h-9 w-full place-items-center rounded-lg border font-mono text-sm font-bold tabular-nums', TONE[costTone(cost)])}>{costLabel(cost)}</span>;
}

/** What a developer spends on what is still up of each phase; null when it is already beaten. */
export const costLeft = (cost: readonly number[], at: Standing) =>
  cost.map((c, i) => (i < at.phase ? null : i === at.phase ? Math.round((c * at.left) / 100) : c));

export function CostTable({ challenge, devs, picks, at, onToggle }: {
  challenge: DailyRepoChallenge;
  devs: ShownDev[];
  /** Offer indexes in team order. */
  picks: number[];
  /** Where the plan stands now: the numbers of the free developers are for what is left. */
  at: Standing;
  onToggle: (dev: number) => void;
}) {
  const t = useTranslations('dailyRepo');
  const full = picks.length === 3;
  // With the team complete, the standing is the one its last member faces
  const moved = at.phase > 0 || at.left < 100;
  const columns = 'grid grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))] items-center gap-1.5';
  return (
    <section>
      <div className={clsx(columns, 'items-end px-2 pb-1.5')}>
        <p className="text-[12px] leading-tight text-slate-400">{t(moved ? 'table.captionLeft' : 'table.caption')}</p>
        {challenge.rival.map((p, i) => {
          const done = i < at.phase;
          return (
            <div key={p.key} className={clsx('flex min-w-0 flex-col items-center gap-0.5 text-center', done && 'opacity-60')}>
              <LangHex language={p.language} />
              <p className="text-[13px] font-bold leading-tight text-white">{t('phase.short', { n: i + 1 })}</p>
              <p className="max-w-full truncate text-[12px] leading-tight text-slate-400">
                {done ? t('phase.done') : i === at.phase && at.left < 100 ? t('phase.left', { left: at.left }) : p.language}
              </p>
            </div>
          );
        })}
      </div>
      <ul className="space-y-1.5">
        {devs.map((dev, i) => {
          const place = picks.indexOf(i);
          const picked = place >= 0;
          const { language } = challenge.offer[i];
          // The last member is judged on what is left when they enter; the others already have their part in the plan
          const costs = picked && place < 2 ? challenge.cost[i] : costLeft(challenge.cost[i], at);
          const spoken = costs.map((c, k) => (c === null ? null : `${t('phase.short', { n: k + 1 })} ${costLabel(c)}`)).filter(Boolean).join(', ');
          return (
            <li key={i}>
              <button
                type="button" onClick={() => onToggle(i)} aria-pressed={picked} disabled={full && !picked}
                aria-label={picked ? t('table.unpick', { dev: dev.name }) : t('table.pick', { dev: dev.name, language, costs: spoken })}
                className={clsx(columns, 'w-full rounded-xl border-2 p-2 text-left transition-opacity', picked ? [PLACE[place].border, 'bg-white/5'] : 'border-slate-800 bg-slate-900/70 enabled:hover:border-slate-600', full && !picked && 'opacity-40')}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="relative shrink-0">
                    <img src={sizedAvatar(dev.avatarUrl, 36)} alt="" width={36} height={36} className="h-9 w-9 rounded-lg object-cover" />
                    {picked && <span className={clsx('absolute -left-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full font-mono text-[12px] font-extrabold text-ink-0', PLACE[place].bg)}>{place + 1}</span>}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-bold leading-tight text-white">{dev.name}</span>
                    <span className="block truncate text-[12px] leading-tight text-slate-400">{language}</span>
                  </span>
                </span>
                {costs.map((c, k) => (c === null
                  ? <span key={k} className="grid h-9 place-items-center text-slate-600"><Check size={16} weight="bold" /></span>
                  : <CostCell key={k} cost={c} />))}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 px-1 text-[12px] text-slate-300">
        {(['good', 'ok', 'bad'] as const).map(k => (
          <span key={k} className="inline-flex items-center gap-1.5"><span className={clsx('h-3 w-3 rounded border', TONE[k])} /> {t(`table.legend.${k}`)}</span>
        ))}
      </p>
    </section>
  );
}

// ─── The plan: who takes what out of each phase ───────────────────────────────

/** Three bars, one per phase, filled by the developers who take it down. Used for the plan and for the result. */
export function PhaseBars({ duels, devs, lineup, open }: {
  duels: Duel[];
  devs: ShownDev[];
  lineup: number[];
  /** Shows a question mark on what nobody has taken yet. */
  open?: boolean;
}) {
  const t = useTranslations('dailyRepo');
  return (
    <div className="space-y-1.5">
      {[0, 1, 2].map(phase => {
        const parts = duels.filter(d => d.phase === phase && d.phaseHp.start > d.phaseHp.end);
        const label = t('plan.bar', { n: phase + 1, parts: parts.map(d => t('plan.barPart', { dev: devs[d.dev].name, pct: d.phaseHp.start - d.phaseHp.end })).join(', ') || t('plan.barEmpty') });
        const done = parts.some(d => d.phaseHp.end === 0);
        return (
          <div key={phase} className="flex items-center gap-2" role="img" aria-label={label}>
            <span className="w-14 shrink-0 text-[12px] font-bold text-slate-300" aria-hidden>{t('phase.short', { n: phase + 1 })}</span>
            <span className="relative flex h-6 min-w-0 flex-1 overflow-hidden rounded-md border border-slate-600 bg-black" aria-hidden>
              {parts.map((d, i) => {
                const width = d.phaseHp.start - d.phaseHp.end;
                return (
                  <span key={i} className={clsx('flex h-full items-center justify-center gap-1 overflow-hidden border-r border-black/50 font-mono text-[12px] font-extrabold text-ink-0', PLACE[lineup.indexOf(d.dev)].bg)} style={{ width: `${width}%` }}>
                    {width >= 14 && <img src={sizedAvatar(devs[d.dev].avatarUrl, 18)} alt="" width={18} height={18} className="h-[18px] w-[18px] rounded object-cover" />}
                    {width >= 26 && `${width}%`}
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
