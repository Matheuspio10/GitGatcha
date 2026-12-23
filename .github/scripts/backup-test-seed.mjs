/** Made-up players for backup-test.sh. Refuses to write anywhere but this machine. */
import { PrismaClient } from '@prisma/client';

if (!/@(127\.0\.0\.1|localhost):/.test(process.env.DATABASE_URL ?? '')) throw new Error('Only for a local, made-up database');
const prisma = new PrismaClient();
for (let i = 0; i < 5; i++) {
  const user = await prisma.user.create({ data: { username: `madeup${i}`, email: `secret-person-${i}@example.test`, currency: 700 } });
  await prisma.bitsTransaction.createMany({ data: [
    { userId: user.id, amount: 1000, balanceAfter: 1000, reason: 'test' },
    { userId: user.id, amount: -300, balanceAfter: 700, reason: 'test' },
  ] });
  // Quotes, line breaks and emoji have to survive the trip
  const card = await prisma.card.create({ data: { githubUsername: `madeup${i}`, name: `Dev ${i}`, flavorText: 'it\'s; "quoted"\n\\. line two 🟩', atk: 1, def: 1, hp: 1, rarity: 'Common' } });
  await prisma.userCard.create({ data: { userId: user.id, cardId: card.id } });
  await prisma.battle.create({ data: { challengerId: user.id } });
}
await prisma.$disconnect();
