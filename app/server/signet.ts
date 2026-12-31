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

const issuer = "https://signet.dradix.dev";
export const origin = resolveOrigin();
const originUrl = new URL(origin);
export const expectedHost = originUrl.host;
const callback = origin + "/auth/callback";
const key = process.env.SIGNET_PUBLISHABLE_KEY?.trim();
const secret = process.env.SIGNET_SECRET_KEY?.trim();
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
    const mode = options.secure ? "live" : "test";
    return (
        configured &&
        !!key?.startsWith("pk_" + mode + "_") &&
        !!secret?.startsWith("sk_" + mode + "_")
    );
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
async function signet(path: string, body?: URLSearchParams) {
    const res = await fetch(issuer + path, {
        method: body ? "POST" : "GET",
        headers: body ? {} : { Authorization: "Bearer " + secret },
        body,
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(6500),
    });
    if (!res.ok) throw new Error("Identity request failed");
    const result: unknown = await res.json();
    return result;
}
const identity = z.object({
    subject: z.uuid(),
    member: z.uuid(),
    sid: z.uuid(),
    environment: z.uuid(),
});
async function allowed(record: unknown) {
    const who = identity.parse(record);
    const [user, status] = await Promise.all([
        signet("/v1/backend/users/" + who.member),
        signet("/v1/backend/sessions/" + who.sid),
    ]);
    const common = {
        sub: z.literal(who.subject),
        app_user_id: z.literal(who.member),
        status: z.literal("active"),
    };
    const account = z
        .object({
            ...common,
            email_verified: z.literal(true),
            roles: z.array(z.string()),
        })
        .safeParse(user);
    const session = z
        .object({
            ...common,
            session_id: z.literal(who.sid),
            environment_id: z.literal(who.environment),
            expires_at: z.string().refine((value) => Date.parse(value) > Date.now()),
            revoked_at: z.null(),
        })
        .safeParse(status);
    return account.success &&
        session.success &&
        account.data.roles.includes("admin")
        ? who
        : null;
}
export async function startLogin() {
    if (!ready() || !key) return go("/admin?error=config");
    const state = random(),
        nonce = random(),
        verifier = random(),
        binding = random();
    const sql = db();
    await sql`delete from club_login where expires<=now()`;
    await sql`delete from club_session where expires<=now() or last_seen<now()-interval '30 minutes'`;
    await sql`insert into club_login(digest,nonce,verifier) values(${hash(state + binding)},${nonce},${verifier})`;
    const query = new URLSearchParams({
        client_id: key,
        response_type: "code",
        scope: "openid email profile",
        redirect_uri: callback,
        state,
        nonce,
        code_challenge: hash(verifier),
        code_challenge_method: "S256",
    });
    const res = go(issuer + "/oauth2/authorize?" + query);
    res.cookies.set(loginCookie, binding, { ...options, maxAge: 300 });
    return res;
}
export async function finishLogin(req: Request) {
    const params = new URL(req.url).searchParams;
    const state = params.get("state"),
        code = params.get("code"),
        jar = await cookies();
    const binding = jar.get(loginCookie)?.value;
    const reqHost = requestHost(req.headers);
    if (
        !ready() ||
        !key ||
        !binding ||
        !state ||
        !code ||
        params.has("error") ||
        state.length !== 43 ||
        code.length > 2048 ||
        reqHost !== expectedHost
    ) {
        console.warn("Signet callback rejected before token exchange", {
            ready: ready(),
            hasKey: Boolean(key),
            hasBinding: Boolean(binding),
            hasState: Boolean(state),
            stateLength: state?.length ?? 0,
            hasCode: Boolean(code),
            codeLength: code?.length ?? 0,
            oauthError: params.get("error"),
            oauthErrorDesc: params.get("error_description"),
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
        console.warn("Signet login state missing or expired in club_login");
        return go("/admin?error=login");
    }
    const ping = z
        .object({ environment_id: z.uuid() })
        .parse(await signet("/v1/backend/ping"));
    const response = await signet(
        "/oauth2/token",
        new URLSearchParams({
            grant_type: "authorization_code",
            code,
            client_id: key,
            redirect_uri: callback,
            code_verifier: flow.verifier,
        }),
    );
    const tokens = z
        .object({ id_token: z.string(), access_token: z.string() })
        .parse(response);
    const checks = {
        issuer,
        audience: ping.environment_id,
        algorithms: ["ES256"],
        requiredClaims: ["sub", "iat", "exp", "app_user_id"],
    };
    const [{ payload: id }, { payload: access }] = await Promise.all([
        jwtVerify(tokens.id_token, jwks, {
            ...checks,
            typ: "JWT",
            maxTokenAge: "5m",
        }),
        jwtVerify(tokens.access_token, jwks, { ...checks, typ: "at+jwt" }),
    ]);
    if (
        id.nonce !== flow.nonce ||
        id.email_verified !== true ||
        access.azp !== key ||
        id.sub !== access.sub ||
        id.app_user_id !== access.app_user_id
    ) {
        console.warn("Signet token claim check failed", {
            nonceMatch: id.nonce === flow.nonce,
            emailVerified: id.email_verified === true,
            azpMatch: access.azp === key,
            subMatch: id.sub === access.sub,
            appUserMatch: id.app_user_id === access.app_user_id,
        });
        return go("/admin?error=login");
    }
    const who = await allowed({
        subject: id.sub,
        member: id.app_user_id,
        sid: access.sid,
        environment: ping.environment_id,
    });
    if (!who) return go("/admin?error=denied");
    const token = random();
    await logout();
    await sql`insert into club_session(digest,subject,member,sid,environment) values(${hash(token)},${who.subject},${who.member},${who.sid},${who.environment})`;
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
        await sql`select subject,member,sid,environment from club_session where digest=${digest} and expires>now() and last_seen>now()-interval '30 minutes'`;
    if (!record) return null;
    const actor = await allowed(record);
    if (!actor) {
        await sql`delete from club_session where digest=${digest}`;
        return null;
    }
    const touched =
        await sql`update club_session set last_seen=now() where digest=${digest} and expires>now() returning digest`;
    return touched.length ? actor : null;
}
export async function logout() {
    const jar = await cookies(),
        token = jar.get(sessionCookie)?.value;
    if (token) await db()`delete from club_session where digest=${hash(token)}`;
    jar.delete(sessionCookie);
}
