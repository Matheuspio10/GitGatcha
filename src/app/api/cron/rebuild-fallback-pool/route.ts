import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { rebuildFallbackPools } from '@/lib/fallbackPoolService';
import { closeDueSeasons } from '@/lib/seasonService';
import { maintainSprints } from '@/lib/sprintService';
import { getFeaturedDevLogin } from '@/lib/weeklyEventService';
import { refreshLivingCards } from '@/lib/livingCardService';
import { LIVING_CARD_CRON_BATCH } from '@/lib/livingCards';
import { maintainLeague } from '@/lib/leagueService';
import { checkBackup } from '@/lib/backupHealth';
import { usableReserve } from '@/lib/boosterReserve';
import { sendAlert } from '@/lib/alertService';
import { purgeOldEvents } from '@/lib/productEventService';
import { purgeOldPrizes } from '@/lib/storedPrizeService';
import { alertOnce } from '@/lib/failureAlertService';
import { cronFailureText, describeError, reserveAlertText, type StepFailure } from '@/lib/failureAlert';

/** The whole run stays under maxDuration: the league gets up to this, the sampler what is left. */
const RUN_BUDGET_MS = 270_000;
const LEAGUE_BUDGET_MS = 90_000;

// Fluid compute: up to 300 s on Hobby (the job stops itself at ~270 s and resumes next run)
export const maxDuration = 300;

/**
 * Daily maintenance of the booster sampler (see fallbackPoolService.ts),
 * scheduled in vercel.json. Vercel Cron sends `Authorization: Bearer $CRON_SECRET`.
 * Any step that fails makes the answer a 500 and sends the owner one message.
 */
export async function GET(req: Request) {
  const startedAt = Date.now();
  // Verify cron secret
  const authHeader = req.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  // Without a secret the endpoint would let anyone burn the GitHub quota: refuse to run
  if (!cronSecret) {
    console.error('[Cron] CRON_SECRET is not configured');
    await alertOnce('cron:secret', 'A rotina diária não roda: falta a variável `CRON_SECRET` na Vercel.');
    return NextResponse.json({ error: 'CRON_SECRET is not configured' }, { status: 503 });
  }

  {
    const expectedAuth = `Bearer ${cronSecret}`;
    const providedAuth = authHeader || '';

    // Create hashes to ensure constant time comparison even if lengths differ
    const expectedBuffer = crypto.createHash('sha256').update(expectedAuth).digest();
    const providedBuffer = crypto.createHash('sha256').update(providedAuth).digest();

    if (!crypto.timingSafeEqual(expectedBuffer, providedBuffer)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  // First, so a problem in the maintenance below can't silence it (never throws)
  const backup = await checkBackup();

  // One step failing never stops the others; what failed is told to the owner at the end
  const failures: StepFailure[] = [];
  const step = async <T>(name: string, run: () => Promise<T>): Promise<T | null> => {
    try {
      return await run();
    } catch (err) {
      console.error(`[Cron] ${name} failed:`, err);
      failures.push({ step: name, error: describeError(err) });
      return null;
    }
  };

  // Ranked seasons close here too, in case nobody played or opened the rankings
  const seasonsClosed = await step('Fim da temporada', closeDueSeasons);
  // Sprints too: pays the ones that ended and opens today's (and this week's)
  const sprintsClosed = await step('Sprints', maintainSprints);
  // Draws the Dev of the Week on the week's first run (otherwise the first visit does)
  await step('Dev da Semana', getFeaturedDevLogin);
  const prizesPurged = await step('Limpeza dos prêmios', purgeOldPrizes);
  const eventsPurged = await step('Limpeza da medição', purgeOldEvents);
  // Living cards: a batch every day even without traffic (never throws)
  const livingCards = await refreshLivingCards({ batch: LIVING_CARD_CRON_BATCH, useSlot: false });
  if (livingCards?.failure) failures.push({ step: 'Cartas vivas', error: livingCards.failure });
  // Dev League: closes and pays finished rounds, partial points, next market (never throws)
  const league = await maintainLeague(LEAGUE_BUDGET_MS);
  if (league.error) failures.push({ step: 'Liga Dev', error: league.error });
  const report = await step('Reserva de packs', () => rebuildFallbackPools(Math.max(30_000, RUN_BUDGET_MS - (Date.now() - startedAt))));
  const reserveLeft = await step('Contagem da reserva', usableReserve);

  if (failures.length > 0) await sendAlert(cronFailureText(failures));
  const reserveAlert = reserveLeft === null ? null : reserveAlertText(reserveLeft);
  if (reserveAlert) await sendAlert(reserveAlert);

  return NextResponse.json({
    success: failures.length === 0,
    failures,
    backup,
    seasonsClosed,
    sprintsClosed,
    prizesPurged,
    eventsPurged,
    livingCards: livingCards && { refreshed: livingCards.refreshed, changed: livingCards.changed.length, missing: livingCards.missing.length },
    league,
    report,
    reserveLeft,
    timestamp: new Date().toISOString(),
  }, { status: failures.length === 0 ? 200 : 500 });
}

// Allow POST as well for manual triggers
export { GET as POST };
