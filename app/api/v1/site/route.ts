import { published } from "@/app/server/content";
import { backend } from "@/app/server/deployment";
import { configured } from "@/app/server/db";
import { connection } from "next/server";

export async function GET() {
  await connection();
  if (backend || !configured) return new Response(null, { status: 404 });
  try {
    const site = await published();
    return Response.json(
      { schemaVersion: 1, site },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      { error: "Content unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
