import type postgres from "postgres";
import type { Changes } from "../content/editor";
export async function writeRevision(
  sql: postgres.Sql,
  version: number,
  changes: Changes,
  actor: string,
) {
  return sql.begin(async (tx) => {
    await tx`set local lock_timeout = '3s'`;
    await tx`lock table club_revision in share row exclusive mode`;
    const [head] =
      await tx`select coalesce(max(version),0) as version from club_revision`;
    if (head.version !== version) return null;
    const [saved] =
      await tx`insert into club_revision(actor,changes) values(${actor},${tx.json(changes)}) returning version`;
    return Number(saved.version);
  });
}
