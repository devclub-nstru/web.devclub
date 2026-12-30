import { go, logout, sameOrigin } from "@/app/server/signet";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  try {
    await logout();
    return go("/");
  } catch {
    return new Response("Sign out failed. Please retry.", { status: 503 });
  }
}
