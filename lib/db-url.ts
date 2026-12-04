import path from "node:path";

/* Where the SQLite database lives. Defaults to data/smilenest.db in the
   project folder; set DATABASE_URL="file:/absolute/path.db" to move it. */
export function databaseUrl() {
  return process.env.DATABASE_URL || `file:${path.join(process.cwd(), "data", "smilenest.db")}`;
}
