"use client";

import { createContext, useContext, type ReactNode } from "react";
import { fallbackIssues, type NewsletterIssue } from "@/app/data/newsletter";

const NewsletterContext =
  createContext<readonly NewsletterIssue[]>(fallbackIssues);

export function NewsletterProvider({
  issues,
  children,
}: {
  issues: readonly NewsletterIssue[];
  children: ReactNode;
}) {
  return (
    <NewsletterContext.Provider value={issues}>
      {children}
    </NewsletterContext.Provider>
  );
}

export function useNewsletterIssues() {
  return useContext(NewsletterContext);
}
