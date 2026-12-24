import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getUserMissions, nextMissionReset, nextWeeklyReset } from '@/lib/economyService';
import { utcDayStart } from '@/lib/missionUtils';
import { leagueInvite } from '@/lib/leagueService';
import { getStoredPrizes } from '@/lib/storedPrizeService';
import StoreClient from './StoreClient';

export default async function StorePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/');
  }

  const [missions, extra, league, prizes] = await Promise.all([
    getUserMissions(user.id),
    prisma.user.findUnique({ where: { id: user.id }, select: { missionRerollAt: true } }),
    // The store never fails over the league card
    leagueInvite(user.id).catch(() => null),
    getStoredPrizes(user.id).catch(() => []),
  ]);
  const now = new Date();

  return (
    <StoreClient
      userCurrency={user.currency}
      initialMissions={missions}
      missionsResetInMs={nextMissionReset(now).getTime() - now.getTime()}
      weeklyResetInMs={nextWeeklyReset(now).getTime() - now.getTime()}
      canRerollMission={!extra?.missionRerollAt || extra.missionRerollAt.getTime() < utcDayStart(now).getTime()}
      leagueInvite={league}
      prizes={prizes}
    />
  );
}
