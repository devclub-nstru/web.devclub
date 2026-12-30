import { backend } from "@/app/server/deployment";
import { z } from "zod";
import { db } from "@/app/server/db";
export async function GET(
  _: Request,
  { params }: RouteContext<"/api/media/[id]">,
) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success)
    return new Response(null, { status: 404 });
  if (backend) return Response.redirect(backend + "/api/media/" + id, 307);
  try {
    const [row] = await db()<
      { bytes: Buffer }[]
    >`select bytes from club_image where id=${id}`;
    if (!row) return new Response(null, { status: 404 });
    return new Response(new Uint8Array(row.bytes), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public,max-age=31536000,immutable",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'",
      },
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}
