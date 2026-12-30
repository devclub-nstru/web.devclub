import { writeRevision } from "./revisions";
import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { z } from "zod";
import { backend } from "./deployment";
import { defaults } from "../content/site";
import { getNewsletterIssues } from "../lib/newsletter";
import { configured, db } from "./db";
import { materialize } from "./fields";
import type { Snapshot, Changes } from "../content/editor";

export const edits = z.record(z.string().max(700), z.string().max(12000));
async function current() {
  const base = defaults(await getNewsletterIssues());
  if (!configured) return { version: 0, base, changes: {} };
  const [row] =
    await db()`select version,changes from club_revision order by version desc limit 1`;
  return {
    base,
    version: Number(row?.version ?? 0),
    changes: edits.parse(row?.changes ?? {}),
  };
}
export async function published() {
  const { base, changes, version } = await current();
  return version ? materialize(base, changes).site : base;
}
export const publicSite = cache(async () => {
  if (configured || backend) await connection();
  try {
    if (!backend) return await published();
    const res = await fetch(backend + "/api/v1/site", {
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error("Unavailable");
    const payload = z
      .object({
        schemaVersion: z.literal(1),
        site: z.record(z.string(), z.unknown()),
      })
      .parse(await res.json());
    const shape = defaults([]);
    for (const key of Object.keys(shape) as (keyof typeof shape)[]) {
      const value = payload.site[key];
      if (
        value == null ||
        typeof value !== typeof shape[key] ||
        Array.isArray(value) !== Array.isArray(shape[key])
      )
        throw new Error("Content schema mismatch");
    }
    return payload.site as typeof shape;
  } catch {
    console.error("Published content unavailable. Using bundled content.");
    return defaults(await getNewsletterIssues());
  }
});
export async function snapshot(): Promise<Snapshot> {
  const { base, version, changes } = await current();
  const model = materialize(base, changes);
  const rows =
    await db()`select version,published from club_revision order by version desc limit 15`;
  return {
    version,
    changes: model.changes,
    entries: model.entries,
    history: rows.map((row) => ({
      version: Number(row.version),
      published: new Date(row.published).toISOString(),
    })),
  };
}
export async function publish(
  version: number,
  changes: Changes,
  actor: string,
) {
  const model = materialize(
    defaults(await getNewsletterIssues()),
    changes,
    true,
  );
  return writeRevision(db(), version, model.changes, actor);
}
