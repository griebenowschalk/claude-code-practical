import { betterAuth } from "better-auth";
import { SqliteDialect } from "kysely";
import { headers } from "next/headers";
import { db } from "./db";
import { nextCookies } from "better-auth/next-js";

// better-auth@1.6.14's bundled bun-sqlite dialect imports
// `DEFAULT_MIGRATION_LOCK_TABLE`/`DEFAULT_MIGRATION_TABLE` from "kysely",
// which kysely@0.29.x no longer exports from its main entry point — that
// combination crashes at runtime. Building the dialect ourselves on top of
// kysely's stock `SqliteDialect` (wrapping our `bun:sqlite` handle) avoids
// that broken code path entirely.
const dialect = new SqliteDialect({
  database: {
    close: () => db.close(),
    prepare: (sql: string) => {
      const statement = db.prepare(sql);
      return {
        reader: statement.columnNames.length > 0,
        all: (parameters: readonly unknown[]) =>
          statement.all(...(parameters as never[])),
        run: (parameters: readonly unknown[]) =>
          statement.run(...(parameters as never[])) as {
            changes: number;
            lastInsertRowid: number;
          },
        iterate: (parameters: readonly unknown[]) =>
          statement.iterate(...(parameters as never[])),
      };
    },
  },
});

export const auth = betterAuth({
  database: { dialect, type: "sqlite" },
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  plugins: [nextCookies()],
  emailAndPassword: {
    enabled: true,
  },
});

export async function getCurrentUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session?.user ?? null;
}
