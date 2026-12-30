import { finishLogin, go } from "@/app/server/signet";
export async function GET(req: Request) {
  try {
    return await finishLogin(req);
  } catch {
    return go("/admin?error=login");
  }
}
