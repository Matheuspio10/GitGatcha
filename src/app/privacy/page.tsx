import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { prisma } from '@/lib/prisma';
import { EVENT_KEEP_DAYS } from '@/lib/productEvents';
import { getCurrentUser } from '@/lib/session';
import { MeasureChoice } from './MeasureChoice';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('privacy');
  return { title: t('metaTitle'), description: t('intro') };
}

const SECTIONS = ['cards', 'account', 'measure', 'never', 'who'] as const;

/** What the game keeps about people (docs/product/PRIVACY_AND_LICENSING.md). */
export default async function PrivacyPage() {
  const [t, user] = await Promise.all([getTranslations('privacy'), getCurrentUser()]);
  const accountOff = !!user && !!(await prisma.user.findUnique({ where: { id: user.id }, select: { measureOffAt: true } }))?.measureOffAt;
  const values = { days: EVENT_KEEP_DAYS };
  return (
    <div className="mx-auto max-w-2xl py-6 text-slate-300">
      <h1 className="mb-3 font-display text-3xl font-black text-white">{t('title')}</h1>
      <p className="mb-1">{t('intro')}</p>
      <p className="mb-8 text-sm text-slate-400">{t('updated')}</p>

      {SECTIONS.map(key => (
        <section key={key} className="mb-8">
          <h2 className="mb-3 text-xl font-bold text-white">{t(`${key}.title`)}</h2>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed">
            {(['a', 'b', 'c', 'd'] as const).map(item => <li key={item}>{t(`${key}.${item}`, values)}</li>)}
          </ul>
          {key === 'cards' && (
            <p className="mt-3 text-[15px]">
              {t.rich('leave', { link: chunks => <Link href="/remove-my-card" className="text-indigo-300 underline hover:text-white">{chunks}</Link> })}
            </p>
          )}
          {key === 'measure' && <div className="mt-4"><MeasureChoice accountOff={accountOff} /></div>}
        </section>
      ))}
    </div>
  );
}
