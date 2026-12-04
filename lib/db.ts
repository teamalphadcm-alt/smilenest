import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

/* One Prisma client per server process (re-used across hot reloads in dev). */

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. See .env.example.");
  // Connections per server process. The local `prisma dev` database only
  // copes with a handful at once, so keep it small there.
  const max = Number(process.env.DATABASE_POOL_MAX) || (/localhost|127\.0\.0\.1/.test(url) ? 1 : 10);
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url, max }) });
}

export const db = globalForPrisma.prisma ?? createClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
