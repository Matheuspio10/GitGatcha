/**
 * Messages to the owner when something needs a person: a Discord webhook
 * (ALERT_WEBHOOK_URL). Without it the message only goes to the server log.
 * Never put a player's data in one: it leaves the server. Server only.
 */
const TIMEOUT_MS = 5_000;
/** Discord refuses longer messages. */
const MAX_LENGTH = 1_900;

/** Never throws and never holds the caller for long. True when the message was delivered. */
export async function sendAlert(text: string): Promise<boolean> {
  console.error(`[Alert] ${text}`);
  const url = process.env.ALERT_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // No pings: text that looks like @everyone stays text
      body: JSON.stringify({ content: text.slice(0, MAX_LENGTH), allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) console.error(`[Alert] webhook answered ${res.status}`);
    return res.ok;
  } catch (err) {
    // The address is a secret: log what went wrong, not the request
    console.error(`[Alert] webhook unreachable: ${(err as Error).name}`);
    return false;
  }
}
