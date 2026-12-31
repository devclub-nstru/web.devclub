import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { z } from "zod";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db, configured } from "./db";

function resolveOrigin() {
  const raw =
    process.env.APP_URL?.trim() ||
    process.env.RENDER_EXTERNAL_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()
      : process.env.VERCEL_URL?.trim()
        ? "https://" + process.env.VERCEL_URL.trim()
        : "http://localhost:3000");
  const url = new URL(raw);
  if (
    (url.protocol !== "https:" && url.origin !== "http://localhost:3000") ||
    url.username ||
    url.password ||
    (url.origin === "http://localhost:3000" && process.env.RENDER === "true")
  )
    throw new Error("Invalid authentication origin");
  return url.origin;
}

const issuer = (
  process.env.KAEL_ISSUER?.trim() || "https://api.kael.devclubxnst.com"
).replace(/\/+$/, "");
export const origin = resolveOrigin();
const originUrl = new URL(origin);
export const expectedHost = originUrl.host;
export const callbackUrl =
  process.env.KAEL_REDIRECT_URI?.trim() || origin + "/auth/callback";
const clientId = process.env.KAEL_CLIENT_ID?.trim();
const clientSecret = process.env.KAEL_CLIENT_SECRET?.trim();
const adminPermission = process.env.KAEL_ADMIN_PERMISSION?.trim();
const jwks = createRemoteJWKSet(new URL(issuer + "/.well-known/jwks.json"));
const options = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  secure: originUrl.protocol === "https:",
} as const;
const random = () => randomBytes(32).toString("base64url");
const hash = (input: string) =>
  createHash("sha256").update(input).digest("base64url");
const loginCookie = "club_login";
const sessionCookie = "club_admin";

export function requestHost(headerList: Pick<Headers, "get">) {
  const host =
    headerList.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    headerList.get("host");
  return originUrl.protocol === "https:" && host?.endsWith(":443")
    ? host.slice(0, -4)
    : host;
}

export function ready() {
  return configured && Boolean(clientId) && Boolean(clientSecret);
}

export function sameOrigin(req: Request) {
  return (
    req.headers.get("origin") === origin &&
    requestHost(req.headers) === expectedHost
  );
}

export function go(path: string) {
  const res = NextResponse.redirect(new URL(path, origin), 303);
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  return res;
}

async function introspectToken(token: string) {
  if (!clientId || !clientSecret) return false;
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch(issuer + "/oidc/introspect", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${basic}`,
    },
    body: new URLSearchParams({ token }),
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(6500),
  });
  if (!res.ok) throw new Error("Identity introspection failed");
  const data = z
    .object({ active: z.boolean() })
    .safeParse(await res.json());
  return data.success && data.data.active;
}

async function hasAdminPermission(email: string) {
  if (!adminPermission) return true;
  if (!clientId || !clientSecret) return false;
  const res = await fetch(
    `${issuer}/api/v1/m2m/rbac/users/permissions?email=${encodeURIComponent(email)}`,
    {
      headers: {
        "Content-Type": "application/json",
        "X-Client-ID": clientId,
        "X-Client-Secret": clientSecret,
      },
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(6500),
    },
  );
  if (!res.ok) throw new Error("RBAC permission check failed");
  const parsed = z
    .object({
      success: z.literal(true),
      data: z.object({
        permissions: z
          .array(z.object({ value: z.string() }))
          .optional()
          .default([]),
      }),
    })
    .safeParse(await res.json());
  if (!parsed.success) return false;
  return parsed.data.data.permissions.some((p) => p.value === adminPermission);
}

const sessionRow = z.object({
  subject: z.string().min(1),
  email: z.string().email(),
  sid: z.string().nullable(),
  access_token: z.string().min(1),
});

export async function startLogin() {
  if (!ready() || !clientId) return go("/admin?error=config");
  const state = random(),
    nonce = random(),
    verifier = random(),
    binding = random();
  const sql = db();
  await sql`delete from club_login where expires<=now()`;
  await sql`delete from club_kael_session where expires<=now() or last_seen<now()-interval '30 minutes'`;
  await sql`insert into club_login(digest,nonce,verifier) values(${hash(state + binding)},${nonce},${verifier})`;
  const query = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    scope: "openid email profile",
    redirect_uri: callbackUrl,
    state,
    nonce,
    code_challenge: hash(verifier),
    code_challenge_method: "S256",
  });
  const res = go(issuer + "/oidc/authorize?" + query);
  res.cookies.set(loginCookie, binding, { ...options, maxAge: 300 });
  return res;
}

export async function finishLogin(req: Request) {
  const params = new URL(req.url).searchParams;
  const oauthError = params.get("error");
  if (oauthError) {
    console.warn("Kael authorize returned error", {
      error: oauthError,
      description: params.get("error_description"),
    });
    return go(
      oauthError === "access_denied"
        ? "/admin?error=denied"
        : "/admin?error=login",
    );
  }
  const state = params.get("state"),
    code = params.get("code"),
    jar = await cookies();
  const binding = jar.get(loginCookie)?.value;
  const reqHost = requestHost(req.headers);
  if (
    !ready() ||
    !clientId ||
    !clientSecret ||
    !binding ||
    !state ||
    !code ||
    state.length !== 43 ||
    code.length > 2048 ||
    reqHost !== expectedHost
  ) {
    console.warn("Kael callback rejected before token exchange", {
      ready: ready(),
      hasClientId: Boolean(clientId),
      hasBinding: Boolean(binding),
      hasState: Boolean(state),
      stateLength: state?.length ?? 0,
      hasCode: Boolean(code),
      hostMatches: reqHost === expectedHost,
      reqHost,
      expectedHost,
    });
    return go("/admin?error=login");
  }
  const sql = db();
  const [flow] = await sql<
    { nonce: string; verifier: string }[]
  >`delete from club_login where digest=${hash(state + binding)} and expires>now() returning nonce,verifier`;
  if (!flow) {
    console.warn("Kael login state missing or expired in club_login");
    return go("/admin?error=login");
  }
  const tokenRes = await fetch(issuer + "/oidc/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: callbackUrl,
      client_id: clientId,
      client_secret: clientSecret,
      code_verifier: flow.verifier,
    }),
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(6500),
  });
  if (!tokenRes.ok) {
    const errText = await tokenRes.text().catch(() => "");
    console.warn("Kael token exchange failed", {
      status: tokenRes.status,
      body: errText.slice(0, 300),
    });
    return go("/admin?error=login");
  }
  const tokens = z
    .object({ id_token: z.string(), access_token: z.string() })
    .parse(await tokenRes.json());
  const checks = {
    issuer,
    audience: clientId,
    algorithms: ["RS256"],
    requiredClaims: ["sub", "iat", "exp"],
  };
  const [{ payload: id }, { payload: access }] = await Promise.all([
    jwtVerify(tokens.id_token, jwks, {
      ...checks,
      typ: "JWT",
      maxTokenAge: "5m",
    }),
    jwtVerify(tokens.access_token, jwks, {
      ...checks,
      typ: "at+jwt",
    }),
  ]);
  const email =
    typeof id.email === "string" ? id.email.trim().toLowerCase() : "";
  if (
    id.nonce !== flow.nonce ||
    id.email_verified !== true ||
    !email ||
    id.sub !== access.sub
  ) {
    console.warn("Kael token claim check failed", {
      nonceMatch: id.nonce === flow.nonce,
      emailVerified: id.email_verified === true,
      hasEmail: Boolean(email),
      subMatch: id.sub === access.sub,
    });
    return go("/admin?error=login");
  }
  const permitted = await hasAdminPermission(email);
  if (!permitted) return go("/admin?error=denied");
  const subject = String(id.sub);
  const sid = typeof id.sid === "string" ? id.sid : null;
  const token = random();
  await logout();
  await sql`insert into club_kael_session(digest,subject,email,sid,access_token) values(${hash(token)},${subject},${email},${sid},${tokens.access_token})`;
  const res = go("/admin");
  res.cookies.delete(loginCookie);
  res.cookies.set(sessionCookie, token, { ...options, maxAge: 14400 });
  return res;
}

export async function admin() {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token || !ready()) return null;
  const sql = db(),
    digest = hash(token);
  const [record] =
    await sql`select subject,email,sid,access_token from club_kael_session where digest=${digest} and expires>now() and last_seen>now()-interval '30 minutes'`;
  if (!record) return null;
  const parsed = sessionRow.safeParse(record);
  if (!parsed.success) {
    await sql`delete from club_kael_session where digest=${digest}`;
    return null;
  }
  const who = parsed.data;
  const [active, permitted] = await Promise.all([
    introspectToken(who.access_token),
    hasAdminPermission(who.email),
  ]);
  if (!active || !permitted) {
    await sql`delete from club_kael_session where digest=${digest}`;
    return null;
  }
  const touched =
    await sql`update club_kael_session set last_seen=now() where digest=${digest} and expires>now() returning digest`;
  return touched.length
    ? { subject: who.subject, member: who.subject, email: who.email, sid: who.sid }
    : null;
}

export async function logout() {
  const jar = await cookies(),
    token = jar.get(sessionCookie)?.value;
  if (token)
    await db()`delete from club_kael_session where digest=${hash(token)}`;
  jar.delete(sessionCookie);
}
