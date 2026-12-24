'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { measure } from '@/lib/measure';
import { measureDay, publicPage, visitSource } from '@/lib/productEvents';

const PHONE_WIDTH = 768;
let visitSent = '';
let firstPage = true;

/** Counts the day's first visit and, for visitors, which public pages they open. Shows nothing. */
export function Measure({ signedIn }: { signedIn: boolean }) {
  const pathname = usePathname();
  const locale = useLocale();

  useEffect(() => {
    // The server keeps one a day; this only spares the calls between pages
    const visit = `${measureDay(new Date())}:${signedIn}`;
    if (visitSent !== visit) {
      visitSent = visit;
      measure('session_start', { device: window.innerWidth < PHONE_WIDTH ? 'phone' : 'computer', locale });
    }
    if (!signedIn) {
      const src = firstPage
        ? visitSource(document.referrer, window.location.host, new URLSearchParams(window.location.search).has('ref'))
        : 'internal';
      measure('landing_view', { page: publicPage(pathname), src });
    }
    firstPage = false;
  }, [pathname, signedIn, locale]);

  return null;
}
