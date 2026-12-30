"use client";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Site } from "../content/site";
import type { Question } from "../data/faq";

const Content = createContext<(Site & { byId: Map<string, Question> }) | null>(
  null,
);
export function SiteProvider({
  site,
  children,
}: {
  site: Site;
  children: ReactNode;
}) {
  const value = useMemo(
    () => ({ ...site, byId: new Map(site.questions.map((q) => [q.id, q])) }),
    [site],
  );
  return <Content.Provider value={value}>{children}</Content.Provider>;
}
export function useSite() {
  const site = useContext(Content);
  if (!site) throw new Error("Missing site content");
  return site;
}
