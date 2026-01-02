/*
  Warnings:

  - You are about to drop the column `notes` on the `visited_cities` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "visited_cities" DROP COLUMN "notes",
ADD COLUMN     "firstYear" INTEGER;
