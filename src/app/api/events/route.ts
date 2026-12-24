import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getServerSession } from 'next-auth';
import { apiError, routeError } from '@/lib/apiResponse';
import { authOptions } from '@/lib/auth';
import { rateLimitKey } from '@/lib/clientKey';
import { prisma } from '@/lib/prisma';
import { ANON_COOKIE, EVENT_KEEP_DAYS, EVENT_RULES, NO_MEASURE_COOKIE } from '@/lib/productEvents';
import { parseEvent } from '@/lib/productEventSchemas';
import { currentAnonId, forgetMeasured, mayMeasure, saveEvent } from '@/lib/productEventService';
import { rateLimit, tooManyRequests } from '@/lib/rateLimit';

/** New visitors an hour: per address (a classroom fits), and in total. */
const NEW_PER_IP = 30;
const NEW_TOTAL = 3000;

const done = () => new NextResponse(null, { status: 204 });
const fromAnotherSite = (req: Request) => req.headers.get('sec-fetch-site') === 'cross-site';

/** POST { name, props }: something the browser saw (productEvents.ts). Always answers 204: nobody waits for it. */
export async function POST(req: Request) {
  try {
    if (fromAnotherSite(req) || !(await mayMeasure())) return done();
    const body: { name?: unknown; props?: unknown } | null = await req.json().catch(() => null);
    const event = parseEvent(body?.name, body?.props, true);
    if (!event) return done();

    const userId = (await getServerSession(authOptions))?.user?.id ?? null;
    if (!(await rateLimit(rateLimitKey('events', req.headers, userId), 60, 60)).ok) return done();

    let anonId = await currentAnonId();
    if (!anonId && !userId) {
      // Every page starts with a visit: an action from someone who never visited is not a person playing
      if (EVENT_RULES[event.name].action) return done();
      if (!(await rateLimit(rateLimitKey('events-new', req.headers), NEW_PER_IP, 3600)).ok) return done();
      if (!(await rateLimit('events-new:total', NEW_TOTAL, 3600)).ok) return done();
      anonId = randomUUID();
      (await cookies()).set(ANON_COOKIE, anonId, {
        httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: EVENT_KEEP_DAYS * 24 * 60 * 60,
      });
    }
    saveEvent(event, { userId, anonId });
    return done();
  } catch (error) {
    return routeError(error, 'common.internal', 'POST /api/events');
  }
}

/** DELETE: the person asked not to be measured. Remembers it (on the account too) and erases what was measured about them. */
export async function DELETE(req: Request) {
  try {
    if (fromAnotherSite(req)) return apiError('common.invalidRequest');
    const userId = (await getServerSession(authOptions))?.user?.id ?? null;
    if (!(await rateLimit(rateLimitKey('events-off', req.headers, userId), 10, 60)).ok) return tooManyRequests(60);
    const anonId = await currentAnonId();
    // The cookie first: even if erasing fails, nothing new is measured
    const store = await cookies();
    store.set(NO_MEASURE_COOKIE, '1', { sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 365 * 24 * 60 * 60 });
    await forgetMeasured(userId, anonId);
    store.delete(ANON_COOKIE);
    return done();
  } catch (error) {
    return routeError(error, 'common.internal', 'DELETE /api/events');
  }
}

/** PUT: the person turned the measurement on again. */
export async function PUT(req: Request) {
  try {
    if (fromAnotherSite(req)) return apiError('common.invalidRequest');
    const userId = (await getServerSession(authOptions))?.user?.id ?? null;
    if (!(await rateLimit(rateLimitKey('events-off', req.headers, userId), 10, 60)).ok) return tooManyRequests(60);
    if (userId) await prisma.user.updateMany({ where: { id: userId }, data: { measureOffAt: null } });
    (await cookies()).delete(NO_MEASURE_COOKIE);
    return done();
  } catch (error) {
    return routeError(error, 'common.internal', 'PUT /api/events');
  }
}
