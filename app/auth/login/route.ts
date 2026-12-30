import { go, startLogin } from "@/app/server/signet";
export async function GET() {
  try {
    return await startLogin();
  } catch {
    return go("/admin?error=unavailable");
  }
}
