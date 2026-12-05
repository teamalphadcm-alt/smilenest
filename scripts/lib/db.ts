/* Database client for CLI scripts (run with tsx, outside Next.js). */
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../../lib/generated/prisma/client";
import { databaseUrl } from "../../lib/db-url";

for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {}
}

export const db = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: databaseUrl() }) });
