'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import clsx from 'clsx';
import { ArrowSquareOut, Check, Copy, FilmStrip, Lightbulb, Sword } from '@phosphor-icons/react';
import { useReducedMotion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { copyText } from '@/components/ShareButtons';
import { TYPE_ADVANTAGE_MULTIPLIER, TYPE_DISADVANTAGE_MULTIPLIER } from '@/lib/battleConfig';
import {
  attemptSquares, explain, MAX_ATTEMPTS, runLineup, shareGrid, squaresText, TEAM_SIZE,
  type Attempt, type DailyRepoChallenge,
} from '@/lib/dailyRepo';
import type { DevFace } from '@/lib/dailyRepoDevs';
import { anonymousAvatar, DevRow, DuelRow, EdgeMark, PhaseCard, PhasePassives, Slot, Stage, Stats, StatsLegend, Synergies, type ShownDev } from './parts';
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
    <nav aria-label={t('challenges')} className="mt-4">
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

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">{t('title')}</h1>
          <span className="rounded-full border border-slate-600 px-2.5 py-0.5 text-[13px] text-slate-300">{t('badge')}</span>
        </div>
        <p className="mt-2 max-w-2xl text-[15px] text-slate-300">{t('intro')} {t('carryOver')}</p>
        <ChallengeNav {...nav} />
      </header>

      <Board key={`${challenges[index].id}-${round}`} challenge={challenges[index]} faces={faces[index]} onCounting={setPlaying} nav={<ChallengeNav {...nav} />} />

      <footer className="mt-10 border-t border-slate-800 pt-4 text-center">
        <button
          type="button"
          onClick={() => { if (window.confirm(t('resetConfirm'))) { clearProgress(); setIndex(0); setPlaying(false); setRound(r => r + 1); window.scrollTo({ top: 0 }); } }}
          className="px-3 py-3 text-[13px] text-slate-400 underline underline-offset-4 hover:text-white"
        >
          {t('reset')}
        </button>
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

  const devs = useMemo<ShownDev[]>(() => challenge.offer.map((d, i) => {
    const face = faces[i];
    return face
      ? { name: face.login, login: face.login, avatarUrl: face.avatarUrl }
      : { name: t('devUnknown', { n: i + 1 }), login: null, avatarUrl: anonymousAvatar };
  }), [challenge, faces, t]);
  const cast = useMemo(() => ({ devs, phases: challenge.rival.map(p => t(`phase.${p.key}.name`)) }), [devs, challenge, t]);

  const saved = useProgress()[challenge.id];
  const attempts = useMemo(() => (saved ?? []).map(l => runLineup(challenge, l, { cast })), [saved, challenge, cast]);
  const solved = attempts.some(a => a.won);
  const over = solved || attempts.length >= MAX_ATTEMPTS;

  const [picks, setPicks] = useState<(number | null)[]>([null, null, null]);
  // Null until the player does something: a finished challenge opens on its result, any other on the board
  const [chosen, setView] = useState<View | null>(null);
  const [lastTraining, setLastTraining] = useState<number[] | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [watching, setWatching] = useState<Attempt | null>(null);
  const view: View = chosen ?? (over ? { name: 'result', attempt: attempts[attempts.length - 1] } : { name: 'pick' });

  const lineup = picks.filter((p): p is number => p !== null);
  const ready = lineup.length === TEAM_SIZE;
  const repeated = ready && (attempts.some(a => sameLineup(a.lineup, lineup)) || (!!lastTraining && sameLineup(lastTraining, lineup)));

  const toTop = () => topRef.current?.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });

  const toggle = (dev: number) => setPicks(now => {
    if (now.includes(dev)) return now.map(p => (p === dev ? null : p));
    const free = now.indexOf(null);
    return free < 0 ? now : now.map((p, i) => (i === free ? dev : p));
  });

  const fight = () => {
    if (!ready || repeated) return;
    const attempt = runLineup(challenge, lineup, { cast });
    setView({ name: reduceMotion ? 'result' : 'stage', attempt });
    // Counted when it starts, so closing the page doesn't give the attempt back
    if (over) setLastTraining(lineup);
    else {
      if (!reduceMotion) onCounting(true);
      saveAttempt(challenge.id, lineup);
    }
    toTop();
  };

  const finishStage = useCallback(() => {
    setView(v => (v?.name === 'stage' ? { name: 'result', attempt: v.attempt } : v));
    onCounting(false);
  }, [onCounting]);

  const pickAgain = (withTeam?: number[]) => {
    if (withTeam) setPicks(withTeam);
    setView({ name: 'pick' });
    toTop();
  };

  const left = MAX_ATTEMPTS - attempts.length;

  const action = (
    <>
      <button
        type="button" onClick={fight} disabled={!ready || repeated}
        className="btn-brand flex w-full items-center justify-center gap-2 py-3 text-base font-bold text-white disabled:opacity-50"
      >
        <Sword size={18} weight="fill" /> {ready ? t('fight') : t('pickMore', { count: TEAM_SIZE - lineup.length })}
      </button>
      <p className="mt-1.5 text-center text-[13px] text-slate-300" role="status">
        {repeated ? t('alreadyTried') : over ? t('training') : t('attemptsLeft', { count: left })}
      </p>
    </>
  );

  return (
    <div ref={topRef} className="scroll-mt-20">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 className="font-mono text-lg font-bold text-white">{challenge.repo}</h2>
        <a href={`https://github.com/${challenge.repo}`} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-[13px] font-semibold text-indigo-300 hover:text-white">
          {t('openRepo')} <ArrowSquareOut size={14} />
        </a>
      </div>

      {view.name === 'pick' && (
        <div className="lg:grid lg:grid-cols-[25rem_1fr] lg:items-start lg:gap-6">
          <div className="sticky top-16 z-20 -mx-4 border-b border-slate-800 bg-ink-0/95 px-4 pb-3 pt-4 backdrop-blur lg:top-20 lg:mx-0 lg:rounded-2xl lg:border lg:p-4 lg:pt-6">
            <div className="grid grid-cols-3 gap-2">
              {challenge.rival.map((p, i) => <PhaseCard key={p.key} challenge={challenge} index={i} />)}
            </div>
            <p className="sr-only">{t('yourTeam')}</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {picks.map((p, i) => (
                <Slot key={i} position={i} dev={p === null ? undefined : devs[p]} card={p === null ? undefined : challenge.offer[p]}
                  onRemove={() => setPicks(now => now.map((x, j) => (j === i ? null : x)))} />
              ))}
            </div>
            <Synergies owner="team" languages={lineup.map(p => challenge.offer[p].language)} />
            <div className="mt-3 hidden lg:block">{action}</div>
          </div>

          <div>
            {attempts.length > 0 && (
              <div className="mb-4 mt-4 flex flex-wrap items-center gap-2 lg:mt-0">
                <h3 className="mr-1 text-base font-bold text-white">{t('past.title')}</h3>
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
            <PhasePassives rival={challenge.rival} />
            <div className="mb-2 mt-4">
              <h3 className="text-base font-bold text-white">{t('offer')}</h3>
              <StatsLegend />
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-slate-300">
                <span>{t('legend.title')}</span>
                <span className="inline-flex items-center gap-1.5"><EdgeMark value={2} phase={0} /> {t('legend.up', { mult: TYPE_ADVANTAGE_MULTIPLIER })}</span>
                <span className="inline-flex items-center gap-1.5"><EdgeMark value={0} phase={0} /> {t('legend.down', { mult: TYPE_DISADVANTAGE_MULTIPLIER })}</span>
                <span className="inline-flex items-center gap-1.5"><EdgeMark value={1} phase={0} /> {t('legend.even')}</span>
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 xl:grid-cols-2">
              {devs.map((dev, i) => (
                <DevRow key={i} challenge={challenge} index={i} dev={dev} position={picks.indexOf(i)} disabled={ready} onToggle={() => toggle(i)} />
              ))}
            </div>
            <p className="mt-4 text-[13px] text-slate-400">
              {t('fictional', { date: new Date(challenge.facts.checkedAt).toLocaleDateString(locale, { dateStyle: 'medium', timeZone: 'UTC' }) })}
            </p>
          </div>

          {/* Phones: the button stays under the thumb while the list scrolls */}
          <div className="sticky bottom-[var(--bottom-nav-h)] z-20 -mx-4 mt-3 border-t border-slate-800 bg-ink-0/95 px-4 pb-3 pt-3 backdrop-blur lg:hidden">
            {action}
          </div>
        </div>
      )}

      {view.name === 'stage' && (
        <div className="mx-auto max-w-xl">
          <Stage challenge={challenge} attempt={view.attempt} devs={devs} onDone={finishStage} />
        </div>
      )}

      {view.name === 'result' && (
        <div className="mx-auto max-w-xl space-y-4">
          <ResultHead attempt={view.attempt} challenge={challenge} devs={devs} />

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => pickAgain(view.attempt.lineup)} className={clsx('flex-1 whitespace-nowrap px-4 py-3.5 font-bold', over ? 'rounded-xl border border-slate-600 text-sm text-slate-200 hover:bg-slate-800' : 'btn-brand text-base text-white')}>
              {over ? t('result.train') : `${t('result.retry')} (${t('attemptsLeft', { count: left })})`}
            </button>
            <button type="button" onClick={() => setWatching(view.attempt)}
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-600 px-4 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-800">
              <FilmStrip size={18} /> {t('result.replay')}
            </button>
          </div>

          {over && <Finished challenge={challenge} attempts={attempts} repoName={repoName} />}

          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <h3 className="mb-3 text-base font-bold text-white">{t('result.duels')}</h3>
            <div className="space-y-4 divide-y divide-slate-800 [&>*+*]:pt-4">
              {view.attempt.duels.map((d, i) => <DuelRow key={i} challenge={challenge} duel={d} devs={devs} />)}
            </div>
          </section>

          {over && !solved && (showSolution ? (
            <section className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <h3 className="text-base font-bold text-white">{t('result.solutionTitle')}</h3>
              <ol className="mt-3 space-y-2">
                {challenge.solution.map((d, i) => (
                  <li key={d} className="flex items-center gap-3 text-sm text-slate-200">
                    <span className="font-mono font-bold text-slate-400">{t('picked', { n: i + 1 })}</span>
                    <img src={devs[d].avatarUrl} alt="" width={32} height={32} className="h-8 w-8 rounded-md" />
                    <span className="min-w-0 flex-1 truncate font-bold">{devs[d].name}</span>
                    <Stats {...challenge.offer[d]} />
                  </li>
                ))}
              </ol>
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

      {watching && (
        <FullBattle challenge={challenge} attempt={watching} repoName={repoName} onClose={() => setWatching(null)} />
      )}
    </div>
  );
}

function ResultHead({ attempt, challenge, devs }: { attempt: Attempt; challenge: DailyRepoChallenge; devs: ShownDev[] }) {
  const t = useTranslations('dailyRepo');
  const ref = useRef<HTMLHeadingElement>(null);
  // Screen readers and keyboards land on the outcome when the stage ends
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, [attempt]);

  const cause = explain(challenge, attempt);
  const phaseIndex = cause.key === 'winEdge' ? cause.against : cause.key === 'winForce' ? null : cause.phase;
  const phaseName = (i: number) => t(`phase.${challenge.rival[i].key}.name`);
  const phase = phaseIndex === null ? null : challenge.rival[phaseIndex];
  const dev = 'dev' in cause ? cause.dev : null;
  const why = t(`cause.${cause.key}`, {
    phase: phase ? t(`phase.${phase.key}.name`) : '',
    phaseLang: phase?.language ?? '',
    dev: dev === null ? '' : devs[dev].name,
    devLang: dev === null ? '' : challenge.offer[dev].language,
    mult: TYPE_ADVANTAGE_MULTIPLIER,
    hpPct: 'hpPct' in cause ? cause.hpPct : 0,
    arrivedPct: 'arrivedPct' in cause ? cause.arrivedPct : 0,
    phases: 'phases' in cause ? cause.phases : 0,
    damage: 'damage' in cause ? cause.damage : 0,
    next: 'next' in cause ? phaseName(cause.next) : '',
    beaten: 'beaten' in cause ? phaseName(cause.beaten) : '',
  });
  const lit = attemptSquares(attempt).filter(Boolean).length;

  return (
    <section className={clsx('rounded-2xl border p-5 text-center', attempt.won ? 'border-commit/60 bg-commit/10' : 'border-slate-700 bg-slate-900/80')}>
      <h2 ref={ref} tabIndex={-1} className="text-2xl font-extrabold text-white outline-none">{t(attempt.won ? 'result.won' : 'result.lost')}</h2>
      <div className="mt-3 flex justify-center"><Squares attempt={attempt} big /></div>
      <p className="mt-2 text-sm text-slate-300">{t('result.squares', { cleared: lit })}</p>
      <h3 className="mt-4 text-[13px] font-bold text-slate-400">{t('result.why')}</h3>
      <p className="mx-auto mt-1 max-w-md text-[15px] leading-relaxed text-slate-100 [overflow-wrap:anywhere]">{why}</p>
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
function FullBattle({ challenge, attempt, repoName, onClose }: { challenge: DailyRepoChallenge; attempt: Attempt; repoName: string; onClose: () => void }) {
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
      key={challenge.id}
    />
  );
}
