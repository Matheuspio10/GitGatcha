'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Gift } from '@phosphor-icons/react';
import { useLocale, useTranslations } from 'next-intl';
import { useGameText } from '@/i18n/gameText';
import { useStoredText } from '@/i18n/storedText';
import { bitsReasonLabel } from '@/lib/bitsReasons';
import { prizeLastDay, prizeTotal, type PrizeView } from '@/lib/storedPrizes';

/** Prizes that wait for the player, claimed in one tap. Shows nothing when nothing waits. */
export function StoredPrizes({ prizes: all, onClaimed }: { prizes: PrizeView[]; onClaimed: (balance: number) => void }) {
  const t = useTranslations('store.prizes');
  const locale = useLocale();
  const game = useGameText('game');
  const storedText = useStoredText();
  const [busy, setBusy] = useState(false);
  // Already claimed (or gone) here: the page may still carry them until it refreshes
  const [handled, setHandled] = useState<ReadonlySet<string>>(new Set());
  const prizes = all.filter(p => !handled.has(p.id));
  if (prizes.length === 0) return null;

  const total = prizeTotal(prizes);
  const day = (iso: string) => prizeLastDay(iso, locale);
  const forget = () => setHandled(new Set([...handled, ...prizes.map(p => p.id)]));

  const claim = async () => {
    setBusy(true);
    try {
      const res = await fetch('/api/rewards/stored', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || t('failed'));
        // Claimed in another tab, or expired since the page opened
        if (res.status === 404) forget();
        return;
      }
      toast.success(t('claimed', { bits: data.total }));
      forget();
      onClaimed(data.newCurrency);
    } catch {
      toast.error(t('failed'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-label={t('title', { count: prizes.length })} className="rounded-2xl border border-yellow-500/40 bg-gradient-to-r from-yellow-950/50 via-slate-900 to-amber-950/50 p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-500/20 text-yellow-300 sm:flex">
          <Gift size={28} weight="fill" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-black text-white">{t('title', { count: prizes.length })}</h2>
          <p className="text-sm text-slate-300">{t('text', { date: day(prizes[0].expiresAt), count: prizes.length })}</p>
        </div>
        <button onClick={claim} disabled={busy} className="min-h-11 shrink-0 rounded-xl bg-yellow-500 px-5 py-2.5 font-black text-slate-950 transition-colors hover:bg-yellow-400 disabled:opacity-50">
          {t('claim', { bits: total })}
        </button>
      </div>
      <details className="mt-3 text-sm text-slate-300">
        <summary className="min-h-11 cursor-pointer py-2.5 font-bold text-yellow-200">{t('details')}</summary>
        <ul className="divide-y divide-slate-800">
          {prizes.map(p => (
            <li key={p.id} className="flex items-start gap-3 py-2">
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-white">{game(`bitsReasons.${p.reason}`, bitsReasonLabel(p.reason))}</span>
                <span className="block text-xs text-slate-400">{storedText(p.detail)} · {t('until', { date: day(p.expiresAt) })}</span>
              </span>
              <span className="font-mono font-bold text-yellow-300">+{p.amount}</span>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
