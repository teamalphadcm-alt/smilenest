-- AlterTable
ALTER TABLE "Post" ADD COLUMN "reviewedAt" DATETIME;
ALTER TABLE "Post" ADD COLUMN "reviewerName" TEXT;

-- CreateTable
CREATE TABLE "SeoKeyword" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "keyword" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "intent" TEXT NOT NULL,
    "targetUrl" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
    "targetPosition" INTEGER NOT NULL,
    "searchVolume" INTEGER,
    "volumeSource" TEXT,
    "difficulty" INTEGER,
    "difficultySource" TEXT,
    "notes" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "KeywordRanking" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "keywordId" TEXT NOT NULL,
    "position" INTEGER,
    "rankingUrl" TEXT,
    "source" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "checkedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "KeywordRanking_keywordId_fkey" FOREIGN KEY ("keywordId") REFERENCES "SeoKeyword" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "GscKeywordMetric" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "keywordId" TEXT NOT NULL,
    "startDate" DATETIME NOT NULL,
    "endDate" DATETIME NOT NULL,
    "clicks" INTEGER NOT NULL,
    "impressions" INTEGER NOT NULL,
    "ctr" REAL NOT NULL,
    "position" REAL NOT NULL,
    "topPage" TEXT,
    "fetchedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "GscKeywordMetric_keywordId_fkey" FOREIGN KEY ("keywordId") REFERENCES "SeoKeyword" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "UrlInspection" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "url" TEXT NOT NULL,
    "verdict" TEXT,
    "coverageState" TEXT,
    "indexingState" TEXT,
    "robotsTxtState" TEXT,
    "pageFetchState" TEXT,
    "googleCanonical" TEXT,
    "userCanonical" TEXT,
    "lastCrawlTime" DATETIME,
    "inspectedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "GscSitemap" (
    "path" TEXT NOT NULL PRIMARY KEY,
    "lastSubmitted" DATETIME,
    "lastDownloaded" DATETIME,
    "isPending" BOOLEAN NOT NULL DEFAULT false,
    "errors" INTEGER NOT NULL DEFAULT 0,
    "warnings" INTEGER NOT NULL DEFAULT 0,
    "checkedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "SeoKeyword_keyword_key" ON "SeoKeyword"("keyword");

-- CreateIndex
CREATE INDEX "KeywordRanking_keywordId_checkedAt_idx" ON "KeywordRanking"("keywordId", "checkedAt");

-- CreateIndex
CREATE UNIQUE INDEX "GscKeywordMetric_keywordId_startDate_endDate_key" ON "GscKeywordMetric"("keywordId", "startDate", "endDate");

-- CreateIndex
CREATE INDEX "UrlInspection_url_inspectedAt_idx" ON "UrlInspection"("url", "inspectedAt");
