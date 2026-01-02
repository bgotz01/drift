-- AlterTable
ALTER TABLE "spots" ADD COLUMN     "googleMapsUrl" TEXT,
ADD COLUMN     "instagramUrl" TEXT,
ADD COLUMN     "otherLinks" JSONB,
ADD COLUMN     "websiteUrl" TEXT;
