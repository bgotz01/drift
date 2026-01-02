/*
  Warnings:

  - The values [DRINK,PARTY,CHILL,BODY] on the enum `SpotCategory` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "SpotCategory_new" AS ENUM ('FOOD', 'WORK', 'FITNESS');
ALTER TABLE "spots" ALTER COLUMN "category" TYPE "SpotCategory_new" USING ("category"::text::"SpotCategory_new");
ALTER TYPE "SpotCategory" RENAME TO "SpotCategory_old";
ALTER TYPE "SpotCategory_new" RENAME TO "SpotCategory";
DROP TYPE "public"."SpotCategory_old";
COMMIT;
