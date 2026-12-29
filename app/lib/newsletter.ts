import { cacheLife } from "next/cache";
import {
  classifyNewsletterCategory,
  fallbackIssues,
  newsletterFeedUrl,
  type NewsletterIssue,
} from "@/app/data/newsletter";

const entityMap: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  mdash: "—",
  ndash: "–",
  rsquo: "’",
  lsquo: "‘",
  ldquo: "“",
  rdquo: "”",
  hellip: "…",
};

function decodeHtml(input: string) {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, code) =>
      String.fromCodePoint(parseInt(code, 16)),
    )
    .replace(/&([a-zA-Z]+);/g, (match, name) => entityMap[name] ?? match);
}

function cleanText(raw: string) {
  return decodeHtml(raw)
    .replace(/<[^>]+>/g, " ")
    .normalize("NFKC")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,:;!?])/g, "$1")
    .trim();
}

function readTag(block: string, tag: string) {
  const match = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, "i").exec(
    block,
  );
  return match ? match[1] : "";
}

function readEnclosure(block: string) {
  const match = /<enclosure\b[^>]*\burl=["']([^"']+)["'][^>]*>/i.exec(block);
  return match ? decodeHtml(match[1]) : "";
}

function extractParagraphs(htmlBody: string) {
  const raw = decodeHtml(htmlBody);
  const paragraphs: string[] = [];
  const regex = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(raw)) !== null) {
    const text = cleanText(match[1]);
    if (
      text.length > 45 &&
      !text.startsWith("http") &&
      !text.includes("Thanks for reading!") &&
      !text.includes("Subscribe for free") &&
      !text.startsWith("Fig.")
    ) {
      paragraphs.push(text);
    }
    if (paragraphs.length >= 4) break;
  }
  return paragraphs;
}

function parseFeed(xml: string): NewsletterIssue[] {
  const blocks = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(
    (m) => m[1],
  );
  if (!blocks.length) return [];

  const total = blocks.length;
  return blocks
    .map((block, index): NewsletterIssue | null => {
      const title = cleanText(readTag(block, "title"));
      const url = decodeHtml(readTag(block, "link")).trim();
      if (!title || !url) return null;

      const rawSubtitle = cleanText(readTag(block, "description"));
      const rawAuthor = cleanText(readTag(block, "dc:creator"));
      const rawDate = decodeHtml(readTag(block, "pubDate")).trim();
      const parsedDate = rawDate ? new Date(rawDate) : null;
      const publishedAt =
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate.toISOString().slice(0, 10)
          : "2026-10-20";
      const body = readTag(block, "content:encoded");
      const paragraphs = extractParagraphs(body);
      const subtitle =
        rawSubtitle && !rawSubtitle.includes("http")
          ? rawSubtitle
          : (paragraphs[0] ?? rawSubtitle);
      const words = cleanText(body).split(/\s+/).filter(Boolean).length;
      const minutes = Math.max(3, Math.round(words / 220));
      const id =
        url.replace(/\/+$/, "").split("/").pop() ?? `issue-${total - index}`;

      return {
        id,
        issue: total - index,
        title,
        subtitle,
        category: classifyNewsletterCategory(title, subtitle),
        author: rawAuthor || "DevClub NSTXRU",
        publishedAt,
        readingTime: `${minutes} min read`,
        coverImage: readEnclosure(block),
        url,
        paragraphs: paragraphs.length ? paragraphs : [subtitle],
      };
    })
    .filter((entry): entry is NewsletterIssue => entry !== null);
}

export async function getNewsletterIssues(): Promise<
  readonly NewsletterIssue[]
> {
  "use cache";
  cacheLife({ revalidate: 900 });

  try {
    const response = await fetch(newsletterFeedUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; DevClubDispatch/1.0; +https://devclubnstru.substack.com)",
        Accept: "application/rss+xml, application/xml, text/xml",
      },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return fallbackIssues;
    const xml = await response.text();
    const parsed = parseFeed(xml);
    return parsed.length ? parsed : fallbackIssues;
  } catch {
    return fallbackIssues;
  }
}
