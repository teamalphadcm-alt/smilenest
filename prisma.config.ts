import { mkdirSync } from "node:fs";
import path from "node:path";
import { defineConfig } from "prisma/config";

// Prisma doesn't read .env files on its own; load them the same way Next does.
for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    /* file not present */
  }
}

/* SQLite database file. Defaults to data/smilenest.db in the project, so
   nothing needs configuring; set DATABASE_URL="file:/some/path.db" to move it. */
const url = process.env.DATABASE_URL || `file:${path.join(import.meta.dirname, "data", "smilenest.db")}`;

// Make sure the folder for the database file exists.
if (url.startsWith("file:")) mkdirSync(path.dirname(url.slice(5)), { recursive: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: { url },
});
