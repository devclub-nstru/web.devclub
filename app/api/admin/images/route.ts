import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { db } from "@/app/server/db";
import { failure, protectedWrite } from "@/app/server/requests";
export async function POST(req: Request) {
  return protectedWrite(req, 8 * 1024 * 1024, async (actor, bytes) => {
    let output: Buffer;
    try {
      const source = sharp(bytes, {
        limitInputPixels: 25000000,
        failOn: "warning",
      });
      const info = await source.metadata();
      if (
        !["jpeg", "png", "webp"].includes(info.format) ||
        req.headers.get("content-type") !== "image/" + info.format ||
        (info.pages ?? 1) > 1
      )
        return failure(415, "Choose a still JPEG, PNG or WebP.");
      output = await source
        .rotate()
        .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 88 })
        .toBuffer();
    } catch {
      return failure(
        422,
        "Unreadable or oversized image. Use up to 25 megapixels.",
      );
    }
    if (output.length > 4194304)
      return failure(413, "Please use a smaller image.");
    const id = randomUUID();
    await db()`insert into club_image(id,actor,bytes) values(${id},${actor},${output})`;
    return Response.json({ url: "/api/media/" + id });
  });
}
