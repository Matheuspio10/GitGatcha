/**
 * Tells the owner when a route or the daily maintenance fails (texts and limits
 * in failureAlert.ts, delivery in alertService.ts). Nothing here throws. Server only.
 */
import { after } from 'next/server';
import { sendAlert } from './alertService';
import { describeError, failureAlerter, routeFailureText } from './failureAlert';
import { rateLimit } from './rateLimit';

const tell = failureAlerter(async (key, limit, seconds) => (await rateLimit(key, limit, seconds)).ok, sendAlert);

/** A problem worth a message, at most once per window for each `key`. */
export async function alertOnce(key: string, text: string): Promise<void> {
  // Nobody to tell: the caller already logged it
  if (!process.env.ALERT_WEBHOOK_URL) return;
  try {
    await tell(key, text);
  } catch (err) {
    console.error('[Alert] could not tell a failure:', describeError(err));
  }
}

/** `route` is the method and the path as written in the code ("GET /api/profile/[username]"), never the address asked for. */
export function alertRouteFailure(route: string, status: number, err: unknown): Promise<void> {
  return alertOnce(`${route}:${describeError(err)}`, routeFailureText(route, status, err));
}

/** The same, once the player already has their answer. */
export function alertRouteFailureLater(route: string, status: number, err: unknown): void {
  try {
    after(() => alertRouteFailure(route, status, err));
  } catch {
    void alertRouteFailure(route, status, err); // outside a request
  }
}
