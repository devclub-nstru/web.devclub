import { readFile } from "node:fs/promises";
import { connect } from "../db/connect.ts";

async function migrate() {
  const sql = connect(process.env.DATABASE_URL, 1);
  try {
    const schema = await readFile(
      new URL("../db/schema.sql", import.meta.url),
      "utf8",
    );
    await sql.unsafe(schema).simple();
    await sql`select version from club_revision order by version desc limit 1`;
  } finally {
    await sql.end({ timeout: 3 });
  }
}
try {
  await migrate();
  console.log("DevClub schema ready");
} catch (error) {
  console.error(
    "Database migration failed",
    error?.code ?? "Check DATABASE_URL and database permissions",
  );
  process.exitCode = 1;
}
