'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback, useSyncExternalStore } from 'react';
import { Card, CardProps } from '@/components/Card';
import { RarityGem } from '@/components/RarityGem';
import { Logo, LogoMark } from '@/components/Logo';
import { motion, AnimatePresence, animate, useReducedMotion, useMotionValue, useTransform } from 'framer-motion';
import { Sparkle, CaretLeft, CaretRight, FastForward } from '@phosphor-icons/react';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { useFitHeight } from '@/lib/useFitHeight';
import { useFullAttention } from '@/lib/useFullAttention';
import {
  playCardFling,
  playCardReveal,
  playPackTear,
  playSuspenseRiser,
  preloadBoosterSounds,
} from '@/lib/boosterAudio';

type RevealCard = CardProps & { isDuplicate?: boolean; shinyUpgrade?: boolean; fragmentsEarned?: number };

export interface BoosterPackTheme {
  gradient?: string;
  border?: string;
  textColor?: string;
  accentColor?: string;
}

interface BoosterRevealProps {
  cards: RevealCard[];
  packDropFragments: { language: string; amount: number } | null;
  onComplete: () => void;
  /** Shown on the sealed pack before it is torn open */
  packName?: string;
  packTheme?: BoosterPackTheme | null;
  /** Label of the button on the summary screen. */
  completeLabel?: string;
}

const RARITY_VALUES: Record<string, number> = {
  Common: 1,
  Uncommon: 2,
  Rare: 3,
  Epic: 4,
  Legendary: 5,
};

// Best card last, like a real booster
function sortCards(cards: RevealCard[]) {
  return [...cards].sort((a, b) => (RARITY_VALUES[a.rarity] || 0) - (RARITY_VALUES[b.rarity] || 0));
}

export type Suspense = 'Rare' | 'Epic' | 'Legendary';

/** Glow time on the card back before it turns (ms). */
const SUSPENSE_MS: Record<Suspense, number> = { Rare: 450, Epic: 1300, Legendary: 1900 };
const SUSPENSE_MS_REDUCED: Record<Suspense, number> = { Rare: 0, Epic: 500, Legendary: 700 };
/** Flip duration (s): slower for the big pulls. */
const FLIP_S: Record<string, number> = { Common: 0.45, Uncommon: 0.45, Rare: 0.55, Epic: 0.8, Legendary: 1.0 };
const FLIP_S_REDUCED = 0.2;

function suspenseFor(rarity: string): Suspense | null {
  return rarity === 'Rare' || rarity === 'Epic' || rarity === 'Legendary' ? rarity : null;
}

function vibrate(pattern: number | number[]) {
  if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(pattern);
}

// Pre-computed random values for epic particle effects (module-level, outside render)
const EPIC_PARTICLE_VALUES = Array.from({ length: 8 }, () => ({
  scale: Math.random() * 2 + 1,
  x: (Math.random() - 0.5) * 180,
  y: (Math.random() - 0.5) * 180,
  rotate: Math.random() * 360,
  delay: Math.random(),
}));

// Touch-first device (no hover, coarse pointer) — decides the hint copy.
const COARSE_POINTER_QUERY = '(hover: none) and (pointer: coarse)';
function subscribeCoarsePointer(onChange: () => void) {
  const mql = window.matchMedia(COARSE_POINTER_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}
function useIsTouchDevice() {
  return useSyncExternalStore(
    subscribeCoarsePointer,
    () => window.matchMedia(COARSE_POINTER_QUERY).matches,
    () => false
  );
}

// ─── Sealed pack ────────────────────────────────────────────────────────

const TEAR_Y = 14; // % from the top where the wrapper rips
const CRIMP_TEETH = 16;
const CRIMP_AMP = 1.6; // % of the pack height
// Hand-tuned jitter so the rip looks torn, not cut (one value per point)
const TEAR_JAG = [0.4, 1.3, -0.6, 1.7, -1.1, 0.5, 1.9, -0.3, 1.1, -1.4, 0.8, 1.5, -0.7, 1.2, -1.0, 0.6, 1.4, -0.5, 0.9, -1.2, 0.3];

type Pt = [number, number];
const toPolygon = (pts: Pt[]) => `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(', ')})`;

function crimpTop(): Pt[] {
  const step = 100 / (CRIMP_TEETH * 2);
  return Array.from({ length: CRIMP_TEETH * 2 + 1 }, (_, k) => [k * step, k % 2 === 0 ? CRIMP_AMP : 0]);
}
function crimpBottomReversed(): Pt[] {
  const step = 100 / (CRIMP_TEETH * 2);
  return Array.from({ length: CRIMP_TEETH * 2 + 1 }, (_, k) => [100 - k * step, k % 2 === 0 ? 100 - CRIMP_AMP : 100]);
}
function tearLine(): Pt[] {
  const n = TEAR_JAG.length - 1;
  return TEAR_JAG.map((j, k) => [(k / n) * 100, TEAR_Y + j]);
}

const STRIP_CLIP = toPolygon([...crimpTop(), ...tearLine().reverse()]);
const BODY_CLIP = toPolygon([...tearLine(), ...crimpBottomReversed()]);

export function PackArt({ name, theme, cardCount }: { name: string; theme?: BoosterPackTheme | null; cardCount: number }) {
  const t = useTranslations('inventory.reveal');
  const textColor = theme?.textColor || '#fff';
  return (
    <div
      className="absolute inset-0"
      style={{ background: theme?.gradient || 'linear-gradient(160deg, #4338ca 0%, #6d28d9 45%, #1e1b4b 100%)' }}
    >
      <div className="absolute inset-0 tex-cubes opacity-20 mix-blend-overlay" />
      <div className="absolute inset-0 tex-noise opacity-25 mix-blend-overlay" />
      {/* Foil sheen */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_25%,rgba(255,255,255,0.28)_45%,transparent_55%,rgba(255,255,255,0.12)_70%,transparent_80%)]" />
      {/* Crimp seals */}
      <div className="absolute top-0 inset-x-0 h-[9%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.18)_0_2px,rgba(0,0,0,0.18)_2px_5px)]" />
      <div className="absolute bottom-0 inset-x-0 h-[7%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.18)_0_2px,rgba(0,0,0,0.18)_2px_5px)]" />
      {/* Tear guide */}
      <div className="absolute inset-x-3 border-t-2 border-dashed border-white/40" style={{ top: `${TEAR_Y}%` }} />
      <div className="absolute right-3 text-[9px] font-black tracking-[0.3em] text-white/60 uppercase" style={{ top: `calc(${TEAR_Y}% + 4px)` }}>
        {t('tearHere')}
      </div>

      <div className="absolute inset-x-0 top-[24%] flex flex-col items-center text-center px-5">
        <div className="text-[11px] font-display font-extrabold tracking-[0.35em] text-white/75 uppercase mb-4">GitGacha</div>
        <LogoMark size={92} className="mb-5 drop-shadow-[0_0_24px_rgba(255,255,255,0.3)]" />
        <h3 className="font-display text-[26px] font-extrabold tracking-tight leading-none drop-shadow-lg" style={{ color: textColor }}>
          {name}
        </h3>
        <div className="mt-3 text-[10px] font-bold uppercase tracking-[0.3em] bg-black/25 px-3 py-1 rounded-full" style={{ color: textColor }}>
          {t('packCards', { count: cardCount })}
        </div>
      </div>
      <div className="absolute bottom-[10%] inset-x-0 text-center text-[10px] font-black tracking-[0.4em] text-white/50 uppercase">
        {t('boosterPack')}
      </div>
    </div>
  );
}

/** Colour of the light leaking from the pack: a hint of the best card inside. */
const SPILL_RGB: Record<string, string> = {
  Common: '255,255,255',
  Uncommon: '134,239,172',
  Rare: '96,165,250',
  Epic: '197,107,255',
  Legendary: '255,200,61',
};

/** How far the torn flap of the strip lifts (deg) once the tear is complete. */
const FLAP_LIFT = 16;
/** Tear progress past which letting go finishes the rip on its own. */
const AUTO_FINISH_AT = 0.8;

type Spark = { id: number; at: number; dx: number; dy: number };

/**
 * The sealed pack. Tear it like a real one: drag across the top strip and the
 * rip follows the pointer, the flap lifts and light leaks out (tinted by the
 * best card inside). A tap, Enter or Space rips it in one go. Once torn, the
 * card stack slides up out of the pack and the empty wrapper falls away.
 */
function BoosterPack({
  name,
  theme,
  cardCount,
  bestRarity,
  tearing,
  tearSignal,
  onTorn,
  onOpened,
}: {
  name: string;
  theme?: BoosterPackTheme | null;
  cardCount: number;
  bestRarity: string;
  tearing: boolean;
  /** Bumped by the parent (Space / Enter) to rip the pack open in one go. */
  tearSignal: number;
  onTorn: () => void;
  onOpened: () => void;
}) {
  const t = useTranslations('inventory.reveal');
  const reduceMotion = useReducedMotion();
  const glowColor = theme?.accentColor || theme?.border || '#a78bfa';
  const spill = SPILL_RGB[bestRarity] ?? SPILL_RGB.Common;

  const progress = useMotionValue(0);
  const [dir, setDir] = useState<1 | -1>(1); // 1: rip from the left edge towards the right
  const tornRef = useRef(false);
  const drag = useRef<{ startX: number; moved: boolean; active: boolean }>({ startX: 0, moved: false, active: false });
  const [sparks, setSparks] = useState<Spark[]>([]);
  const sparkId = useRef(0);
  const lastSparkAt = useRef(0);

  // Holding the pack: it tilts towards the pointer
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const flapRotate = useTransform(progress, v => v * FLAP_LIFT * dir);
  const flapLift = useTransform(progress, v => -v * 7);
  const flapOrigin = dir === 1 ? `100% ${TEAR_Y}%` : `0% ${TEAR_Y}%`;
  const seamWidth = useTransform(progress, v => `${v * 100}%`);
  const seamOpacity = useTransform(progress, [0, 0.04, 1], [0, 0.7, 1]);

  const finish = useCallback(() => {
    if (tornRef.current) return;
    tornRef.current = true;
    progress.set(1);
    onTorn();
    vibrate(30);
    try {
      playPackTear();
    } catch {
      // No audio output (blocked or unavailable): the rip goes on silently
    }
  }, [onTorn, progress]);

  const ripAll = useCallback(() => {
    if (tornRef.current) return;
    if (reduceMotion) return finish();
    animate(progress, 1, { duration: 0.5 * (1 - progress.get()) + 0.12, ease: [0.4, 0, 0.2, 1], onComplete: finish });
  }, [finish, progress, reduceMotion]);

  // Keyboard rip from the parent
  const lastSignal = useRef(tearSignal);
  useEffect(() => {
    if (tearSignal !== lastSignal.current) {
      lastSignal.current = tearSignal;
      ripAll();
    }
  }, [tearSignal, ripAll]);

  // Foil sparks fly off the tear point as it advances
  useEffect(() => {
    if (reduceMotion) return;
    return progress.on('change', v => {
      if (tornRef.current && v >= 1) return;
      if (v - lastSparkAt.current < 0.07) return;
      lastSparkAt.current = v;
      const id = ++sparkId.current;
      const at = dir === 1 ? v * 100 : 100 - v * 100;
      setSparks(s => [...s.slice(-10), { id, at, dx: (Math.random() - 0.5) * 70 + dir * 25, dy: -30 - Math.random() * 50 }]);
      if (navigator.vibrate) navigator.vibrate(4);
    });
  }, [progress, dir, reduceMotion]);

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (tornRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    // Start a fresh rip from the nearer edge; a rip already under way keeps its side
    if (progress.get() === 0) setDir(x < 0.5 ? 1 : -1);
    drag.current = { startX: e.clientX, moved: false, active: true };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    if (!drag.current.active) {
      if (e.pointerType !== 'touch' && !reduceMotion) {
        tiltY.set((x - 0.5) * 14);
        tiltX.set((0.5 - (e.clientY - rect.top) / rect.height) * 10);
      }
      return;
    }
    if (Math.abs(e.clientX - drag.current.startX) > 6) drag.current.moved = true;
    if (!drag.current.moved || tornRef.current) return;
    const reach = dir === 1 ? x : 1 - x;
    // A rip only grows; it never closes again
    if (reach > progress.get()) progress.set(reach);
    if (reach >= 0.98) finish();
  };

  const onPointerUp = () => {
    if (!drag.current.active) return;
    const { moved } = drag.current;
    drag.current.active = false;
    if (tornRef.current) return;
    if (!moved || progress.get() >= AUTO_FINISH_AT) ripAll();
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const shadow = `drop-shadow(0 18px 30px rgba(0,0,0,0.6)) drop-shadow(0 0 22px ${glowColor}55)`;

  // ── Sealed (and being torn) ──
  if (!tearing) {
    return (
      <div className={clsx('relative w-[17rem] h-[27rem]', !reduceMotion && 'pack-float')} style={{ perspective: 900 }}>
        <motion.div
          className="relative w-full h-full select-none"
          style={{ filter: shadow, rotateX: tiltX, rotateY: tiltY }}
        >
          <motion.button
            type="button"
            aria-label={t('tearOpenAria', { name })}
            onClick={e => { if (e.detail === 0) ripAll(); }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={resetTilt}
            className="absolute inset-0 cursor-grab active:cursor-grabbing touch-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/70"
          >
            {/* Body */}
            <div className="absolute inset-0 pointer-events-none" style={{ clipPath: BODY_CLIP }}>
              <PackArt name={name} theme={theme} cardCount={cardCount} />
            </div>
            {/* Light leaking through the open part of the seam */}
            <motion.div
              aria-hidden
              className="absolute h-10 -translate-y-1/2 pointer-events-none z-20"
              style={{
                top: `${TEAR_Y}%`,
                width: seamWidth,
                opacity: seamOpacity,
                ...(dir === 1 ? { left: 0 } : { right: 0 }),
                background: `radial-gradient(ellipse at ${dir === 1 ? '100%' : '0%'} 50%, rgba(255,255,255,0.95), rgba(${spill},0.75) 30%, rgba(${spill},0) 70%), linear-gradient(180deg, transparent 35%, rgba(${spill},0.9) 50%, transparent 65%)`,
                filter: 'blur(1px)',
              }}
            />
            {/* Top strip: the torn part lifts, hinged on the side still sealed */}
            <motion.div
              className="absolute inset-0 pointer-events-none z-10"
              style={{ clipPath: STRIP_CLIP, transformOrigin: flapOrigin, rotate: flapRotate, y: flapLift }}
            >
              <PackArt name={name} theme={theme} cardCount={cardCount} />
            </motion.div>
            {/* Foil sparks */}
            {sparks.map(s => (
              <motion.span
                key={s.id}
                aria-hidden
                className="absolute w-1.5 h-1.5 rounded-[1px] pointer-events-none z-30"
                style={{ left: `${s.at}%`, top: `${TEAR_Y}%`, background: `rgb(${spill})`, boxShadow: `0 0 8px rgb(${spill})` }}
                initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
                animate={{ x: s.dx, y: s.dy, opacity: 0, rotate: 200, scale: 0.4 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                onAnimationComplete={() => setSparks(list => list.filter(x => x.id !== s.id))}
              />
            ))}
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // ── Torn: the flap flies off, the cards come out, the wrapper drops ──
  const stackCount = Math.min(cardCount, DEPTH_POSE.length);
  const T = reduceMotion ? 0.35 : 1.45;
  return (
    <div className="relative w-[17rem] h-[27rem] select-none" style={{ filter: shadow }}>
      {/* Light pouring out of the mouth */}
      <motion.div
        aria-hidden
        className="absolute -inset-x-16 pointer-events-none"
        style={{
          top: `calc(${TEAR_Y}% - 220px)`,
          height: 260,
          background: `radial-gradient(ellipse at 50% 100%, rgba(255,255,255,0.9), rgba(${spill},0.55) 25%, rgba(${spill},0) 65%), repeating-conic-gradient(from 180deg at 50% 100%, rgba(${spill},0) 0deg 7deg, rgba(${spill},0.35) 9deg 11deg, rgba(${spill},0) 13deg 20deg)`,
          maskImage: 'linear-gradient(0deg, #000 10%, transparent 90%)',
          WebkitMaskImage: 'linear-gradient(0deg, #000 10%, transparent 90%)',
        }}
        initial={{ opacity: 0, scaleY: 0.4 }}
        animate={{ opacity: [0, 1, 0.8, 0], scaleY: [0.4, 1.1, 1.2, 1.3] }}
        transition={{ duration: T, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
      />

      {/* The cards, pulled up out of the pack (hidden below the pack's bottom edge until it drops) */}
      <motion.div
        className="absolute inset-0 z-10"
        initial={{ clipPath: 'inset(-150% -40% 4% -40%)' }}
        animate={{ clipPath: ['inset(-150% -40% 4% -40%)', 'inset(-150% -40% 4% -40%)', 'inset(-150% -40% -150% -40%)', 'inset(-150% -40% -150% -40%)'] }}
        transition={{ duration: T, times: [0, 0.48, 0.5, 1] }} // opens up only as the wrapper starts to drop
      >
        <motion.div
          className="absolute left-2 top-[11px] w-64 h-[410px]"
          initial={{ y: 70 }}
          animate={reduceMotion ? { y: 0 } : { y: [70, 70, -250, 0] }}
          transition={reduceMotion ? { duration: T } : { duration: T, times: [0, 0.15, 0.58, 1], ease: ['linear', [0.3, 0, 0.2, 1], [0.5, 0, 0.3, 1.15]] }}
          onAnimationComplete={onOpened}
        >
          {Array.from({ length: stackCount }, (_, i) => stackCount - 1 - i).map(depth => (
            <motion.div
              key={depth}
              className="absolute inset-0"
              style={{ zIndex: 10 - depth }}
              initial={{ x: 0, y: 0, rotate: 0, scale: 1 }}
              animate={DEPTH_POSE[depth]}
              transition={{ delay: T * 0.62, type: 'spring', stiffness: 260, damping: 26 }}
            >
              <CardBack suspense={null} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Front of the wrapper, with a shadow inside the mouth; drops away once the cards are out */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-20"
        style={{ clipPath: BODY_CLIP }}
        initial={{ y: 0, opacity: 1, rotate: 0 }}
        animate={reduceMotion ? { opacity: [1, 0] } : { y: [0, 4, 4, 460], opacity: [1, 1, 1, 0], rotate: [0, 0, 0, dir * 8] }}
        transition={{ duration: T, times: reduceMotion ? [0, 1] : [0, 0.12, 0.5, 0.95], ease: 'easeIn' }}
      >
        <PackArt name={name} theme={theme} cardCount={cardCount} />
        <div className="absolute inset-x-0 h-[9%] bg-gradient-to-b from-black/60 to-transparent" style={{ top: `${TEAR_Y}%` }} />
      </motion.div>

      {/* The torn strip flies off */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-30"
        style={{ clipPath: STRIP_CLIP, transformOrigin: flapOrigin }}
        initial={{ rotate: FLAP_LIFT * dir, y: -7, x: 0, opacity: 1 }}
        animate={reduceMotion ? { opacity: 0 } : { rotate: dir * 48, y: -150, x: dir * -40, opacity: 0 }}
        transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: [0.3, 0.6, 0.4, 1] }}
      >
        <PackArt name={name} theme={theme} cardCount={cardCount} />
      </motion.div>
    </div>
  );
}

// ─── Card back ──────────────────────────────────────────────────────────

const BACK_FRAME: Record<string, string> = {
  none: 'conic-gradient(from var(--gg-spin), #7c4dff, #ff4fa3, #ffb86b, #ff4fa3, #7c4dff)',
  Rare: 'linear-gradient(150deg, #e3eeff, #1d4fd8 30%, #9cc6ff 55%, #13307a 80%, #cfe2ff)',
  Epic: 'conic-gradient(from var(--gg-spin), #5b1a9a, #e48bff, #7b5cff, #ff7ad1, #5b1a9a)',
  Legendary: 'conic-gradient(from var(--gg-spin), #fff3c4, #c98a12, #ffe27a, #8a5208, #fff3c4)',
};
const BACK_GLOW: Record<string, string> = {
  none: '0 12px 26px rgba(0,0,0,0.6), 0 0 18px rgba(124,77,255,0.45)',
  Rare: '0 0 30px rgba(79,157,255,0.75)',
  Epic: '0 0 45px rgba(197,107,255,0.9)',
  Legendary: '0 0 60px rgba(255,200,61,1)',
};

export function CardBack({ suspense }: { suspense: Suspense | null }) {
  const key = suspense ?? 'none';
  return (
    <div className="gg-card relative w-full h-full">
      <div aria-hidden className="gg-shadow transition-shadow duration-500" style={{ boxShadow: BACK_GLOW[key] }} />
      <div className="gg-frame gg-chamfer animate-[ggSpin_7s_linear_infinite]" style={{ background: BACK_FRAME[key] }}>
        <div
          className="gg-chamfer relative h-full overflow-hidden flex flex-col items-center justify-center gap-3"
          style={{
            ['--c' as string]: '13px',
            background:
              'radial-gradient(60% 40% at 50% 45%, rgba(124,77,255,0.35), transparent 70%), repeating-linear-gradient(90deg, transparent 0 27px, rgba(255,255,255,0.05) 27px 28px), #0d0d16',
          }}
        >
          {/* Commit lanes */}
          <svg aria-hidden className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 244 398" preserveAspectRatio="none">
            <g fill="none" stroke="#7c4dff" strokeOpacity=".55" strokeWidth="2">
              <path d="M40 0V398" /><path d="M122 0V140" /><path d="M122 258V398" /><path d="M204 0V398" />
              <path d="M40 90C40 120 122 110 122 140" /><path d="M204 300C204 270 122 280 122 258" />
            </g>
            <g fill="#06060b" stroke="#3ddc97" strokeWidth="2">
              <circle cx="40" cy="40" r="5" /><circle cx="40" cy="330" r="5" /><circle cx="204" cy="70" r="5" />
              <circle cx="204" cy="350" r="5" /><circle cx="122" cy="40" r="5" /><circle cx="122" cy="360" r="5" />
            </g>
          </svg>

          {/* Suspense inner glow */}
          {suspense && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  suspense === 'Legendary' ? 'radial-gradient(circle at 50% 45%, rgba(255,200,61,0.55), transparent 65%)'
                  : suspense === 'Epic' ? 'radial-gradient(circle at 50% 45%, rgba(197,107,255,0.5), transparent 65%)'
                  : 'radial-gradient(circle at 50% 45%, rgba(79,157,255,0.4), transparent 65%)',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 1, 0.5, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatType: 'mirror' }}
            />
          )}

          <LogoMark size={112} className="relative drop-shadow-[0_0_22px_rgba(255,79,163,0.5)]" />
          <Logo size={20} showMark={false} className="relative" />
          <div className="relative font-mono text-[10px] tracking-[0.2em] text-slate-400">git pull --rarity</div>
        </div>
      </div>
    </div>
  );
}

// ─── NEW / DUP badge ────────────────────────────────────────────────────

function NewDupBadge({ card, className }: { card: RevealCard; className?: string }) {
  const t = useTranslations('inventory.reveal');
  return card.isDuplicate ? (
    <div className={clsx('bg-slate-900/90 backdrop-blur-xl text-rose-400 text-xs font-black px-3 py-1.5 rotate-12 shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] border border-rose-500/50 rounded-full pointer-events-none tracking-widest uppercase', className)}>
      {t('dup')} <span className="text-rose-300 drop-shadow-[0_0_4px_rgba(244,63,94,0.8)]">+{card.fragmentsEarned}</span>
    </div>
  ) : (
    <div className={clsx('bg-slate-900/90 backdrop-blur-xl text-emerald-400 text-[10px] font-black px-3 py-1.5 -rotate-12 shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] border border-emerald-500/50 rounded-full pointer-events-none tracking-widest uppercase', className)}>
      {t('new')}
    </div>
  );
}

// ─── One card in the face-down stack ────────────────────────────────────

// Offsets of the cards under the top one, so the pile looks hand-stacked
const DEPTH_POSE = [
  { x: 0, y: 0, rotate: 0, scale: 1 },
  { x: 7, y: 9, rotate: 3.5, scale: 0.97 },
  { x: -6, y: 16, rotate: -3, scale: 0.94 },
  { x: 4, y: 22, rotate: 1.5, scale: 0.91 },
];

type EnterMode = 'deal' | 'forward' | 'back' | 'emerge';

function StackCard({
  card,
  depth,
  isRevealed,
  suspense,
  justRevealed,
  enterMode,
  onActivate,
  onSwipe,
}: {
  card: RevealCard;
  depth: number;
  isRevealed: boolean;
  suspense: Suspense | null;
  justRevealed: boolean;
  enterMode: EnterMode;
  onActivate: () => void;
  onSwipe: (dir: 1 | -1) => void;
}) {
  const t = useTranslations('inventory.reveal');
  const reduceMotion = useReducedMotion();
  const isTop = depth === 0;
  const pose = DEPTH_POSE[Math.min(depth, DEPTH_POSE.length - 1)];
  const flipS = reduceMotion ? FLIP_S_REDUCED : FLIP_S[card.rarity] ?? 0.45;

  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-220, 220], [-14, 14]);
  const draggedRef = useRef(false);

  const initial =
    enterMode === 'back' && isTop
      ? { x: -420, y: -40, rotate: -25, scale: 1, opacity: 0 }
      : enterMode === 'deal'
        ? { x: pose.x, y: pose.y + 90, rotate: pose.rotate, scale: pose.scale, opacity: 0 }
        : enterMode === 'emerge'
          ? { ...pose, opacity: depth < DEPTH_POSE.length ? 1 : 0 } // already in place: it came out of the pack
          : { ...pose, opacity: 0 };

  const shaking = isTop && !isRevealed && !reduceMotion && (suspense === 'Epic' || suspense === 'Legendary');

  return (
    <motion.div
      className="absolute inset-0"
      style={{ zIndex: 10 - depth }}
      initial={initial}
      animate={{ ...pose, opacity: depth < DEPTH_POSE.length ? 1 : 0 }}
      exit="fling"
      variants={{
        // `custom` comes from AnimatePresence: { dir, reduce }
        fling: (c: { dir: number; reduce: boolean }) =>
          c.reduce
            ? { opacity: 0, x: c.dir * 60, transition: { duration: 0.2 } }
            : { x: c.dir * 620, y: -90, rotate: c.dir * 34, opacity: 0, transition: { duration: 0.45, ease: [0.4, 0, 1, 1] } },
      }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 26,
        delay: enterMode === 'deal' ? depth * 0.07 : 0,
      }}
      aria-hidden={!isTop}
    >
      {/* Legendary rays behind the card while it charges */}
      <AnimatePresence>
        {isTop && suspense === 'Legendary' && !isRevealed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={reduceMotion ? { opacity: 0.8, scale: 1.6 } : { opacity: 1, scale: 2, rotate: 90 }}
            exit={{ opacity: 0, scale: 2.6 }}
            transition={{ duration: 2, repeat: reduceMotion ? 0 : Infinity, ease: 'linear' }}
            className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0deg,rgba(250,204,21,0.4)_10deg,transparent_20deg,rgba(250,204,21,0.4)_30deg,transparent_40deg,rgba(250,204,21,0.4)_50deg,transparent_60deg)] rounded-full blur-xl pointer-events-none -z-10"
          />
        )}
      </AnimatePresence>

      {/* Epic particles while it charges */}
      <AnimatePresence>
        {isTop && suspense === 'Epic' && !isRevealed && !reduceMotion && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute -inset-10 pointer-events-none -z-10">
            {EPIC_PARTICLE_VALUES.map((pv, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                animate={{ scale: pv.scale, x: pv.x, y: pv.y, opacity: 0, rotate: pv.rotate }}
                transition={{ duration: 1, repeat: Infinity, delay: pv.delay }}
                className="absolute left-1/2 top-1/2 w-2 h-2 bg-purple-400 rounded-sm shadow-[0_0_10px_#a855f7]"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Afterglow of a Legendary */}
      {isTop && isRevealed && card.rarity === 'Legendary' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1.12 }}
          transition={{ delay: flipS * 0.6 }}
          className="absolute inset-0 bg-yellow-400/30 blur-3xl -z-10 pointer-events-none"
        />
      )}

      {/* Drag layer: a revealed top card can be swiped away */}
      <motion.div
        className={clsx(
          'relative w-full h-full rounded-xl touch-pan-y',
          isTop && 'cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/70'
        )}
        style={{ x: dragX, rotate: dragRotate }}
        drag={isTop && isRevealed ? 'x' : false}
        dragSnapToOrigin
        dragElastic={0.6}
        onPointerDown={() => { draggedRef.current = false; }}
        onDragStart={() => { draggedRef.current = true; }}
        onDragEnd={(_, { offset, velocity }) => {
          if (offset.x < -90 || velocity.x < -500) onSwipe(-1);
          else if (offset.x > 90 || velocity.x > 500) onSwipe(1);
        }}
        onClick={() => {
          if (!isTop) return;
          if (draggedRef.current) { draggedRef.current = false; return; }
          onActivate();
        }}
        role={isTop ? 'button' : undefined}
        tabIndex={isTop ? 0 : -1}
        aria-label={isTop ? (isRevealed ? t('nextCardAria', { name: card.name, rarity: card.rarity }) : t('flipCard')) : undefined}
      >
        {/* Suspense shake */}
        <motion.div
          className="w-full h-full"
          style={{ perspective: 1000 }}
          animate={
            shaking
              ? suspense === 'Legendary'
                ? { x: [0, -4, 4, -3, 3, 0], y: [0, -2, 2, -2, 2, 0], rotate: [0, -1, 1, -1, 1, 0] }
                : { x: [0, -2, 2, -2, 2, 0], rotate: [0, -0.5, 0.5, 0] }
              : { x: 0, y: 0, rotate: 0 }
          }
          transition={shaking ? { repeat: Infinity, duration: suspense === 'Legendary' ? 0.12 : 0.18 } : { duration: 0.1 }}
        >
          {/* Flip */}
          <motion.div
            className="w-full h-full relative"
            initial={false}
            animate={{ rotateY: isRevealed ? 180 : 0, scale: isRevealed && justRevealed && !reduceMotion && card.rarity === 'Legendary' ? [1, 1.08, 1] : 1 }}
            transition={{ duration: flipS, ease: [0.2, 0.8, 0.25, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
              <CardBack suspense={isTop && !isRevealed ? suspense : null} />
            </div>

            {(isTop || isRevealed) && (
              <div
                className="absolute inset-0"
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <Card {...card} disableLink />

                {/* Epic reveal sweep */}
                {card.rarity === 'Epic' && justRevealed && !reduceMotion && (
                  <motion.div
                    initial={{ left: '-100%', opacity: 1 }}
                    animate={{ left: '200%', opacity: [1, 1, 0] }}
                    transition={{ duration: 1, ease: 'easeIn', delay: flipS * 0.5 }}
                    className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[-20deg] z-50 pointer-events-none"
                  />
                )}
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* NEW / DUP once face-up */}
        <AnimatePresence>
          {isTop && isRevealed && (
            <motion.div
              className="absolute -top-3 -right-3 z-50"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15, delay: justRevealed ? flipS * 0.8 : 0 }}
            >
              <NewDupBadge card={card} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

// ─── Main component ─────────────────────────────────────────────────────

type Stage = 'pack' | 'tearing' | 'cards' | 'summary';

/** Height of the pack and of the pile, with room for the cards under the top one. */
const STAGE_HEIGHT = 440;

export function BoosterReveal({
  cards,
  packDropFragments,
  onComplete,
  packName = 'Booster',
  packTheme,
  completeLabel,
}: BoosterRevealProps) {
  const t = useTranslations('inventory.reveal');
  const reduceMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const sortedCards = useMemo(() => sortCards(cards), [cards]);

  const [stage, setStage] = useState<Stage>('pack');
  const [currentIndex, setCurrentIndex] = useState(0);
  // Which cards were flipped face-up (kept when bringing a card back)
  const [revealed, setRevealed] = useState<boolean[]>([]);
  const [suspense, setSuspense] = useState<{ index: number; rarity: Suspense } | null>(null);
  const [lastRevealed, setLastRevealed] = useState<number | null>(null);
  const [flingDir, setFlingDir] = useState<1 | -1>(-1);
  const [enterMode, setEnterMode] = useState<EnterMode>('deal');
  const [flashKey, setFlashKey] = useState(0);
  const [tearSignal, setTearSignal] = useState(0);

  const [revealedFor, setRevealedFor] = useState(sortedCards);
  if (revealedFor !== sortedCards) {
    // New pack: reset progress (state adjustment during render, no effect needed)
    setRevealedFor(sortedCards);
    setRevealed([]);
    setCurrentIndex(0);
    setStage('pack');
    setSuspense(null);
    setLastRevealed(null);
    setEnterMode('deal');
  }

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);
  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  useEffect(() => { preloadBoosterSounds(); }, []);

  // Nothing over the pack, and the buttons on the screen without scrolling
  useFullAttention();
  const { rootRef, stageRef, scale } = useFitHeight<HTMLDivElement, HTMLDivElement>(STAGE_HEIGHT, stage === 'summary');
  useEffect(() => { if (stage === 'summary') window.scrollTo({ top: 0 }); }, [stage]);

  const total = sortedCards.length;
  const currentCard = sortedCards[currentIndex] as RevealCard | undefined;
  const isCurrentRevealed = !!revealed[currentIndex];
  const busy = suspense !== null;

  // ── Actions ──

  // Space / Enter on the sealed pack: rip it in one go (BoosterPack plays the tear)
  const tearPack = useCallback(() => {
    if (stage === 'pack') setTearSignal(n => n + 1);
  }, [stage]);

  const onPackTorn = useCallback(() => setStage('tearing'), []);
  const onPackOpened = useCallback(() => {
    setEnterMode('emerge');
    setStage(s => (s === 'tearing' ? 'cards' : s));
  }, []);

  const skipIntro = useCallback(() => {
    clearTimers();
    setEnterMode('deal');
    setStage('cards');
  }, [clearTimers]);

  const doReveal = useCallback((index: number) => {
    const card = sortedCards[index];
    if (!card) return;
    setSuspense(null);
    setRevealed(prev => {
      if (prev[index]) return prev;
      const next = [...prev];
      next[index] = true;
      return next;
    });
    setLastRevealed(index);
    const flipS = reduceMotion ? FLIP_S_REDUCED : FLIP_S[card.rarity] ?? 0.45;
    // Land the sound when the face shows
    later(() => playCardReveal(card.rarity), flipS * 450);
    if (card.rarity === 'Legendary') {
      later(() => {
        setFlashKey(k => k + 1);
        vibrate([100, 50, 100, 50, 200]);
      }, flipS * 600);
    } else if (card.rarity === 'Epic' || card.rarity === 'Rare') {
      later(() => vibrate(50), flipS * 500);
    }
  }, [sortedCards, reduceMotion, later]);

  const flipTop = useCallback(() => {
    if (stage !== 'cards' || busy || !currentCard || revealed[currentIndex]) return;
    const s = suspenseFor(currentCard.rarity);
    const pause = s ? (reduceMotion ? SUSPENSE_MS_REDUCED : SUSPENSE_MS)[s] : 0;
    vibrate(20);
    if (s && pause > 0) {
      const index = currentIndex;
      setSuspense({ index, rarity: s });
      if (s !== 'Rare') playSuspenseRiser(pause / 1000, s === 'Legendary');
      later(() => doReveal(index), pause);
    } else {
      doReveal(currentIndex);
    }
  }, [stage, busy, currentCard, revealed, currentIndex, reduceMotion, later, doReveal]);

  const goToSummary = useCallback(() => {
    clearTimers();
    setSuspense(null);
    setStage('summary');
  }, [clearTimers]);

  const flingTop = useCallback((dir: 1 | -1) => {
    if (stage !== 'cards' || busy || !revealed[currentIndex]) return;
    setFlingDir(dir);
    setEnterMode('forward');
    playCardFling();
    const next = currentIndex + 1;
    setCurrentIndex(next);
    if (next >= total) later(goToSummary, reduceMotion ? 220 : 480);
  }, [stage, busy, revealed, currentIndex, total, later, goToSummary, reduceMotion]);

  const bringBack = useCallback(() => {
    if (stage !== 'cards' || busy || currentIndex === 0) return;
    setEnterMode('back');
    setFlingDir(1); // whatever falls off the pile meanwhile leaves to the right
    setCurrentIndex(i => i - 1);
  }, [stage, busy, currentIndex]);

  const activateTop = useCallback(() => {
    if (revealed[currentIndex]) flingTop(-1);
    else flipTop();
  }, [revealed, currentIndex, flingTop, flipTop]);

  const revealAll = useCallback(() => {
    clearTimers();
    setSuspense(null);
    setRevealed(sortedCards.map(() => true));
    const best = sortedCards[sortedCards.length - 1];
    if (best) playCardReveal(best.rarity);
    setCurrentIndex(sortedCards.length);
    setStage('summary');
  }, [clearTimers, sortedCards]);

  // ── Keyboard: Space/Enter flip or throw, → next, ← bring the last card back ──
  useEffect(() => {
    if (stage === 'summary') return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target;
      // Let focused buttons/links handle their own Space/Enter
      if (target instanceof Element && target.closest('button, a, input, textarea, select')) {
        if (e.key === ' ' || e.key === 'Enter') return;
      }
      if (stage === 'pack') {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          tearPack();
        }
        return;
      }
      if (stage !== 'cards') return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        activateTop();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        flingTop(-1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        bringBack();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage, tearPack, activateTop, flingTop, bringBack]);

  // ── Summary screen ──
  if (stage === 'summary') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-7xl mx-auto space-y-6 sm:space-y-12 z-20 sm:pb-20 pt-6 sm:pt-10 px-4"
      >
        <div className="text-center">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] mb-3 uppercase">
            {t('summary.title')}
          </h2>
          <p className="text-slate-300 uppercase tracking-widest text-sm font-semibold">{t('summary.subtitle')}</p>
          <p className="mt-3 font-bold text-yellow-500">+50 XP</p>
        </div>

        {packDropFragments && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center gap-3 bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-amber-500/50 shadow-[0_4px_20px_rgba(245,158,11,0.3),inset_0_1px_1px_rgba(255,255,255,0.1)]">
              <Sparkle size={24} weight="fill" className="text-amber-400 animate-pulse" />
              <span className="font-bold text-slate-200 text-lg">
                {t.rich('summary.bonus', {
                  amount: packDropFragments.amount,
                  language: packDropFragments.language,
                  hl: chunks => <span className="text-amber-400 font-black text-xl drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]">{chunks}</span>,
                })}
              </span>
            </div>
          </motion.div>
        )}

        <div className="flex flex-wrap justify-center gap-6 mt-8">
          {sortedCards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, type: 'spring' }}
              className="relative"
            >
              <Card {...c} />
              <NewDupBadge card={c} className="absolute -top-3 -right-3 z-50" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: sortedCards.length * 0.1 + 0.3 }}
          // Always at hand: five cards are several phone screens tall
          className="pointer-events-none sticky bottom-0 z-[60] -mx-4 bg-gradient-to-t from-ink-0 via-ink-0/85 to-transparent px-4 pt-10 pb-[calc(1rem+env(safe-area-inset-bottom))] text-center"
        >
          <button
            onClick={onComplete}
            className="pointer-events-auto whitespace-nowrap px-6 py-3.5 sm:px-10 sm:py-4 rounded-2xl bg-slate-100 hover:bg-white border border-white text-slate-900 font-extrabold tracking-[0.15em] text-sm uppercase transition-all shadow-[0_4px_20px_rgba(255,255,255,0.3),inset_0_2px_4px_rgba(255,255,255,1)] hover:shadow-[0_8px_30px_rgba(255,255,255,0.5)] hover:-translate-y-1 active:translate-y-0 active:shadow-md"
          >
            {completeLabel ?? t('summary.addToCollection')}
          </button>
        </motion.div>
      </motion.div>
    );
  }

  // ── Pack / stack phases ──
  const inPack = stage === 'pack' || stage === 'tearing';
  const unrevealedLeft = sortedCards.filter((_, i) => i >= currentIndex && !revealed[i]).length;
  const stackCards = sortedCards
    .map((c, i) => ({ c, i }))
    .slice(currentIndex)
    .reverse(); // deepest first in the DOM, top card painted last

  let hint: string;
  if (stage === 'tearing') hint = t('hints.pulling');
  else if (inPack) hint = isTouch ? t('hints.tearTouch') : t('hints.tearMouse');
  else if (busy) hint = suspense?.rarity === 'Legendary' ? t('hints.legendary') : suspense?.rarity === 'Epic' ? t('hints.epic') : '…';
  else if (!isCurrentRevealed) hint = isTouch ? t('hints.flipTouch') : t('hints.flipMouse');
  else hint = isTouch ? t('hints.nextTouch') : t('hints.nextMouse');

  const caption =
    !inPack && currentCard && isCurrentRevealed
      ? currentCard.isDuplicate
        ? t(currentCard.shinyUpgrade ? 'caption.duplicateShiny' : 'caption.duplicate', { amount: currentCard.fragmentsEarned ?? 0, language: currentCard.primaryLanguage || '' })
        : t('caption.newCard')
      : null;

  return (
    <div ref={rootRef} className="relative w-full max-w-5xl mx-auto flex flex-col items-center gap-2 py-2 sm:gap-5 sm:py-4 [@media(max-height:480px)]:gap-2 [@media(max-height:480px)]:py-1 overscroll-none">
      {/* Legendary charge: dim the page */}
      <AnimatePresence>
        {suspense?.rarity === 'Legendary' && (
          <motion.div
            key="dim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 pointer-events-none z-0"
          />
        )}
      </AnimatePresence>
      {/* Legendary reveal flash */}
      {flashKey > 0 && (
        <motion.div
          key={flashKey}
          initial={{ opacity: reduceMotion ? 0.25 : 0.9 }}
          animate={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.4 : 0.9 }}
          className="fixed inset-0 bg-yellow-100 pointer-events-none z-[100]"
        />
      )}

      {/* Progress: one pip per card, rarity shown once revealed */}
      <div className="relative z-10 flex items-center gap-3 bg-slate-900/60 px-4 py-2 rounded-full border border-slate-700/50 backdrop-blur-md">
        <div className="flex items-center gap-1.5" aria-hidden>
          {sortedCards.map((c, i) => (
            <span key={i} className={clsx('flex items-center justify-center w-4 h-4', !inPack && i === currentIndex && 'scale-125')}>
              {revealed[i] ? (
                <RarityGem rarity={c.rarity} size={14} title="" />
              ) : (
                <span className={clsx('block w-2 h-2 rounded-full', !inPack && i === currentIndex ? 'bg-slate-200' : 'bg-slate-600')} />
              )}
            </span>
          ))}
        </div>
        <span className="text-slate-400 font-bold tracking-widest text-xs" aria-live="polite">
          {inPack ? t('cardsCount', { count: total }) : `${Math.min(currentIndex + 1, total)} / ${total}`}
        </span>
      </div>

      {/* Stage */}
      <div ref={stageRef} className="relative z-10 w-full" style={{ height: STAGE_HEIGHT * scale }}>
      <div className="flex w-full origin-top items-center justify-center" style={{ height: STAGE_HEIGHT, transform: scale < 1 ? `scale(${scale})` : undefined }}>
        {inPack ? (
          <BoosterPack
            name={packName}
            theme={packTheme}
            cardCount={total}
            bestRarity={sortedCards[total - 1]?.rarity ?? 'Common'}
            tearing={stage === 'tearing'}
            tearSignal={tearSignal}
            onTorn={onPackTorn}
            onOpened={onPackOpened}
          />
        ) : (
          <>
            {/* Desktop side buttons */}
            <button
              onClick={bringBack}
              disabled={currentIndex === 0 || busy}
              aria-label={t('prevCard')}
              className="hidden md:flex absolute left-10 top-1/2 -translate-y-1/2 p-4 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-slate-800 transition-colors z-40 shadow-xl"
            >
              <CaretLeft size={32} weight="bold" className="text-white" />
            </button>
            <button
              onClick={() => flingTop(-1)}
              disabled={!isCurrentRevealed || busy}
              aria-label={currentIndex === total - 1 ? t('viewSummaryAria') : t('nextCard')}
              title={isCurrentRevealed ? undefined : t('flipFirst')}
              className={clsx(
                'hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 p-4 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors z-40 shadow-xl group',
                'disabled:opacity-30 disabled:hover:bg-slate-800 disabled:cursor-not-allowed',
                isCurrentRevealed && !busy && 'animate-pulse motion-reduce:animate-none'
              )}
            >
              <CaretRight size={32} weight="bold" className="text-white group-hover:translate-x-1 transition-transform" />
            </button>

            {/* The pile */}
            <div className="relative w-64 h-[410px]">
              <AnimatePresence custom={{ dir: flingDir, reduce: !!reduceMotion }}>
                {stackCards.map(({ c, i }) => (
                  <StackCard
                    key={i}
                    card={c}
                    depth={i - currentIndex}
                    isRevealed={!!revealed[i]}
                    suspense={suspense && suspense.index === i ? suspense.rarity : null}
                    justRevealed={lastRevealed === i}
                    enterMode={enterMode}
                    onActivate={activateTop}
                    onSwipe={flingTop}
                  />
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
      </div>

      {/* Hint / caption: the room of both, so the pile doesn't jump when a caption comes */}
      <div className="relative z-10 min-h-[66px] [@media(max-height:480px)]:hidden flex flex-col items-center justify-center gap-2 px-4 text-center">
        {caption && (
          <div className={clsx('text-sm font-bold', currentCard?.isDuplicate ? 'text-rose-300' : 'text-emerald-300')}>{caption}</div>
        )}
        <div className="text-slate-300 text-xs sm:tracking-widest uppercase font-bold bg-slate-900/60 border border-white/10 px-4 py-2 sm:px-6 sm:py-3 rounded-full backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
          {hint}
        </div>
      </div>

      {/* Controls */}
      <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 sm:px-4">
        {inPack && (
          <button
            onClick={skipIntro}
            disabled={stage === 'tearing'}
            className="min-h-11 whitespace-nowrap px-3.5 sm:px-5 py-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-bold sm:tracking-widest uppercase transition-colors disabled:opacity-40"
          >
            {t('skipIntro')}
          </button>
        )}
        {!inPack && (
          <button
            onClick={() => flingTop(-1)}
            disabled={!isCurrentRevealed || busy}
            className="md:hidden min-h-11 whitespace-nowrap px-3.5 py-2.5 rounded-full bg-slate-800 border border-slate-600 text-white text-xs font-bold sm:tracking-widest uppercase shadow-lg transition-opacity disabled:opacity-0 disabled:pointer-events-none"
          >
            {currentIndex === total - 1 ? t('viewSummary') : t('nextCard')}
          </button>
        )}
        <button
          onClick={revealAll}
          className="inline-flex min-h-11 items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-indigo-600/90 hover:bg-indigo-500 border border-indigo-400/60 text-white text-xs font-black sm:tracking-widest uppercase shadow-[0_0_18px_rgba(79,70,229,0.35)] transition-colors"
        >
          {t('revealAll')}{!inPack && unrevealedLeft > 0 ? ` (${unrevealedLeft})` : ''}
          <FastForward size={14} weight="bold" />
        </button>
      </div>
    </div>
  );
}
