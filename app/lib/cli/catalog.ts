import { members } from "@/app/data/community";
import { events } from "@/app/data/events";
import { questions } from "@/app/data/faq";
import type { NewsletterIssue } from "@/app/data/newsletter";
import { catalog } from "@/app/data/projects";
import { resources } from "@/app/data/resources";
import { getNewsletterIssues } from "@/app/lib/newsletter";

export type RecordV1 = {
  id: string;
  title: string;
  summary: string;
  category?: string;
  tags?: readonly string[];
  url?: string;
  start?: string;
  end?: string;
};

export type CatalogCollection =
  "projects" | "members" | "events" | "resources" | "newsletter" | "faq";

export type CatalogV1 = {
  schemaVersion: 1;
  data: Record<CatalogCollection, readonly RecordV1[]>;
};

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function unique(rows: RecordV1[]): readonly RecordV1[] {
  const seen = new Set<string>();
  for (const item of rows) {
    if (!item.id || seen.has(item.id)) {
      throw new Error(`Invalid or duplicate catalog ID: ${item.id}`);
    }
    seen.add(item.id);
  }
  return rows;
}

export function buildPublicCatalog(
  issues: readonly NewsletterIssue[],
): CatalogV1 {
  return {
    schemaVersion: 1,
    data: {
      projects: unique(
        catalog.map((project) => ({
          id:
            new URL(project.owner).pathname.replace(/^\//, "") +
            "/" +
            project.repo,
          title: project.name,
          summary: project.summary,
          category: project.category,
          tags: project.tags,
          url: project.owner + "/" + project.repo,
        })),
      ),
      members: unique(
        members.map((member) => ({
          id: slug(member.name),
          title: member.name,
          summary: member.focus,
          category: member.batch,
          tags: member.role ? [member.role] : undefined,
          url: member.github,
        })),
      ),
      events: unique(
        [...events]
          .sort((a, b) => a.start.localeCompare(b.start))
          .map((event) => ({
            id: event.start + "-" + slug(event.title),
            title: event.title,
            summary: event.details,
            category: event.kind,
            start: event.start,
            end: event.end,
          })),
      ),
      resources: unique(
        resources.map((resource) => ({
          id: resource.id,
          title: resource.title,
          summary: resource.summary,
          category: resource.category,
          url: resource.url,
        })),
      ),
      newsletter: unique(
        [...issues]
          .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
          .map((issue) => ({
            id: issue.id,
            title: issue.title,
            summary: issue.subtitle,
            category: issue.category,
            url: issue.url,
          })),
      ),
      faq: unique(
        questions.map((question) => ({
          id: question.id,
          title: question.title,
          summary: question.body,
          category: question.topic,
        })),
      ),
    },
  };
}

export async function getPublicCatalog(): Promise<CatalogV1> {
  const issues = await getNewsletterIssues();
  return buildPublicCatalog(issues);
}
