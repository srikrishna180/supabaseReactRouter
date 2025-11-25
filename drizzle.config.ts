import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./app/server/db/schema.ts",
  out: "./app/server/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
    //   host: process.env.POSTGRES_HOST!,
    //   port: Number(process.env.POSTGRES_PORT!),
    //   user: process.env.POSTGRES_USER!,
    //   password: process.env.POSTGRES_PASSWORD!,
    //   database: process.env.POSTGRES_DB!,
      ssl: {
          rejectUnauthorized: false
      },
  },

  verbose: true,
  strict: true,
});
