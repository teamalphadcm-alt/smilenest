/* Forgot the admin password?  Run:  npm run admin:reset
   This removes the admin account's password and signs it out everywhere.
   The next visit to /admin/login asks for a new password (first sign-in). */

import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../lib/generated/prisma/client";
import { databaseUrl } from "../lib/db-url";

for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {}
}

const email = (process.env.ADMIN_EMAIL || "sathyabhushan.developer@gmail.com").trim().toLowerCase();
const db = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: databaseUrl() }) });

async function main() {
  const user = await db.user.findUnique({ where: { email } });
  if (!user) {
    console.log(`No password is set for ${email} yet — just sign in at /admin/login to choose one.`);
  } else {
    // Posts and uploads stay; they just lose the "created by" link.
    await db.user.delete({ where: { id: user.id } });
    console.log(`Password cleared for ${email}. Open /admin/login to choose a new one.`);
  }
  await db.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
