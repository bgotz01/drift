-- CreateTable
CREATE TABLE "visited_cities" (
    "id" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "visitDate" TEXT,
    "notes" TEXT,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "visited_cities_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "visited_cities_userId_city_key" ON "visited_cities"("userId", "city");

-- AddForeignKey
ALTER TABLE "visited_cities" ADD CONSTRAINT "visited_cities_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
