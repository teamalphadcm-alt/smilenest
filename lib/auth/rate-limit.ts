import "server-only";
import { db } from "@/lib/db";

/* Fixed-window counter stored in Postgres, so it works across server
   instances. Used to slow down password guessing. */

export async function isLimited(key: string, max: number): Promise<boolean> {
  const row = await db.rateLimit.findUnique({ where: { key } });
  return !!row && row.resetAt.getTime() > Date.now() && row.count >= max;
}

export async function hit(key: string, windowMs: number) {
  const now = Date.now();
  const row = await db.rateLimit.findUnique({ where: { key } });
  if (!row || row.resetAt.getTime() <= now) {
    await db.rateLimit.upsert({
      where: { key },
      create: { key, count: 1, resetAt: new Date(now + windowMs) },
      update: { count: 1, resetAt: new Date(now + windowMs) },
    });
  } else {
    await db.rateLimit.update({ where: { key }, data: { count: { increment: 1 } } });
  }
}

export async function clear(key: string) {
  await db.rateLimit.deleteMany({ where: { key } });
}
