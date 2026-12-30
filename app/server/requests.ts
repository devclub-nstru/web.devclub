import "server-only";
import { admin, sameOrigin } from "./signet";
import { InvalidEdit } from "./fields";

export const failure = (status: number, error: string) =>
  Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
export async function protectedWrite(
  req: Request,
  maxBytes: number,
  task: (actor: string, bytes: Buffer) => Promise<Response>,
) {
  if (!sameOrigin(req)) return failure(403, "Use the configured admin page.");
  try {
    const who = await admin();
    if (!who) return failure(401, "Sign in with an administrator account.");
    if (!req.body) return failure(400, "Empty request.");
    const reader = req.body.getReader();
    const parts: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return failure(413, "File or draft too large.");
      }
      parts.push(value);
    }
    return await task(who.member, Buffer.concat(parts, total));
  } catch (err) {
    if (err instanceof InvalidEdit) return failure(422, err.message);
    return failure(
      503,
      "Unable to complete the request. Check Signet and PostgreSQL.",
    );
  }
}
