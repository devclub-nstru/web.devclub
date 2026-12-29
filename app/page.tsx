import { DesktopShell } from "@/app/components/desktop/desktop-shell";
import { getNewsletterIssues } from "@/app/lib/newsletter";

export default async function Home() {
  const issues = await getNewsletterIssues();
  return <DesktopShell issues={issues} />;
}
