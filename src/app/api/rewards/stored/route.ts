import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { apiError, routeError } from '@/lib/apiResponse';
import { authOptions } from '@/lib/auth';
import { track } from '@/lib/productEventService';
import { enforceRateLimit } from '@/lib/rateLimit';
import { claimStoredPrizes } from '@/lib/storedPrizeService';

/** POST: claims every prize that waits for the player. */
export async function POST(req: Request) {
  try {
    const userId = (await getServerSession(authOptions))?.user?.id;
    if (!userId) return apiError('common.unauthorized', 401);
    const limited = await enforceRateLimit(req, 'stored-prizes', 10, 60, userId);
    if (limited) return limited;
    const { count, total, balance } = await claimStoredPrizes(userId);
    if (count === 0) return apiError('rewards.nothingStored', 404);
    await track('prize_claimed', {}, userId);
    return NextResponse.json({ success: true, count, total, newCurrency: balance });
  } catch (error) {
    return routeError(error, 'rewards.claimFailed', 'POST /api/rewards/stored');
  }
}
