-- CreateEnum
CREATE TYPE "SpotCategory" AS ENUM ('FOOD', 'WORK', 'DRINK', 'PARTY', 'CHILL', 'BODY');

-- CreateTable
CREATE TABLE "spots" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "location" TEXT,
    "notes" TEXT[],
    "category" "SpotCategory" NOT NULL,
    "conditions" TEXT[],
    "promoText" TEXT,
    "userId" TEXT NOT NULL,
    "cityId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "spots_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "spots" ADD CONSTRAINT "spots_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "spots" ADD CONSTRAINT "spots_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "visited_cities"("id") ON DELETE CASCADE ON UPDATE CASCADE;
