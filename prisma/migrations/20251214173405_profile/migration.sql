-- AlterTable
ALTER TABLE "users" ADD COLUMN     "bio" TEXT,
ADD COLUMN     "currentCity" TEXT,
ADD COLUMN     "instagramHandle" TEXT,
ADD COLUMN     "instagramPublic" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "twitterHandle" TEXT,
ADD COLUMN     "twitterPublic" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "websitePublic" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "websiteUrl" TEXT,
ADD COLUMN     "youtubeHandle" TEXT,
ADD COLUMN     "youtubePublic" BOOLEAN NOT NULL DEFAULT false;
