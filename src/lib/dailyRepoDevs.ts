/**
 * Who the borrowed developers of a challenge are, read from their cards when the
 * page opens. A developer who left the game (/remove-my-card) has an anonymized
 * card, so they disappear from here at once: the numbers stay, like on every
 * other card, without name, photo or link. Server only.
 */
import type { OfferedDev } from './dailyRepo';
import { isAnonymousLogin } from './devRemoval';
import { prisma } from './prisma';

export interface DevFace {
  login: string;
  avatarUrl: string;
}

/** One entry per developer, null when they can't be shown (left the game, no such card, database unavailable). */
export async function devFaces(devs: readonly Pick<OfferedDev, 'cardId'>[]): Promise<(DevFace | null)[]> {
  try {
    const cards = await prisma.card.findMany({
      where: { id: { in: devs.map(d => d.cardId) }, removedAt: null },
      select: { id: true, githubUsername: true, avatarUrl: true },
    });
    const byId = new Map(cards.map(c => [c.id, c]));
    return devs.map(({ cardId }) => {
      const card = byId.get(cardId);
      if (!card?.avatarUrl || isAnonymousLogin(card.githubUsername)) return null;
      return { login: card.githubUsername, avatarUrl: card.avatarUrl };
    });
  } catch (err) {
    // The challenge works without faces
    console.error('[DailyRepo] borrowed developers unavailable:', err);
    return devs.map(() => null);
  }
}
