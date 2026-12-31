import { test, expect } from "@playwright/test";
import postgres from "postgres";
import { userInfo } from "node:os";
import { join } from "node:path";
import { writeRevision } from "../app/server/revisions";

test("PostgreSQL persists overrides and rejects stale writes", async () => {
  test.skip(process.env.DEVCLUB_TEST_DB !== "1", "Requires npm run db:start");
  const sql = postgres({
    host: join(process.cwd(), ".local"),
    port: 5432,
    username: userInfo().username,
    database: "devclub",
    max: 1,
    connection: { search_path: "pg_temp" },
  });
  try {
    await sql`create temporary table club_revision (version serial primary key,actor uuid,changes jsonb)`;
    const actor = crypto.randomUUID();
    expect(await writeRevision(sql, 0, { name: "Club" }, actor)).toBe(1);
    expect(await writeRevision(sql, 0, { name: "Stale" }, actor)).toBeNull();
    const rows = await sql`select changes from pg_temp.club_revision`;
    expect(rows.map((row) => row.changes)).toEqual([{ name: "Club" }]);
  } finally {
    await sql.end();
  }
});
