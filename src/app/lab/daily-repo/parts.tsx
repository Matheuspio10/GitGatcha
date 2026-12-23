'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { CaretDoubleUp, CaretDown, Heart, Minus, Shield, Skull, Sword, X } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import { useGameText } from '@/i18n/gameText';
import { sizedAvatar } from '@/lib/avatarUrl';
import { cardPassive, cardPassiveMessage, type CombatLanguage } from '@/lib/battleConfig';
import { languageStyle } from '@/lib/cardVisuals';
import { ANONYMOUS_DEV_AVATAR } from '@/lib/devRemoval';
import { ageYears, edge, teamSynergies, type Attempt, type DailyRepoChallenge, type Duel, type OfferedDev, type RivalPhase } from '@/lib/dailyRepo';
import type { Rarity } from '@/lib/rarity';

/** Same colours as the card frames (shareCard.tsx has them too, but it is server only). */
const RARITY_HEX: Record<Rarity, string> = { Common: '#8b8fa3', Uncommon: '#3ddc97', Rare: '#4f8cff', Epic: '#b26bff', Legendary: '#ffc84a' };

/** What the screen shows of a borrowed developer. `login` is null for who can't be shown. */
export interface ShownDev {
  name: string;
  login: string | null;
  avatarUrl: string;
}

export const anonymousAvatar = ANONYMOUS_DEV_AVATAR;

export function LangHex({ language, small }: { language: string; small?: boolean }) {
  const s = languageStyle(language);
  return (
    <span aria-hidden className={clsx('gg-hex', small && 'gg-hex--sm')} style={{ '--gg-lang': s.color, '--gg-lang-ink': s.ink } as React.CSSProperties}>
      {s.abbr}
    </span>
  );
}

export function Stats({ atk, def, hp, className }: { atk: number; def: number; hp: number; className?: string }) {
  const t = useTranslations('dailyRepo');
  const items = [
    { icon: <Sword size={13} weight="fill" color="#ff5a5f" />, label: t('atk'), value: atk },
    { icon: <Shield size={13} weight="fill" color="#4f9dff" />, label: t('def'), value: def },
    { icon: <Heart size={13} weight="fill" color="#3ddc97" />, label: t('hp'), value: hp },
  ];
  return (
    <span className={clsx('flex items-center gap-x-2.5 font-mono text-[13px] font-bold text-slate-100', className)}>
      {items.map(i => (
        <span key={i.label} className="inline-flex items-center gap-1" title={i.label}>
          {i.icon}<span className="sr-only">{i.label}: </span>{i.value}
        </span>
      ))}
    </span>
  );
}

/** Advantage of a developer on one phase. Shape and colour both say it. */
export function EdgeMark({ value, phase }: { value: number; phase: number }) {
  const t = useTranslations('dailyRepo');
  const label = value > 1 ? t('edgeUp', { n: phase + 1 }) : value < 1 ? t('edgeDown', { n: phase + 1 }) : t('edgeEven', { n: phase + 1 });
  return (
    <span
      title={label}
      className={clsx('grid h-6 w-6 place-items-center rounded-md border',
        value > 1 ? 'border-commit/60 bg-commit/15 text-commit' : value < 1 ? 'border-rose-400/50 bg-rose-500/10 text-rose-300' : 'border-slate-700 text-slate-500')}
    >
      {value > 1 ? <CaretDoubleUp size={14} weight="bold" /> : value < 1 ? <CaretDown size={14} weight="bold" /> : <Minus size={12} weight="bold" />}
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** The combat passive of a language, translated, as printed on the cards. */
function usePassiveText() {
  const battleText = useGameText('gameBattle');
  return (language: CombatLanguage, rarity: Rarity) => {
    const message = cardPassiveMessage(language, rarity);
    return battleText(`${message.key}.desc`, cardPassive(language, rarity).desc, message.values);
  };
}

/** Real number of the repository behind each phase. */
export function usePhaseFact() {
  const t = useTranslations('dailyRepo.phase');
  return (challenge: DailyRepoChallenge, phase: RivalPhase): string => {
    const { facts } = challenge;
    if (phase.key === 'issues') return t('issues.fact', { count: facts.openIssues });
    if (phase.key === 'debt') return t('debt.fact', { years: Math.floor(ageYears(facts)) });
    return t('release.fact', { count: facts.contributors });
  };
}

export function PhaseCard({ challenge, index }: { challenge: DailyRepoChallenge; index: number }) {
  const t = useTranslations('dailyRepo.phase');
  const fact = usePhaseFact();
  const phase = challenge.rival[index];
  return (
    <div className="relative flex min-w-0 flex-col items-center gap-0.5 rounded-xl border border-slate-700 bg-slate-900 px-1 pb-2 pt-4 text-center">
      <span className="absolute -top-2.5"><LangHex language={phase.language} small /></span>
      <p className="text-[13px] font-bold leading-tight text-white">{index + 1}. {t(`${phase.key}.name`)}</p>
      <p className="text-[13px] font-semibold leading-tight text-slate-300">{phase.language}</p>
      <Stats atk={phase.atk} def={phase.def} hp={phase.hp} className="mt-auto pt-0.5 flex-wrap justify-center gap-x-1.5 !text-[12px]" />
      <p className="text-[12px] leading-tight text-slate-400">{fact(challenge, phase)}</p>
    </div>
  );
}

/** The passives and the bonus of the rival, folded: it has no secret, but the developers come first. */
export function PhasePassives({ rival }: { rival: RivalPhase[] }) {
  const t = useTranslations('dailyRepo');
  const passiveText = usePassiveText();
  return (
    <details className="mt-3 rounded-xl border border-slate-800 bg-slate-900/60 px-3 lg:mt-0">
      <summary className="min-h-11 cursor-pointer py-3 text-[13px] font-bold text-slate-100">{t('phasePassives')}</summary>
      <ol className="space-y-1 pb-3 text-[13px] leading-snug text-slate-300">
        {rival.map((p, i) => <li key={p.key}><span className="font-bold text-slate-100">{i + 1}. {p.language}:</span> {passiveText(p.language, 'Rare')}</li>)}
        <li><Synergies owner="rival" languages={rival.map(p => p.language)} /></li>
      </ol>
    </details>
  );
}

/** What the three stat icons are: they have no label on the cards. */
export function StatsLegend() {
  const t = useTranslations('dailyRepo.statsLegend');
  return (
    <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-slate-300">
      <span className="inline-flex items-center gap-1"><Sword size={13} weight="fill" color="#ff5a5f" /> {t('atk')}</span>
      <span className="inline-flex items-center gap-1"><Shield size={13} weight="fill" color="#4f9dff" /> {t('def')}</span>
      <span className="inline-flex items-center gap-1"><Heart size={13} weight="fill" color="#3ddc97" /> {t('hp')}</span>
    </p>
  );
}

/** Team bonuses of the engine, in words. Nothing when there is none. */
export function Synergies({ languages, owner }: { languages: CombatLanguage[]; owner: 'rival' | 'team' }) {
  const t = useTranslations('dailyRepo.synergy');
  const list = teamSynergies(languages);
  if (list.length === 0) return null;
  return (
    <p className={clsx('leading-snug text-slate-300', owner === 'team' ? 'mt-1.5 text-center text-[12px]' : 'text-[13px]')}>
      <span className="font-bold text-slate-100">{t(owner)}:</span> {list.map(s => t(s.key, 'count' in s ? { count: s.count, pct: s.pct } : { pct: s.pct })).join('; ')}
    </p>
  );
}

export function Slot({ position, dev, card, onRemove }: { position: number; dev?: ShownDev; card?: OfferedDev; onRemove: () => void }) {
  const t = useTranslations('dailyRepo');
  if (!dev || !card) {
    return (
      <div className="grid min-h-14 place-items-center rounded-xl border border-dashed border-slate-600 px-1 text-center text-[13px] text-slate-400">
        {t('slotEmpty', { n: position + 1 })}
      </div>
    );
  }
  return (
    <button
      type="button" onClick={onRemove} aria-label={t('slotFilled', { n: position + 1, dev: dev.name })}
      className="relative flex min-h-14 min-w-0 items-center gap-1.5 rounded-xl border-2 bg-slate-900 p-1.5 text-left hover:bg-slate-800"
      style={{ borderColor: RARITY_HEX[card.rarity] }}
    >
      <img src={sizedAvatar(dev.avatarUrl, 32)} alt="" width={32} height={32} className="h-8 w-8 shrink-0 rounded-md object-cover" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-bold leading-tight text-white">{dev.name}</span>
        <span className="block truncate text-[12px] leading-tight text-slate-400">{card.language}</span>
      </span>
      <span aria-hidden className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full border border-slate-600 bg-slate-800 text-slate-200"><X size={11} weight="bold" /></span>
    </button>
  );
}

export function DevRow({ challenge, index, dev, position, disabled, onToggle }: {
  challenge: DailyRepoChallenge;
  index: number;
  dev: ShownDev;
  /** Place in the team (0 to 2), or -1. */
  position: number;
  disabled: boolean;
  onToggle: () => void;
}) {
  const t = useTranslations('dailyRepo');
  const passiveText = usePassiveText();
  const card = challenge.offer[index];
  const picked = position >= 0;
  return (
    <button
      type="button" onClick={onToggle} aria-pressed={picked} disabled={disabled && !picked}
      className={clsx('relative flex w-full items-start gap-3 rounded-xl border-2 p-2.5 text-left transition-colors disabled:opacity-50',
        picked ? 'border-commit bg-commit/10' : 'border-slate-800 bg-slate-900/70 enabled:hover:border-slate-600')}
    >
      <span className="relative shrink-0">
        <img src={sizedAvatar(dev.avatarUrl, 48)} alt="" width={48} height={48} loading="lazy"
          className="h-12 w-12 rounded-lg border-2 object-cover" style={{ borderColor: RARITY_HEX[card.rarity] }} />
        <span className="absolute -bottom-2 -right-2"><LangHex language={card.language} small /></span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span className="max-w-full truncate text-sm font-bold text-white">{dev.name}</span>
          <span className="shrink-0 text-[13px] text-slate-400">{card.language}</span>
        </span>
        <Stats atk={card.atk} def={card.def} hp={card.hp} className="mt-0.5" />
        <span className="mt-1 block text-[13px] leading-snug text-slate-300">
          {passiveText(card.language, card.rarity)}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1.5">
        <span className="flex gap-1">{challenge.rival.map((p, i) => <EdgeMark key={i} phase={i} value={edge(card, p)} />)}</span>
        {picked && <span className="rounded-md bg-commit px-1.5 font-mono text-[13px] font-extrabold text-ink-0">{t('picked', { n: position + 1 })}</span>}
      </span>
    </button>
  );
}

// ─── The battle, one duel at a time ───────────────────────────────────────────

function HpBar({ value, max, side }: { value: number; max: number; side: 'dev' | 'phase' }) {
  return (
    <span className="block h-2.5 w-full overflow-hidden rounded-full border border-slate-700 bg-black">
      <span className={clsx('block h-full rounded-full', side === 'dev' ? 'bg-commit' : 'bg-rose-400')} style={{ width: `${Math.max(0, Math.min(100, (100 * value) / max))}%` }} />
    </span>
  );
}

/** One line of the summary: who faced whom and how much HP each had left. */
export function DuelRow({ challenge, duel, devs }: { challenge: DailyRepoChallenge; duel: Duel; devs: ShownDev[] }) {
  const t = useTranslations('dailyRepo');
  const phase = challenge.rival[duel.phase];
  const side = (kind: 'dev' | 'phase', name: string, language: string, hp: Duel['devHp'], mult: number) => {
    const down = hp.end <= 0;
    return (
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-1.5">
          {kind === 'dev'
            ? <img src={sizedAvatar(devs[duel.dev].avatarUrl, 24)} alt="" width={24} height={24} className="h-6 w-6 shrink-0 rounded-md object-cover" />
            : <LangHex language={language} small />}
          <span className="truncate text-[13px] font-bold text-white">{name}</span>
        </div>
        <div className="mt-1.5"><HpBar value={hp.end} max={hp.max} side={kind} /></div>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 font-mono text-[12px] text-slate-300">
          <span>{hp.start} → {hp.end}</span>
          {mult !== 1 && <span className={mult > 1 ? 'text-commit' : 'text-rose-300'}>{t('stage.strong', { mult })}</span>}
        </p>
        <p className={clsx('flex items-center gap-1 text-[12px] font-bold', down ? 'text-rose-300' : 'text-slate-400')}>
          {down ? <><Skull size={13} weight="fill" /> {t('stage.down')}</> : t('stage.advances')}
        </p>
      </div>
    );
  };
  return (
    <div className="flex items-start gap-3">
      {side('dev', devs[duel.dev].name, challenge.offer[duel.dev].language, duel.devHp, duel.devEdge)}
      <span className="pt-6 text-center font-mono text-[12px] leading-tight text-slate-500">{t('stage.turns', { count: duel.turns })}</span>
      {side('phase', t(`phase.${phase.key}.name`), phase.language, duel.phaseHp, duel.phaseEdge)}
    </div>
  );
}

/** Timeline of a duel on the stage, in milliseconds: enter, trade blows, fall, breathe. */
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

function Fighter({ side, name, language, face, hp, mult, share }: {
  side: 'dev' | 'phase';
  name: string;
  language: string;
  face?: string;
  hp: Duel['devHp'];
  mult: number;
  share: number;
}) {
  const t = useTranslations('dailyRepo.stage');
  const over = share >= 1;
  const down = over && hp.end <= 0;
  const fighting = share > 0 && !over;
  const lang = languageStyle(language);
  const towards = side === 'dev' ? 1 : -1;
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
          : (
            <span className="gg-hex" style={{ '--s': '88px', '--gg-lang': lang.color, '--gg-lang-ink': lang.ink, fontSize: 28 } as React.CSSProperties}>{lang.abbr}</span>
          )}
        {down && <Skull size={44} weight="fill" className="absolute text-white" aria-hidden />}
      </motion.div>
      <p className="mt-2 w-full truncate text-center text-sm font-bold text-white">{name}</p>
      <p className={clsx('min-h-5 text-center text-[13px] font-bold', mult > 1 ? 'text-commit' : mult < 1 ? 'text-rose-300' : 'text-slate-400')}>
        {mult === 1 ? language : t('strong', { mult })}
      </p>
      <div className="mt-1.5 w-full"><HpBar value={hp.start + (hp.end - hp.start) * share} max={hp.max} side={side} /></div>
      <p className="mt-1 font-mono text-base font-bold tabular-nums text-slate-100">{Math.max(0, Math.round(hp.start + (hp.end - hp.start) * share))}</p>
    </motion.div>
  );
}

function StageDuel({ challenge, duel, devs }: { challenge: DailyRepoChallenge; duel: Duel; devs: ShownDev[] }) {
  const t = useTranslations('dailyRepo.phase');
  const share = useBlows();
  const phase = challenge.rival[duel.phase];
  return (
    <div className="flex items-start justify-center gap-6">
      <Fighter side="dev" name={devs[duel.dev].name} language={challenge.offer[duel.dev].language} face={devs[duel.dev].avatarUrl} hp={duel.devHp} mult={duel.devEdge} share={share} />
      <Fighter side="phase" name={t(`${phase.key}.name`)} language={phase.language} hp={duel.phaseHp} mult={duel.phaseEdge} share={share} />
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
  const before = attempt.duels.slice(0, at);
  const duel = attempt.duels[at];
  const fallenPhases = new Set(before.filter(d => d.phaseHp.end <= 0).map(d => d.phase));
  const fallenDevs = new Set(before.filter(d => d.devHp.end <= 0).map(d => d.dev));
  return (
    <section aria-label={t('title')} className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 p-4">
      <div className="mb-5 flex items-center justify-between" aria-hidden>
        <span className="flex gap-1.5">
          {attempt.lineup.map(d => (
            <img key={d} src={sizedAvatar(devs[d].avatarUrl, 32)} alt="" width={32} height={32}
              className={clsx('h-8 w-8 rounded-md border-2 object-cover', d === duel.dev ? 'border-white' : 'border-slate-700', fallenDevs.has(d) && 'opacity-30 grayscale')} />
          ))}
        </span>
        <span className="flex gap-1.5">
          {challenge.rival.map((_, i) => (
            <span key={i} className={clsx('h-8 w-8 rounded-md border-2 transition-colors duration-300',
              fallenPhases.has(i) ? 'border-commit bg-commit' : i === duel.phase ? 'border-white bg-black' : 'border-slate-700 bg-black')} />
          ))}
        </span>
      </div>
      <StageDuel key={at} challenge={challenge} duel={duel} devs={devs} />
      <button type="button" onClick={onDone} className="mx-auto mt-4 block rounded-lg px-4 py-3 text-sm font-semibold text-slate-300 underline underline-offset-4 hover:text-white">
        {t('skip')}
      </button>
    </section>
  );
}
