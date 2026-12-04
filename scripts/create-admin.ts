/* Creates an admin login, or resets the password if the email exists.
   Run in your own terminal:   npm run admin:create
   The password is typed (hidden) here and only its hash is stored. */

import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";
import { hashPassword } from "../lib/auth/password";

for (const f of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(f);
  } catch {}
}

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

let muted = false;
const out = new Writable({
  write(chunk, enc, cb) {
    if (!muted) process.stdout.write(chunk, enc);
    cb();
  },
});
const rl = createInterface({ input: process.stdin, output: out, terminal: true });
const ask = (q: string, hidden = false) =>
  new Promise<string>((resolve) => {
    process.stdout.write(q);
    muted = hidden;
    rl.question("", (a) => {
      muted = false;
      if (hidden) process.stdout.write("\n");
      resolve(a.trim());
    });
  });

async function main() {
  const email = (process.env.ADMIN_EMAIL || (await ask("Admin email: "))).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That doesn't look like an email address.");
  const existing = await db.user.findUnique({ where: { email } });
  const name = existing?.name || process.env.ADMIN_NAME || (await ask("Your name: ")) || "Admin";

  const password = process.env.ADMIN_PASSWORD || (await ask("Password (min 10 characters, hidden): ", true));
  if (password.length < 10) throw new Error("Password must be at least 10 characters.");
  if (!process.env.ADMIN_PASSWORD) {
    const again = await ask("Repeat password: ", true);
    if (again !== password) throw new Error("Passwords didn't match.");
  }

  const passwordHash = await hashPassword(password);
  if (existing) {
    await db.user.update({ where: { email }, data: { passwordHash } });
    await db.session.deleteMany({ where: { userId: existing.id } }); // sign out everywhere
    console.log(`Password updated for ${email}. Existing sessions were signed out.`);
  } else {
    await db.user.create({ data: { email, name, passwordHash, role: "ADMIN" } });
    console.log(`Admin created: ${email}. Sign in at /admin/login`);
  }
}

main()
  .catch((e) => {
    console.error("\n" + (e instanceof Error ? e.message : e));
    process.exitCode = 1;
  })
  .finally(async () => {
    rl.close();
    await db.$disconnect();
  });
