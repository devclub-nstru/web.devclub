import { go, startLogin } from "@/app/server/kael";
export async function GET() {
  try {
    return await startLogin();
  } catch {
    return go("/admin?error=unavailable");
  }
}
