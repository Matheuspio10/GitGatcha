-- Prizes won while the player may be away: they wait here and only become BITS when claimed (storedPrizeService.ts).
-- Results closed before this were paid on the spot and have no row, so nothing is paid twice
CREATE TABLE "StoredPrize" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "reason" TEXT NOT NULL,
    "detailText" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "claimedAt" TIMESTAMP(3),

    CONSTRAINT "StoredPrize_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "StoredPrize_userId_claimedAt_expiresAt_idx" ON "StoredPrize"("userId", "claimedAt", "expiresAt");
CREATE INDEX "StoredPrize_expiresAt_idx" ON "StoredPrize"("expiresAt");
ALTER TABLE "StoredPrize" ADD CONSTRAINT "StoredPrize_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Rounds in a row a Dev League lineup repeated without the player opening the game
ALTER TABLE "LeagueLineup" ADD COLUMN "repeats" INTEGER NOT NULL DEFAULT 0;
CREATE INDEX "LeagueLineup_userId_idx" ON "LeagueLineup"("userId");
