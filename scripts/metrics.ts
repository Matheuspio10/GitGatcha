/**
 * The weekly panel: people who act, D1, D7 and the funnel (docs/product/ANALYTICS.md).
 * Reads only, and prints only totals.
 *
 *   npm run metrics                                (dev database)
 *   npm run metrics -- --weeks 8 --exclude ana,bia (leaves out people the owner knows)
 *
 * Production needs the owner's OK each time:
 *   node --env-file=.env.prod --import tsx scripts/metrics.ts
 */
import { parseArgs } from 'node:util';
import { Prisma } from '@prisma/client';
import { prisma } from '../src/lib/prisma';
import { ACTION_EVENTS, ACTION_REASONS, MEASURE_TIME_ZONE, measureDay } from '../src/lib/productEvents';
import { computePanel, panelStart, panelText, type MetricRows } from '../src/lib/productMetrics';

const DEV_DB_HOST = 'ep-weathered-hill';
const { values } = parseArgs({ options: { weeks: { type: 'string', default: '4' }, exclude: { type: 'string', default: '' } } });
const weeks = Number(values.weeks);
if (!Number.isInteger(weeks) || weeks < 1 || weeks > 26) throw new Error('--weeks: um número de 1 a 26');
const names = values.exclude.split(',').map(n => n.trim().toLowerCase()).filter(Boolean);

/** The day in MEASURE_TIME_ZONE of a column kept in UTC. */
const day = (column: string) => Prisma.raw(`to_char(${column} AT TIME ZONE 'UTC' AT TIME ZONE '${MEASURE_TIME_ZONE}', 'YYYY-MM-DD')`);

async function main() {
  const today = measureDay(new Date());
  // A day of slack: the filter is in UTC, the days are not (computePanel cuts exactly)
  const from = new Date(new Date(`${panelStart(today, weeks)}T00:00:00Z`).getTime() - 86_400_000);

  const [rows, excluded] = await prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SET TRANSACTION READ ONLY`;
    const result: MetricRows = {
      events: await tx.$queryRaw`
        SELECT COALESCE('u:' || "userId", 'a:' || "anonId") AS person, ${day('"createdAt"')} AS day, "name", "props"->>'src' AS src, COUNT(*)::int AS count,
               to_char(MIN("createdAt"), 'YYYY-MM-DD"T"HH24:MI:SS.MS') AS "firstAt"
        FROM "ProductEvent" WHERE "createdAt" >= ${from} GROUP BY 1, 2, 3, 4`,
      actions: await tx.$queryRaw`
        SELECT 'u:' || "userId" AS person, ${day('"createdAt"')} AS day FROM "BitsTransaction"
        WHERE "createdAt" >= ${from} AND "reason" = ANY(${ACTION_REASONS})
        UNION
        SELECT 'u:' || "challengerId", ${day('"createdAt"')} FROM "Battle" WHERE "createdAt" >= ${from}`,
      firsts: await tx.$queryRaw`
        SELECT person, 'action' AS kind, MIN(day) AS day FROM (
          SELECT COALESCE('u:' || "userId", 'a:' || "anonId") AS person, ${day('"createdAt"')} AS day FROM "ProductEvent" WHERE "name" = ANY(${ACTION_EVENTS})
          UNION ALL
          SELECT 'u:' || "userId", ${day('"createdAt"')} FROM "BitsTransaction" WHERE "reason" = ANY(${ACTION_REASONS})
          UNION ALL
          SELECT 'u:' || "challengerId", ${day('"createdAt"')} FROM "Battle"
        ) a GROUP BY person
        UNION ALL
        SELECT COALESCE('u:' || "userId", 'a:' || "anonId"), 'visit', MIN(${day('"createdAt"')}) FROM "ProductEvent"
        WHERE "name" IN ('landing_view', 'session_start') GROUP BY 1`,
      bitsRows: await tx.$queryRaw`SELECT DISTINCT 'u:' || "userId" AS person FROM "BitsTransaction" WHERE "createdAt" >= ${from}`,
      accounts: await tx.$queryRaw`SELECT 'u:' || "id" AS person, ${day('"createdAt"')} AS day FROM "User"`,
      links: await tx.$queryRaw`
        SELECT DISTINCT ON ("anonId") 'a:' || "anonId" AS anon, 'u:' || "userId" AS user FROM "ProductEvent"
        WHERE "anonId" IS NOT NULL AND "userId" IS NOT NULL ORDER BY "anonId", "createdAt"`,
    };
    const known = names.length === 0 ? [] : await tx.user.findMany({ where: { username: { in: names, mode: 'insensitive' } }, select: { id: true } });
    if (known.length < names.length) console.warn(`Aviso: ${names.length - known.length} nome(s) de --exclude não existem.`);
    // Who turned the measurement off is out of the totals too
    const off = await tx.user.findMany({ where: { measureOffAt: { not: null } }, select: { id: true } });
    return [result, new Set([...known, ...off].map(u => `u:${u.id}`))] as const;
  }, { timeout: 60_000 });

  const dev = (process.env.DATABASE_URL ?? '').includes(DEV_DB_HOST);
  console.log(`Banco: ${dev ? 'desenvolvimento' : 'PRODUÇÃO (ou outro que não é o de desenvolvimento)'}. Dia no horário de Brasília. Hoje (${today}) ainda não acabou.\n`);
  console.log(panelText(computePanel(rows, today, weeks, excluded)));
}

main()
  .catch(err => { console.error(err instanceof Error ? err.message : err); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
