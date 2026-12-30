import { getPublicCatalog } from "@/app/lib/cli/catalog";

const maxCatalogBytes = 2 * 1024 * 1024;

export async function GET() {
  try {
    const body = await getPublicCatalog();
    const json = JSON.stringify(body);
    if (new TextEncoder().encode(json).byteLength > maxCatalogBytes) {
      return Response.json(
        {
          schemaVersion: 1,
          error: {
            code: "CATALOG_TOO_LARGE",
            message: "Catalog unavailable.",
          },
        },
        {
          status: 503,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }
    return new Response(json, {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control":
          "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return Response.json(
      {
        schemaVersion: 1,
        error: {
          code: "UNAVAILABLE",
          message: "Try again later.",
        },
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": "30",
        },
      },
    );
  }
}
