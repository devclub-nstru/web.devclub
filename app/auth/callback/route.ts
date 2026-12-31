import { finishLogin, go } from "@/app/server/signet";
export async function GET(req: Request) {
  try {
    return await finishLogin(req);
  } catch (err) {
    console.error(
      "Signet callback error:",
      err instanceof Error ? err.message : "Unknown error",
    );
    return go("/admin?error=login");
  }
}
