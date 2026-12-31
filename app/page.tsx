import { frontend } from "./server/deployment";
import { redirect } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import { DesktopShell } from "@/app/components/desktop/desktop-shell";
import { SiteProvider } from "./context/site";
import { publicSite } from "./server/content";

export async function generateMetadata() {
  if (frontend) return {};
  const { brand } = await publicSite();
  return { title: brand.title, description: brand.description };
}
async function PublishedDesktop() {
  if (frontend) redirect(frontend);
  const site = await publicSite();
  return (
    <SiteProvider site={site}>
      <DesktopShell issues={site.issues} />
      <Analytics />
    </SiteProvider>
  );
}
export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-paper" />}>
      <PublishedDesktop />
    </Suspense>
  );
}
