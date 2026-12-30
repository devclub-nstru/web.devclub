import "server-only";

function endpoint(raw?: string) {
  if (!raw?.trim()) return null;
  const url = new URL(raw.trim());
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  )
    throw new Error("Expected an HTTPS origin");
  return url.origin;
}

export const backend = endpoint(process.env.DEVCLUB_API_URL);
export const frontend = endpoint(process.env.DEVCLUB_FRONTEND_URL);
if (backend && frontend) throw new Error("Choose one DevClub service role");
