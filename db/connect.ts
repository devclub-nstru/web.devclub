import postgres from "postgres";

export function connect(url: string | undefined, max = 5) {
  if (!url) throw new Error("Missing DATABASE_URL");
  const target = new URL(url);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(target.hostname);
  if (
    !["postgres:", "postgresql:"].includes(target.protocol) ||
    !target.hostname ||
    !target.pathname.slice(1) ||
    (!target.hostname.endsWith(".neon.tech") && process.env.RENDER === "true")
  )
    throw new Error("Invalid database configuration");
  target.searchParams.delete("channel_binding");
  target.searchParams.delete("sslmode");
  return postgres(target.toString(), {
    max,
    idle_timeout: 15,
    connect_timeout: 10,
    prepare: false,
    ssl: local
      ? false
      : { rejectUnauthorized: true, servername: target.hostname },
  });
}
