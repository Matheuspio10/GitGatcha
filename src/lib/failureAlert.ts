/**
 * What the owner is told when something breaks, and how often (pure; the wiring
 * is in failureAlertService.ts). Only the route and the kind of error leave the
 * server: an error message can carry a player's data, so it stays in the log.
 */

/** The same failure is told once per window; the log has every occurrence. */
export const FAILURE_REPEAT_HOURS = 6;
/** Different failures told per hour: when everything breaks at once, the first ones are enough. */
export const FAILURE_MAX_PER_HOUR = 10;
/** Usable draws left in the whole booster reserve (about 5 packs) under which it counts as empty. */
export const RESERVE_ALERT_BELOW = 25;

const SAFE_NAME = /^\w{1,60}$/;

/** "PrismaClientKnownRequestError P2024", "AxiosError ERR_BAD_REQUEST HTTP 401": the error's kind, never its message. */
export function describeError(err: unknown): string {
  const e = (err && typeof err === 'object' ? err : {}) as { name?: unknown; code?: unknown; errorCode?: unknown; response?: { status?: unknown } };
  // Prisma puts it in `errorCode` when it can't connect
  const parts = [e.name, e.code ?? e.errorCode].filter((p): p is string => typeof p === 'string' && SAFE_NAME.test(p));
  if (typeof e.response?.status === 'number') parts.push(`HTTP ${e.response.status}`);
  return parts.join(' ') || 'erro desconhecido';
}

export function routeFailureText(route: string, status: number, err: unknown): string {
  return `Erro ${status} em \`${route}\`: ${describeError(err)}. Os detalhes estão nos logs da Vercel. Se repetir, este aviso só volta depois de até ${FAILURE_REPEAT_HOURS} horas.`;
}

export interface StepFailure { step: string; error: string }

export function cronFailureText(failures: readonly StepFailure[]): string {
  const list = failures.map(f => `- ${f.step}: ${f.error}`).join('\n');
  return `A rotina diária falhou em ${failures.length === 1 ? '1 etapa' : `${failures.length} etapas`}. As outras rodaram, e ela tenta de novo amanhã. Os detalhes estão nos logs da Vercel.\n${list}`;
}

export function reserveAlertText(left: number): string | null {
  if (left >= RESERVE_ALERT_BELOW) return null;
  return `A reserva de packs está quase vazia: ${left} sorteios prontos depois da reposição diária. Os packs dependem do GitHub na hora e, se ele falhar, repetem cartas que já existem no jogo.`;
}

/** Counts one hit of `key` in a fixed window shared by every server; false when over the limit. */
export type SharedLimit = (key: string, limit: number, windowSeconds: number) => Promise<boolean>;

/**
 * Tells failures without flooding. Each server first checks its own memory, so
 * a database that is down (when the shared limit can't count) still means few
 * messages and no extra queries.
 */
export function failureAlerter(shared: SharedLimit, send: (text: string) => Promise<unknown>) {
  const told = new Map<string, number>();
  let hour = 0;
  let sentThisHour = 0;

  return async function tell(key: string, text: string, now = Date.now()): Promise<boolean> {
    const last = told.get(key);
    if (last !== undefined && now - last < FAILURE_REPEAT_HOURS * 3_600_000) return false;
    const thisHour = Math.floor(now / 3_600_000);
    if (thisHour !== hour) { hour = thisHour; sentThisHour = 0; }
    if (sentThisHour >= FAILURE_MAX_PER_HOUR) return false;
    // Before any await: parallel requests that fail together count once
    told.set(key, now);
    sentThisHour++;
    if (!await shared(`alert:${key}`, 1, FAILURE_REPEAT_HOURS * 3600)) return false;
    if (!await shared('alert:any', FAILURE_MAX_PER_HOUR, 3600)) return false;
    await send(text);
    return true;
  };
}
