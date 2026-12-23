import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { OFFER_SIZE, type DailyRepoChallenge } from '@/lib/dailyRepo';
import challengesJson from '@/lib/dailyRepoChallenges.json';
import { devFaces } from '@/lib/dailyRepoDevs';
import DailyRepoClient from './DailyRepoClient';

const challenges = challengesJson as DailyRepoChallenge[];

/** Prototype (GG-PVE-001): reachable by its address only. No menu links to it and search engines skip it. */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('dailyRepo.meta');
  return { title: t('title'), robots: { index: false, follow: false } };
}

export default async function DailyRepoPage() {
  const all = await devFaces(challenges.flatMap(c => c.offer));
  const faces = challenges.map((_, i) => all.slice(i * OFFER_SIZE, (i + 1) * OFFER_SIZE));
  return <DailyRepoClient challenges={challenges} faces={faces} />;
}
