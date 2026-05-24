import { defineConfig } from "drizzle-kit";

let dbPath = process.env.DATABASE_URL || "./school.db";
if (dbPath.startsWith("postgres://") || dbPath.startsWith("postgresql://")) {
  dbPath = "./school.db";
}

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",
  dbCredentials: {
    url: dbPath,
  },
});
