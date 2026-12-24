'use client';

import { useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { NO_MEASURE_COOKIE } from '@/lib/productEvents';

const noSubscribe = () => () => {};

/** What this browser says: the choice made here, or a general "don't track me". */
function readBrowser(): 'on' | 'off' | 'browser' {
  if (document.cookie.split('; ').includes(`${NO_MEASURE_COOKIE}=1`)) return 'off';
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.doNotTrack === '1' || nav.globalPrivacyControl ? 'browser' : 'on';
}

/** Turns the measurement off (erasing what it knew) and on again, for this browser and the player's account. */
export function MeasureChoice({ accountOff }: { accountOff: boolean }) {
  const t = useTranslations('privacy.choice');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [account, setAccount] = useState(accountOff);
  const browser = useSyncExternalStore(noSubscribe, readBrowser, () => null);
  const choice = browser === null ? null : account ? 'off' : browser;

  const turn = async (on: boolean) => {
    setBusy(true);
    setFailed(false);
    const ok = await fetch('/api/events', { method: on ? 'PUT' : 'DELETE' }).then(res => res.ok, () => false);
    if (ok) setAccount(false); // the cookie now says it for this browser
    setFailed(!ok);
    setBusy(false);
  };

  return (
    <div className="rounded-2xl border border-slate-700/60 bg-slate-800/30 p-5">
      <p className="text-sm text-slate-200" role="status">{choice ? t(choice) : t('loading')}</p>
      {choice && (
        <button
          type="button"
          onClick={() => turn(choice === 'off')}
          disabled={busy}
          className="mt-4 min-h-11 rounded-xl border border-slate-600 bg-slate-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-700 disabled:opacity-50"
        >
          {t(choice === 'off' ? 'turnOn' : 'turnOff')}
        </button>
      )}
      {failed && <p className="mt-3 text-sm text-rose-300">{t('failed')}</p>}
    </div>
  );
}
