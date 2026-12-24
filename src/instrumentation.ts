import type { Instrumentation } from 'next';

/** Errors no route or page caught (the routes' own are told by routeError). */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;
  const { alertRouteFailure } = await import('./lib/failureAlertService');
  // routePath is the file's path; request.path would carry usernames
  await alertRouteFailure(`${request.method} ${context.routePath}`, 500, err);
};
