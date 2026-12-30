import { z } from "zod";
import { publish, edits } from "@/app/server/content";
import { db } from "@/app/server/db";
import { failure, protectedWrite } from "@/app/server/requests";
const version = z.number().int().nonnegative();
const input = z.union([
  z.strictObject({ version, changes: edits }),
  z.strictObject({ version, restore: version }),
]);
export async function POST(req: Request) {
  return protectedWrite(req, 1024 * 1024, async (actor, bytes) => {
    if (req.headers.get("content-type") !== "application/json")
      return failure(415, "JSON required.");
    let body: unknown;
    try {
      body = JSON.parse(bytes.toString());
    } catch {
      return failure(400, "Invalid request.");
    }
    const parsed = input.safeParse(body);
    if (!parsed.success) return failure(400, "Invalid edits.");
    const data = parsed.data;
    let changes;
    if ("restore" in data) {
      const [row] =
        await db()`select changes from club_revision where version=${data.restore}`;
      if (!row && data.restore !== 0)
        return failure(404, "Revision not found.");
      changes = edits.parse(row?.changes ?? {});
    } else changes = data.changes;
    const saved = await publish(data.version, changes, actor);
    return saved
      ? Response.json({ version: saved })
      : failure(
          409,
          "Another editor published a revision. Reload before publishing.",
        );
  });
}
