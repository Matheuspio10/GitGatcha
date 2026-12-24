-- The player asked not to be measured (/privacy): the choice follows the account to every device
ALTER TABLE "User" ADD COLUMN "measureOffAt" TIMESTAMP(3);

-- Finding a visitor's events, to link them to an account or erase them
CREATE INDEX "ProductEvent_anonId_idx" ON "ProductEvent"("anonId");
