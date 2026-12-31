import { backend } from "../server/deployment";
import Link from "next/link";
import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  admin,
  expectedHost,
  origin,
  ready,
  requestHost,
} from "../server/kael";
import { snapshot } from "../server/content";
import Dashboard from "./dashboard";

export const metadata = {
  title: "DevClub Studio",
  robots: { index: false, follow: false },
};
const messages = {
  config:
    "Connect PostgreSQL and set your Kael credentials in the environment variables. Restart or redeploy to continue.",
  denied: "This account needs a verified email and access to DevClub Studio.",
  login: "This login could not be verified. Start a new sign-in.",
  unavailable:
    "Check your PostgreSQL connection and Kael access, then try again.",
  local: "Open Studio at " + origin + "/admin.",
};
function Notice({
  message,
  retry = false,
}: {
  message: string;
  retry?: boolean;
}) {
  return (
    <main className="grid min-h-dvh place-items-center bg-paper p-6 text-ink">
      <section className="max-w-sm space-y-5">
        <h1 className="text-3xl font-semibold tracking-tight">
          DevClub Studio
        </h1>
        <p role="status">{message}</p>
        {retry && (
          <div className="flex items-center gap-6">
            <a
              className="rounded-tool bg-tangerine px-4 py-2 font-medium"
              href="/auth/login"
            >
              Continue with Kael
            </a>
            <Link href="/" className="underline">
              Desktop
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
async function Gate({ searchParams }: PageProps<"/admin">) {
  if (backend) redirect(backend + "/admin");
  if (requestHost(await headers()) !== expectedHost)
    return <Notice message={messages.local} />;
  const { error } = await searchParams;
  if (!ready()) return <Notice message={messages.config} retry />;
  if (typeof error === "string" && Object.hasOwn(messages, error))
    return <Notice message={messages[error as keyof typeof messages]} retry />;
  const actor = await admin().catch(() => false as const);
  if (actor === false) return <Notice message={messages.unavailable} retry />;
  if (!actor) redirect("/auth/login");
  const data = await snapshot().catch(() => null);
  return data ? (
    <Dashboard initial={data} />
  ) : (
    <Notice message={messages.unavailable} retry />
  );
}
export default function Studio(props: PageProps<"/admin">) {
  return (
    <Suspense fallback={<Notice message="Checking access…" />}>
      <Gate {...props} />
    </Suspense>
  );
}
