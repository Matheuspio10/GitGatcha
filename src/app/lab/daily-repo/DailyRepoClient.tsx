'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import clsx from 'clsx';
import { ArrowSquareOut, Check, Copy, FilmStrip, Lightbulb, Sword } from '@phosphor-icons/react';
import { useReducedMotion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { copyText } from '@/components/ShareButtons';
import {
  allLineups, attemptSquares, explain, forecast, isValidLineup, MAX_ATTEMPTS, needOf, PHASES, runLineup, shareGrid, squaresText, TEAM_SIZE,
  type Attempt, type DailyRepoChallenge, type Standing,
} from '@/lib/dailyRepo';
import type { DevFace } from '@/lib/dailyRepoDevs';
import { anonymousAvatar, costLeft, CostTable, PhaseBars, Stage, WhyNumbers, type ShownDev } from './parts';
import { clearProgress, saveAttempt, useProgress } from './progress';

const BattleReplay = dynamic(() => import('@/components/BattleReplay').then(m => m.BattleReplay), { ssr: false });

type Props = { challenges: DailyRepoChallenge[]; faces: (DevFace | null)[][] };

const sameLineup = (a: readonly number[], b: readonly number[]) => a.length === b.length && a.every((x, i) => x === b[i]);

function Squares({ attempt, big }: { attempt: Pick<Attempt, 'won' | 'cleared'>; big?: boolean }) {
  return (
    <span className="flex gap-1.5" aria-hidden>
      {attemptSquares(attempt).map((lit, i) => (
        <span key={i} className={clsx('rounded-[4px] border', big ? 'h-9 w-9' : 'h-3 w-3', lit ? 'border-commit bg-commit' : 'border-slate-500 bg-black')} />
      ))}
    </span>
  );
}

type Status = 'solved' | 'failed' | 'open';

/** The five challenges, by number. Shown at the top and again under a finished one. */
function ChallengeNav({ items, index, onOpen }: { items: { id: string; name: string; status: Status }[]; index: number; onOpen: (i: number) => void }) {
  const t = useTranslations('dailyRepo');
  return (
    <nav aria-label={t('challenges')}>
      <p className="mb-1.5 text-[13px] font-bold text-slate-400" aria-hidden>{t('challenges')}</p>
      <div className="flex gap-2">
        {items.map(({ id, name, status }, i) => {
          const label = `${t('challengeN', { n: i + 1, repo: name })} (${t(status === 'solved' ? 'statusSolved' : status === 'failed' ? 'statusFailed' : 'statusOpen')})`;
          return (
            <button
              key={id} type="button" aria-label={label} title={label} aria-current={i === index ? 'true' : undefined} onClick={() => onOpen(i)}
              className={clsx('grid h-11 w-11 place-items-center rounded-lg border-2 font-mono text-base font-bold',
                status === 'solved' ? 'bg-commit text-ink-0' : status === 'failed' ? 'bg-black text-slate-300' : 'bg-slate-900 text-slate-200',
                i === index ? 'border-white' : 'border-slate-700 hover:border-slate-500')}
            >
              {status === 'solved' ? <Check size={20} weight="bold" /> : i + 1}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/** The three rules. Open until the first attempt; anyone can open it again. */
function HowItWorks({ open }: { open: boolean }) {
  const t = useTranslations('dailyRepo.how');
  return (
    <details key={String(open)} open={open} className="my-4 rounded-xl border border-slate-800 bg-slate-900/60 px-3">
      <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold text-white">{t('title')}</summary>
      <ul className="space-y-1.5 pb-3 text-[14px] leading-snug text-slate-200">
        {(['cost', 'carry', 'over'] as const).map(k => (
          <li key={k} className="flex gap-2"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-commit" />{t(k)}</li>
        ))}
      </ul>
    </details>
  );
}

export default function DailyRepoClient({ challenges, faces }: Props) {
  const t = useTranslations('dailyRepo');
  const [index, setIndex] = useState(0);
  const progress = useProgress();
  const [round, setRound] = useState(0); // remounts the board after erasing the progress
  // The attempt on the stage is already saved: the numbers up here wait for it to end
  const [playing, setPlaying] = useState(false);

  const status = (c: DailyRepoChallenge, i: number): Status => {
    const all = progress[c.id] ?? [];
    const lineups = playing && i === index ? all.slice(0, -1) : all;
    if (lineups.some(l => runLineup(c, l).won)) return 'solved';
    return lineups.length >= MAX_ATTEMPTS ? 'failed' : 'open';
  };

  const nav = {
    items: challenges.map((c, i) => ({ id: c.id, name: t(`repos.${c.slug}.name` as 'repos.curl.name'), status: status(c, i) })),
    index,
    onOpen: (i: number) => {
      if (i !== index) { setIndex(i); setPlaying(false); }
      window.scrollTo({ top: 0 });
    },
  };

  const startOver = () => {
    if (!window.confirm(t('resetConfirm'))) return;
    clearProgress();
    setIndex(0);
    setPlaying(false);
    setRound(r => r + 1);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="mx-auto max-w-5xl">
      <header>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">{t('title')}</h1>
          <span className="rounded-full border border-slate-600 px-2.5 py-0.5 text-[13px] text-slate-300">{t('badge')}</span>
        </div>
        <p className="mb-4 mt-2 max-w-2xl text-[15px] text-slate-300">{t('intro')}</p>
        <ChallengeNav {...nav} />
      </header>

      <HowItWorks open={challenges.every(c => !progress[c.id]?.length)} />

      <Board key={`${challenges[index].id}-${round}`} challenge={challenges[index]} faces={faces[index]} onCounting={setPlaying} nav={<ChallengeNav {...nav} />} />

      <footer className="mt-10 border-t border-slate-800 pt-4 text-center">
        <button type="button" onClick={startOver} className="px-3 py-3 text-[13px] text-slate-400 underline underline-offset-4 hover:text-white">{t('reset')}</button>
      </footer>
    </div>
  );
}

type View =
  | { name: 'pick' }
  | { name: 'stage' | 'result'; attempt: Attempt };

function Board({ challenge, faces, onCounting, nav }: {
  challenge: DailyRepoChallenge;
  faces: (DevFace | null)[];
  /** True while a counted attempt plays on the stage. */
  onCounting: (playing: boolean) => void;
  /** Links to the other challenges, for the end of this one. */
  nav: React.ReactNode;
}) {
  const t = useTranslations('dailyRepo');
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const topRef = useRef<HTMLDivElement>(null);
  const repoName = t(`repos.${challenge.slug}.name` as 'repos.curl.name');

  const devs = useMemo<ShownDev[]>(() => challenge.offer.map((_, i) => {
    const face = faces[i];
    return face ? { name: face.login, avatarUrl: face.avatarUrl } : { name: t('devUnknown', { n: i + 1 }), avatarUrl: anonymousAvatar };
  }), [challenge, faces, t]);
  const cast = useMemo(() => ({ devs, phases: challenge.rival.map(p => t(`phase.${p.key}.name`)) }), [devs, challenge, t]);

  const saved = useProgress()[challenge.id];
  const attempts = useMemo(
    () => (saved ?? []).filter(l => isValidLineup(l, challenge.offer.length)).map(l => runLineup(challenge, l, { cast })),
    [saved, challenge, cast],
  );
  const solved = attempts.some(a => a.won);
  const over = solved || attempts.length >= MAX_ATTEMPTS;

  /** The team, in order. */
  const [picks, setPicks] = useState<number[]>([]);
  // Null until the player does something: a finished challenge opens on its result, any other on the board
  const [chosen, setView] = useState<View | null>(null);
  const [lastTraining, setLastTraining] = useState<number[] | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [watching, setWatching] = useState<Attempt | null>(null);
  const view: View = chosen ?? (over ? { name: 'result', attempt: attempts[attempts.length - 1] } : { name: 'pick' });

  /** The first two picks, played for real; the third is the player's call. */
  const plan = useMemo(() => forecast(challenge, picks.slice(0, TEAM_SIZE - 1)), [challenge, picks]);
  const ready = picks.length === TEAM_SIZE;
  const repeated = ready && (attempts.some(a => sameLineup(a.lineup, picks)) || (!!lastTraining && sameLineup(lastTraining, picks)));
  const left = MAX_ATTEMPTS - attempts.length;

  const toTop = () => topRef.current?.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });

  const toggle = (dev: number) => setPicks(now => (now.includes(dev) ? now.filter(p => p !== dev) : now.length < TEAM_SIZE ? [...now, dev] : now));

  const fight = () => {
    if (!ready || repeated) return;
    const attempt = runLineup(challenge, picks, { cast });
    setView({ name: reduceMotion ? 'result' : 'stage', attempt });
    // Counted when it starts, so closing the page doesn't give the attempt back
    if (over) setLastTraining(picks);
    else {
      if (!reduceMotion) onCounting(true);
      saveAttempt(challenge.id, picks);
    }
    toTop();
  };

  const finishStage = useCallback(() => {
    setView(v => (v?.name === 'stage' ? { name: 'result', attempt: v.attempt } : v));
    onCounting(false);
  }, [onCounting]);

  const pickAgain = (team: number[]) => {
    setPicks(team);
    setView({ name: 'pick' });
    toTop();
  };

  return (
    <div ref={topRef} className="scroll-mt-20">
      <div className="mb-3 rounded-2xl border border-indigo-400/40 bg-indigo-500/10 px-4 pb-4 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 className="font-mono text-[13px] font-bold text-slate-300">{challenge.repo}</h2>
          <a href={`https://github.com/${challenge.repo}`} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 text-[13px] font-semibold text-indigo-300 hover:text-white">
            {t('openRepo')} <ArrowSquareOut size={14} />
          </a>
        </div>
        <p className="text-lg font-extrabold leading-snug text-white">{t(`twist.${challenge.twist}.title`)}</p>
        <p className="mt-1 text-[14px] leading-snug text-slate-200">
          {t(`twist.${challenge.twist}.text`, { winners: challenge.winners, total: allLineups(challenge.offer.length).length })}
        </p>
      </div>

      {view.name === 'pick' && (
        <div className="lg:grid lg:grid-cols-[1fr_22rem] lg:items-start lg:gap-6">
          <div className="space-y-3">
            {attempts.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="mr-1 text-sm font-bold text-white">{t('past.title')}</h3>
                {attempts.map((a, i) => {
                  const label = t('past.open', { n: i + 1, cleared: attemptSquares(a).filter(Boolean).length });
                  return (
                    <button key={i} type="button" aria-label={label} title={label} onClick={() => { setView({ name: 'result', attempt: a }); toTop(); }}
                      className="grid h-11 place-items-center rounded-lg border border-slate-700 bg-slate-900 px-3 hover:border-slate-500">
                      <Squares attempt={a} />
                    </button>
                  );
                })}
                {over && (
                  <button type="button" onClick={() => { setView(null); toTop(); }} className="h-11 rounded-lg px-2 text-[13px] font-semibold text-indigo-300 underline underline-offset-4 hover:text-white">
                    {t('result.back')}
                  </button>
                )}
              </div>
            )}
            <CostTable challenge={challenge} devs={devs} picks={picks} at={plan} onToggle={toggle} />
            <WhyNumbers challenge={challenge} devs={devs}
              date={new Date(challenge.facts.checkedAt).toLocaleDateString(locale, { dateStyle: 'medium', timeZone: 'UTC' })} />
          </div>

          {/* On phones the plan stays under the thumb while the table scrolls */}
          <div className="sticky bottom-[var(--bottom-nav-h)] z-20 -mx-4 mt-3 border-t border-slate-700 bg-ink-0/95 px-4 pb-3 pt-3 backdrop-blur lg:bottom-auto lg:top-20 lg:mx-0 lg:mt-0 lg:rounded-2xl lg:border lg:p-4">
            {/* Before the first pick the plan is one line, so phones show the whole table */}
            <div className={clsx(picks.length === 0 && 'hidden lg:block')}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-white">{t('plan.title')}</h3>
                <button type="button" onClick={() => setPicks([])} disabled={picks.length === 0}
                  className="-my-3 min-h-11 px-2 text-[13px] text-slate-400 underline underline-offset-4 enabled:hover:text-white disabled:opacity-0">
                  {t('plan.clear')}
                </button>
              </div>
              <PhaseBars duels={plan.duels} devs={devs} lineup={picks} open />
            </div>
            <PlanLine challenge={challenge} devs={devs} picks={picks} plan={plan} />
            <button type="button" onClick={fight} disabled={!ready || repeated}
              className={clsx('btn-brand mt-2 w-full items-center justify-center gap-2 py-3 text-base font-bold text-white disabled:opacity-50', picks.length === 0 ? 'hidden lg:flex' : 'flex')}>
              <Sword size={18} weight="fill" /> {ready ? t('fight') : t('pickMore', { count: TEAM_SIZE - picks.length })}
            </button>
            <p className="mt-1.5 text-center text-[13px] text-slate-300" role="status">
              {repeated ? t('alreadyTried') : over ? t('training') : t('attemptsLeft', { count: left })}
            </p>
          </div>
        </div>
      )}

      {view.name === 'stage' && (
        <div className="mx-auto max-w-xl"><Stage challenge={challenge} attempt={view.attempt} devs={devs} onDone={finishStage} /></div>
      )}

      {view.name === 'result' && (
        <div className="mx-auto max-w-xl space-y-4">
          <ResultHead attempt={view.attempt} challenge={challenge} devs={devs} />

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => pickAgain(view.attempt.lineup)}
              className={clsx('flex-1 whitespace-nowrap px-4 py-3.5 font-bold', over ? 'rounded-xl border border-slate-600 text-sm text-slate-200 hover:bg-slate-800' : 'btn-brand text-base text-white')}>
              {over ? t('result.train') : `${t('result.retry')} (${t('attemptsLeft', { count: left })})`}
            </button>
            <button type="button" onClick={() => setWatching(view.attempt)}
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-600 px-4 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-800">
              <FilmStrip size={18} /> {t('result.replay')}
            </button>
          </div>

          {over && <Finished challenge={challenge} attempts={attempts} repoName={repoName} />}

          {over && !solved && (showSolution ? (
            <section className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <h3 className="text-base font-bold text-white">{t('result.solutionTitle')}</h3>
              <p className="mb-3 mt-1 text-sm text-slate-200">{challenge.solution.map((d, i) => `${t('picked', { n: i + 1 })} ${devs[d].name}`).join(', ')}</p>
              <PhaseBars duels={runLineup(challenge, challenge.solution).duels} devs={devs} lineup={challenge.solution} />
              <button type="button" onClick={() => pickAgain(challenge.solution)} className="mt-3 w-full rounded-xl border border-slate-600 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800">
                {t('result.solutionTry')}
              </button>
            </section>
          ) : (
            <button type="button" onClick={() => setShowSolution(true)} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800">
              <Lightbulb size={18} /> {t('result.solution')}
            </button>
          ))}

          {over && nav}
        </div>
      )}

      {watching && <FullBattle attempt={watching} repoName={repoName} onClose={() => setWatching(null)} />}
    </div>
  );
}

/** The plan in words: where it stands and what the next pick has to do. */
function PlanLine({ challenge, devs, picks, plan }: { challenge: DailyRepoChallenge; devs: ShownDev[]; picks: number[]; plan: Standing }) {
  const t = useTranslations('dailyRepo.plan');
  const last = picks.length > 0 ? devs[picks[picks.length - 1]].name : '';
  const what = PHASES.map((_, i) => i).filter(i => i >= plan.phase)
    .map(i => (i === plan.phase && plan.left < 100 ? t('part', { left: plan.left, n: i + 1 }) : t('whole', { n: i + 1 }))).join(t('and'));

  let line: string;
  if (picks.length === 0) line = t('first');
  else if (picks.length === 1) {
    line = plan.left < 100 ? t('next', { dev: last, n: plan.phase + 1, left: plan.left }) : t('nextWhole', { dev: last, done: plan.phase, n: plan.phase + 1 });
  } else if (picks.length === 2) line = t('last', { what });
  else if (challenge.twist === 'match') {
    // The first challenge teaches the sum; after it, adding up is the player's job
    const cost = challenge.cost[picks[2]];
    line = t('sum', { dev: last, sum: costLeft(cost, plan).filter(c => c !== null).join(' + '), total: needOf(cost, plan) });
  } else line = t('ready', { dev: last, what });

  return <p className={clsx('text-[14px] leading-snug text-slate-100', picks.length === 0 ? 'text-center font-bold lg:mt-2 lg:text-left' : 'mt-2 min-h-10')} aria-live="polite">{line}</p>;
}

function ResultHead({ attempt, challenge, devs }: { attempt: Attempt; challenge: DailyRepoChallenge; devs: ShownDev[] }) {
  const t = useTranslations('dailyRepo');
  const ref = useRef<HTMLHeadingElement>(null);
  // Screen readers and keyboards land on the outcome when the stage ends
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, [attempt]);

  const cause = explain(challenge, attempt);
  const why = cause.key === 'win' ? t('cause.win', { dev: devs[cause.dev].name, hp: cause.hp })
    : cause.key === 'draw' ? t('cause.draw')
      : t(cause.key === 'short' && cause.left === 100 ? 'cause.untouched' : `cause.${cause.key}`, { dev: devs[cause.dev].name, n: cause.phase + 1, left: cause.left, need: cause.need });

  return (
    <section className={clsx('rounded-2xl border p-5 text-center', attempt.won ? 'border-commit/60 bg-commit/10' : 'border-slate-700 bg-slate-900/80')}>
      <h2 ref={ref} tabIndex={-1} className="text-2xl font-extrabold text-white outline-none">{t(attempt.won ? 'result.won' : 'result.lost')}</h2>
      <div className="mt-3 flex justify-center"><Squares attempt={attempt} big /></div>
      <p className="mt-2 text-sm text-slate-300">{t('result.squares', { cleared: attemptSquares(attempt).filter(Boolean).length })}</p>
      <p data-testid="cause" className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-slate-100 [overflow-wrap:anywhere]">{why}</p>
      <div className="mt-4 text-left">
        <h3 className="mb-2 text-[13px] font-bold text-slate-400">{t('result.how')}</h3>
        <PhaseBars duels={attempt.duels} devs={devs} lineup={attempt.lineup} />
      </div>
    </section>
  );
}

/** After the last counted attempt: the project and the grid to share. */
function Finished({ challenge, attempts, repoName }: { challenge: DailyRepoChallenge; attempts: Attempt[]; repoName: string }) {
  const t = useTranslations('dailyRepo');
  const [copied, setCopied] = useState(false);
  const grid = shareGrid(t('share.title', { repo: repoName }), attempts);
  const copy = async () => {
    await copyText(grid, t('result.copyPrompt'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <h3 className="text-[13px] font-bold text-slate-400">{t('result.about')}</h3>
        <p className="mt-1 text-lg font-bold text-white">{repoName}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-slate-200">{t(`repos.${challenge.slug}.story` as 'repos.curl.story')}</p>
        <a href={`https://github.com/${challenge.repo}`} target="_blank" rel="noopener noreferrer"
          className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-indigo-300 hover:text-white">
          {t('openRepo')} <ArrowSquareOut size={15} />
        </a>
      </section>
      <section className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <h3 className="text-[13px] font-bold text-slate-400">{t('result.grid')}</h3>
        <p className="whitespace-pre text-center text-xl leading-snug" aria-label={grid}>{attempts.map(squaresText).join('\n')}</p>
        <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-3 text-sm font-bold text-slate-100 hover:bg-slate-800">
          {copied ? <Check size={16} className="text-commit" /> : <Copy size={16} />} {copied ? t('result.copied') : t('result.copy')}
        </button>
      </section>
    </div>
  );
}

/** The game's own replay, turn by turn. */
function FullBattle({ attempt, repoName, onClose }: { attempt: Attempt; repoName: string; onClose: () => void }) {
  const t = useTranslations('dailyRepo.result');
  const { battle } = attempt;
  return (
    <BattleReplay
      log={battle.log}
      challengerTeam={battle.challengerTeamState.map(c => ({ ...c, hp: c.maxHp }))}
      defenderTeam={battle.defenderTeamState.map(c => ({ ...c, hp: c.maxHp }))}
      winnerSide={battle.winner}
      names={{ bottom: t('you'), top: repoName }}
      onReset={onClose}
      resetLabel={t('replayClose')}
    />
  );
}
