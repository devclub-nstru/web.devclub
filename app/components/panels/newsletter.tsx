import { useSite } from "@/app/context/site";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Layers,
  Mail,
  RotateCcw,
  Search,
  Server,
  Sparkles,
  Tag,
} from "@/app/components/ui/doodles";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNewsletterIssues } from "@/app/context/newsletter-state";
import { useWindowHistory } from "@/app/context/window-history";
import {
  formatIssueDate,
  formatIssueNumber,
  newsletterCategories,
  type NewsletterCategory,
  type NewsletterIssue,
} from "@/app/data/newsletter";
import { useNewsletterStorage } from "@/app/hooks/newsletter-storage";
import { ToolFilter } from "../window/tool-filter";
import { WindowTools, toolLink } from "../window/window-tools";
import { IllustrationPlayback } from "./illustration-motion";
import { NewsletterCover } from "./newsletter-cover";
import { NewsletterArchive } from "./newsletter-archive";
import { NewsletterMailbox } from "./newsletter-mailbox";
import { NewsletterSidebar } from "./newsletter-sidebar";

type TopicFilter = "All topics" | NewsletterCategory;

const topicIcons = {
  "All topics": Tag,
  Systems: Cpu,
  Architecture: Database,
  Infrastructure: Server,
  "AI & Data": Sparkles,
  Product: Layers,
} as const;

function monthLabel(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  if (!y || !m) return ym;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, 1)));
}

function matchesQuery(issue: NewsletterIssue, q: string) {
  if (!q) return true;
  const text = [
    "issue " + formatIssueNumber(issue.issue),
    issue.title,
    issue.subtitle,
    issue.author,
    issue.category,
    ...issue.paragraphs,
  ]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export function Newsletter() {
  const { copy, newsletterSubscribeUrl } = useSite();

  const issues = useNewsletterIssues();
  const validIds = useMemo(() => issues.map((item) => item.id), [issues]);
  const { bookmarks, read, toggleBookmark, markRead, warning } =
    useNewsletterStorage(validIds);

  const [topic, setTopic] = useState<TopicFilter>("All topics");
  const [month, setMonth] = useState("All dates");
  const [savedOnly, setSavedOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [direction, setDirection] = useState(0);
  const focusHeading = useRef(false);
  const reduceMotion = !!useReducedMotion();

  const initialId = issues[0]?.id ?? "";
  const {
    value: selectedId,
    visit,
    pointer,
  } = useWindowHistory<string>(initialId);

  const articleRef = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const latestId = useRef(initialId);

  const monthOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of issues) {
      const ym = item.publishedAt.slice(0, 7);
      counts.set(ym, (counts.get(ym) ?? 0) + 1);
    }
    return [
      { name: "All dates", icon: CalendarDays, count: issues.length },
      ...[...counts.entries()].map(([ym, count]) => ({
        name: monthLabel(ym),
        icon: CalendarDays,
        count,
      })),
    ];
  }, [issues]);

  const topicOptions = useMemo(
    () => [
      {
        name: "All topics" as const,
        icon: topicIcons["All topics"],
        count: issues.length,
      },
      ...newsletterCategories.map((category) => ({
        name: category,
        icon: topicIcons[category],
        count: issues.filter((item) => item.category === category).length,
      })),
    ],
    [issues],
  );

  const filtered = useMemo(
    () =>
      issues.filter((item) => {
        if (topic !== "All topics" && item.category !== topic) return false;
        if (
          month !== "All dates" &&
          monthLabel(item.publishedAt.slice(0, 7)) !== month
        )
          return false;
        if (savedOnly && !bookmarks.has(item.id)) return false;
        return matchesQuery(item, query);
      }),
    [bookmarks, issues, month, query, savedOnly, topic],
  );

  const activeIssue =
    filtered.find((item) => item.id === selectedId) ?? filtered[0];

  const activeIndex = activeIssue
    ? filtered.findIndex((item) => item.id === activeIssue.id)
    : -1;

  useLayoutEffect(() => {
    latestId.current = activeIssue?.id ?? "";
    const viewport = articleRef.current?.closest("[data-window-scroll]");
    if (viewport) viewport.scrollTop = 0;
    if (focusHeading.current) heading.current?.focus({ preventScroll: true });
    focusHeading.current = false;
  }, [topic, month, savedOnly, query, activeIssue?.id]);

  function selectIssue(id: string, fromPointer: boolean, explicitDir?: number) {
    const nextIdx = filtered.findIndex((item) => item.id === id);
    if (nextIdx < 0) return;
    const prevId = latestId.current;
    latestId.current = id;
    const prevIdx = filtered.findIndex((item) => item.id === prevId);
    const dir =
      explicitDir ??
      Math.sign(nextIdx - (prevIdx >= 0 ? prevIdx : activeIndex));
    if (id === prevId) {
      const viewport = articleRef.current?.closest("[data-window-scroll]");
      viewport?.scrollTo({
        top: 0,
        behavior: fromPointer && !reduceMotion ? "smooth" : "instant",
      });
      if (!fromPointer) heading.current?.focus({ preventScroll: true });
    } else {
      focusHeading.current = !fromPointer;
      setDirection(dir);
      visit(id, fromPointer);
    }
    markRead(id);
  }

  function stepIssue(delta: number, fromPointer: boolean) {
    if (filtered.length <= 1) return;
    const currentIdx = filtered.findIndex(
      (item) => item.id === latestId.current,
    );
    const base = currentIdx >= 0 ? currentIdx : activeIndex;
    if (base < 0) return;
    const next = filtered[(base + delta + filtered.length) % filtered.length];
    selectIssue(next.id, fromPointer, delta > 0 ? 1 : -1);
  }

  function resetFilters() {
    setTopic("All topics");
    setMonth("All dates");
    setSavedOnly(false);
    setQuery("");
  }

  return (
    <IllustrationPlayback>
      <article
        ref={articleRef}
        className="relative mx-auto max-w-5xl px-3 py-3 @sm:px-5 @sm:py-4 @min-[44rem]:px-11"
      >
        <WindowTools label="Search Dispatch" value={query} change={setQuery}>
          <ToolFilter
            label="Topic"
            value={topic}
            options={topicOptions}
            onChange={setTopic}
          />
          <ToolFilter
            label="Date"
            value={month}
            options={monthOptions}
            onChange={setMonth}
          />
          <button
            type="button"
            aria-label="Filter saved articles"
            aria-pressed={savedOnly}
            title="Saved bookmarks"
            onClick={() => setSavedOnly((v) => !v)}
            className={
              toolLink +
              (savedOnly
                ? " border-[#c2410c]/40 bg-orange-50 text-[#9a3412] dark:border-orange-400/40 dark:bg-orange-500/18 dark:text-orange-200"
                : "")
            }
          >
            <Bookmark saved={savedOnly} />
            <span className="hidden @2xl:inline">
              {copy["newsletter"]["Bookmarks"]}
            </span>
            {bookmarks.size > 0 && (
              <span className="rounded-full bg-[#c2410c]/12 px-1.5 py-0.5 text-xs font-semibold text-[#c2410c] tabular-nums dark:bg-orange-500/20 dark:text-orange-300">
                {bookmarks.size}
              </span>
            )}
          </button>
        </WindowTools>

        {warning && (
          <p
            role="alert"
            className="mb-3 rounded-md bg-amber-100 p-2 text-sm dark:bg-amber-500/20 dark:text-amber-100"
          >
            {
              copy["newsletter"][
                "Browser storage unavailable Bookmarks and reading"
              ]
            }
          </p>
        )}
        {activeIssue && (
          <NewsletterSidebar
            issues={filtered}
            activeId={activeIssue.id}
            bookmarks={bookmarks}
            read={read}
            totalCount={issues.length}
            onSelect={selectIssue}
          />
        )}

        <p role="status" className="sr-only">
          {filtered.length +
            (filtered.length === 1 ? " issue matching" : " issues matching")}
        </p>

        {activeIssue ? (
          <>
            <section
              aria-label={`Issue ${formatIssueNumber(activeIssue.issue)}`}
              className="overflow-hidden rounded-xl border border-ink/15 bg-(--color-surface) shadow-sm dark:border-black/35"
            >
              <div className="flex items-center justify-between gap-2 border-b border-ink/10 px-3 py-2 @sm:px-5 @3xl:px-7">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold tabular-nums">
                  <span className="tracking-wider text-[#c2410c] dark:text-orange-400">
                    {copy["newsletter"]["ISSUE"]}{" "}
                    {formatIssueNumber(activeIssue.issue)}
                  </span>
                  <span
                    className="hidden text-ink/30 @sm:inline"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                  <span className="font-medium text-ink/70">
                    {activeIssue.category}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={
                      bookmarks.has(activeIssue.id)
                        ? "Remove bookmark"
                        : "Bookmark issue"
                    }
                    aria-pressed={bookmarks.has(activeIssue.id)}
                    onClick={() => toggleBookmark(activeIssue.id)}
                    className={
                      "inline-flex size-8 items-center justify-center gap-1.5 rounded-tool border px-1 text-xs font-medium transition-colors motion-safe:active:not-focus-visible:scale-97 @sm:w-20 " +
                      (bookmarks.has(activeIssue.id)
                        ? "border-[#c2410c]/40 bg-orange-50 text-[#9a3412] dark:border-orange-400/40 dark:bg-orange-500/18 dark:text-orange-200"
                        : "border-ink/15 bg-(--color-surface) text-ink/75 hover:border-ink/30 dark:border-black/35 dark:hover:border-black/50")
                    }
                  >
                    <Bookmark
                      className="size-4"
                      saved={bookmarks.has(activeIssue.id)}
                    />
                    <span className="hidden @sm:inline">
                      {bookmarks.has(activeIssue.id) ? "Saved" : "Save"}
                    </span>
                  </button>

                  {filtered.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous issue"
                        onClick={(e) => stepIssue(-1, e.detail > 0)}
                        className="grid size-8 place-items-center rounded-tool border border-ink/15 bg-(--color-surface) text-ink/80 transition-colors hover:border-ink/30 motion-safe:active:not-focus-visible:scale-97 dark:border-black/35 dark:hover:border-black/50"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next issue"
                        onClick={(e) => stepIssue(1, e.detail > 0)}
                        className="grid size-8 place-items-center rounded-tool border border-ink/15 bg-(--color-surface) text-ink/80 transition-colors hover:border-ink/30 motion-safe:active:not-focus-visible:scale-97 dark:border-black/35 dark:hover:border-black/50"
                      >
                        <ChevronRight className="size-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              <motion.div
                key={activeIssue.id}
                initial={
                  reduceMotion || !pointer || !direction
                    ? false
                    : { x: direction * 12, opacity: 0.78 }
                }
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  x: {
                    type: "spring",
                    stiffness: 580,
                    damping: 42,
                    mass: 0.76,
                  },
                  opacity: { duration: 0.14, ease: "easeOut" },
                }}
                className="p-3.5 @sm:p-5 @3xl:p-7"
              >
                <div className="grid items-center gap-4 @3xl:grid-cols-2 @3xl:gap-7">
                  <div className="grid min-w-0 gap-2.5">
                    <h3
                      ref={heading}
                      tabIndex={-1}
                      className="text-[1.35rem] leading-tight font-semibold tracking-tight text-balance outline-none @sm:text-3xl @3xl:text-[1.7rem] @5xl:text-[2rem]"
                    >
                      {activeIssue.title}
                    </h3>
                    {activeIssue.subtitle && (
                      <p className="text-sm/relaxed text-pretty text-ink/75 @lg:text-base">
                        {activeIssue.subtitle}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/65">
                      <span className="font-semibold text-ink">
                        {activeIssue.author}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <time dateTime={activeIssue.publishedAt}>
                          {formatIssueDate(activeIssue.publishedAt)}
                        </time>
                        <span aria-hidden="true">·</span>
                        {activeIssue.readingTime}
                      </span>
                    </div>
                  </div>
                  <NewsletterCover variant="reader" issue={activeIssue} />
                </div>
                <div className="mt-5 space-y-4 border-t border-ink/10 pt-5 text-sm/relaxed text-pretty text-ink/85 @sm:text-base @3xl:columns-2 @3xl:gap-7 @3xl:[&>p]:break-inside-avoid-column">
                  {activeIssue.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0
                          ? "first-letter:float-left first-letter:mr-2.5 first-letter:text-4xl first-letter:leading-none first-letter:font-bold first-letter:text-[#c2410c] dark:first-letter:text-orange-400"
                          : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-ink/12 pt-4 [&>a]:justify-center @max-sm:[&>a]:w-full">
                  <a
                    href={activeIssue.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => markRead(activeIssue.id)}
                    className="group/cta inline-flex min-h-10 items-center gap-2 rounded-tool border border-ink/20 bg-tangerine px-2.5 text-sm font-medium text-ink shadow-sm transition-colors duration-150 hover:bg-orange-300 motion-safe:active:not-focus-visible:scale-97 dark:border-black/40 dark:text-paper"
                  >
                    {copy["newsletter"]["Continue reading on Substack"]}{" "}
                    <ArrowUpRight className="size-4 transition-transform duration-150 motion-safe:pointer-fine:group-hover/cta:translate-x-0.5 motion-safe:pointer-fine:group-hover/cta:-translate-y-0.5" />
                  </a>
                  <a
                    href={newsletterSubscribeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/sub inline-flex min-h-10 items-center gap-1.5 rounded-tool border border-ink/15 bg-paper px-3.5 text-sm font-medium text-ink transition-colors hover:border-[#c2410c]/40 hover:text-[#9a3412] dark:border-black/35 dark:hover:border-orange-400/40 dark:hover:text-orange-300"
                  >
                    <Mail className="size-4 text-[#c2410c] transition-transform duration-200 ease-settle dark:text-orange-400 motion-safe:pointer-fine:group-hover/sub:scale-105 motion-safe:pointer-fine:group-hover/sub:-rotate-6" />
                    {copy["newsletter"]["Subscribe free"]}
                  </a>
                </div>
              </motion.div>
            </section>

            <NewsletterArchive
              issues={filtered}
              activeId={activeIssue.id}
              bookmarks={bookmarks}
              read={read}
              selectIssue={selectIssue}
              toggleBookmark={toggleBookmark}
            />
            <footer className="mt-5 flex items-center justify-between gap-3 border-t border-ink/15 pt-3 dark:border-black/30">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wider text-[#c2410c] uppercase">
                  {copy["newsletter"]["DevClub Dispatch"]}
                </p>
                <p className="mt-0.5 text-sm text-ink/75">
                  {
                    copy["newsletter"][
                      "Engineering notes published by DevClub NST"
                    ]
                  }
                </p>
                <a
                  href={newsletterSubscribeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#c2410c] hover:underline"
                >
                  {copy["newsletter"]["Subscribe on Substack"]}{" "}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
              <NewsletterMailbox />
            </footer>
          </>
        ) : (
          <div className="grid justify-items-center gap-3 py-16 text-center">
            <Search />
            <p>
              {savedOnly && !bookmarks.size
                ? "No bookmarked issues yet."
                : "No matching Dispatch issues."}
            </p>
            <button type="button" className={toolLink} onClick={resetFilters}>
              <RotateCcw className="size-4" />
              {copy["newsletter"]["Reset filters"]}
            </button>
          </div>
        )}
      </article>
    </IllustrationPlayback>
  );
}
