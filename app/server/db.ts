import "server-only";
import postgres from "postgres";
import { connect } from "../../db/connect";
import { backend } from "./deployment";
import { join } from "node:path";
import { userInfo } from "node:os";

const databaseUrl = process.env.DATABASE_URL?.trim();
export const configured =
  !backend && (Boolean(databaseUrl) || process.env.DEVCLUB_LOCAL_DB === "1");

let pool: ReturnType<typeof postgres> | undefined;
export function db() {
  if (!configured) throw new Error("Database not configured");
  if (databaseUrl) return (pool ??= connect(databaseUrl));
  return (pool ??= postgres({
    host: join(process.cwd(), ".local"),
    port: 5432,
    database: "devclub",
    username: userInfo().username,
    max: 5,
    idle_timeout: 15,
    connect_timeout: 3,
    prepare: false,
  }));
}
