import type { EventName, EventPropsOf } from './productEvents';

/** One at a time: the first answer sets the visitor's id, and the next event must carry it. */
let queue: Promise<unknown> = Promise.resolve();

/** Tells the server something the person did or saw (productEvents.ts). Never throws; the server decides whether to keep it. */
export function measure<N extends EventName>(name: N, props: EventPropsOf[N]) {
  if (typeof window === 'undefined' || navigator.webdriver) return;
  queue = queue.then(() => fetch('/api/events', {
    method: 'POST',
    keepalive: true, // still sent when the person leaves the page
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, props }),
  })).catch(() => { /* offline or blocked: nothing depends on it */ });
}
