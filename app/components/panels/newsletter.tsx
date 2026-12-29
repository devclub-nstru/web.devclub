import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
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
} from "lucide-react";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNewsletterIssues } from "@/app/context/newsletter-state";
import { useWindowHistory } from "@/app/context/window-history";
import {
  formatIssueNumber,
  newsletterCategories,
  newsletterSubscribeUrl,
  type NewsletterCategory,
  type NewsletterIssue,
} from "@/app/data/newsletter";
import { useNewsletterStorage } from "@/app/hooks/newsletter-storage";
import { ToolFilter } from "../window/tool-filter";
import { WindowTools, toolLink } from "../window/window-tools";
import { IllustrationPlayback } from "./illustration-motion";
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

const issueSlide = {
  enter: ({ dir, reduced }: { dir: number; reduced: boolean }) =>
    reduced || dir === 0
      ? { x: 0, opacity: 1, scale: 1 }
      : { x: dir > 0 ? 40 : -40, opacity: 0, scale: 0.99 },
  center: { x: 0, opacity: 1, scale: 1 },
  exit: ({ dir, reduced }: { dir: number; reduced: boolean }) =>
    reduced || dir === 0
      ? { x: 0, opacity: 0, scale: 1 }
      : { x: dir > 0 ? -40 : 40, opacity: 0, scale: 0.99 },
};

function formatIssueDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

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
  const issues = useNewsletterIssues();
  const validIds = useMemo(() => issues.map((item) => item.id), [issues]);
  const { bookmarks, read, toggleBookmark, markRead } =
    useNewsletterStorage(validIds);

  const [topic, setTopic] = useState<TopicFilter>("All topics");
  const [month, setMonth] = useState("All dates");
  const [savedOnly, setSavedOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [direction, setDirection] = useState(0);
  const [coverErrored, setCoverErrored] = useState<Record<string, boolean>>({});
  const reduceMotion = !!useReducedMotion();

  const initialId = issues[0]?.id ?? "";
  const { value: selectedId, visit } = useWindowHistory<string>(initialId);

  const articleRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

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
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? issues[0];

  const activeIndex = activeIssue
    ? filtered.findIndex((item) => item.id === activeIssue.id)
    : -1;

  useLayoutEffect(() => {
    const viewport = articleRef.current?.closest("[data-window-scroll]");
    if (viewport) viewport.scrollTop = 0;
  }, [topic, month, savedOnly, query]);

  function selectIssue(id: string, fromPointer: boolean, explicitDir?: number) {
    const nextIdx = filtered.findIndex((item) => item.id === id);
    const dir =
      explicitDir ??
      (nextIdx >= 0 && activeIndex >= 0
        ? nextIdx > activeIndex
          ? 1
          : nextIdx < activeIndex
            ? -1
            : 0
        : 0);
    setDirection(dir);
    visit(id, fromPointer);
    markRead(id);

    const viewport = articleRef.current?.closest<HTMLElement>(
      "[data-window-scroll]",
    );
    if (viewport) {
      viewport.scrollTo({
        top: 0,
        behavior: fromPointer && !reduceMotion ? "smooth" : "instant",
      });
    }
    if (!fromPointer) {
      sheetRef.current
        ?.querySelector<HTMLElement>("h3[tabindex]")
        ?.focus({ preventScroll: true });
    }
  }

  function stepIssue(delta: number, fromPointer: boolean) {
    if (filtered.length <= 1 || activeIndex < 0) return;
    const next =
      filtered[(activeIndex + delta + filtered.length) % filtered.length];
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
        className="relative mx-auto max-w-5xl px-3 py-4 @sm:px-6 @min-[44rem]:pl-10 @3xl:px-10 @3xl:pl-12"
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
                ? " border-[#c2410c]/40 bg-orange-50 text-[#9a3412]"
                : "")
            }
          >
            <Bookmark
              className={
                savedOnly ? "fill-[#c2410c] text-[#c2410c]" : "text-[#c2410c]"
              }
            />
            <span className="hidden @min-[42rem]:inline">Bookmarks</span>
            {bookmarks.size > 0 && (
              <span className="rounded-full bg-[#c2410c]/12 px-1.5 py-0.5 text-xs font-semibold text-[#c2410c] tabular-nums">
                {bookmarks.size}
              </span>
            )}
          </button>
        </WindowTools>

        <NewsletterSidebar
          issues={filtered.length ? filtered : issues}
          activeId={activeIssue?.id ?? ""}
          bookmarks={bookmarks}
          read={read}
          totalCount={issues.length}
          onSelect={(id, fromPointer) => selectIssue(id, fromPointer)}
        />

        <p role="status" className="sr-only">
          {filtered.length +
            (filtered.length === 1 ? " issue matching" : " issues matching")}
        </p>

        {filtered.length && activeIssue ? (
          <>
            <div
              ref={sheetRef}
              className="relative overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-sm"
            >
              <AnimatePresence
                mode="popLayout"
                initial={false}
                custom={{ dir: direction, reduced: reduceMotion }}
              >
                <motion.section
                  key={activeIssue.id}
                  aria-label={`Issue ${formatIssueNumber(activeIssue.issue)}`}
                  custom={{ dir: direction, reduced: reduceMotion }}
                  variants={issueSlide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : {
                          x: {
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                            mass: 0.78,
                          },
                          opacity: { duration: 0.18, ease: "easeOut" },
                          scale: { duration: 0.22, ease: "easeOut" },
                        }
                  }
                  className="p-4 @sm:p-6 @2xl:p-8"
                >
                  {activeIssue.coverImage && !coverErrored[activeIssue.id] && (
                    <motion.div
                      initial={
                        reduceMotion ? false : { opacity: 0.85, scale: 1.015 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.32, ease: "easeOut" }}
                      className="relative mb-5 aspect-video w-full overflow-hidden rounded-xl border border-ink/12 bg-stone-100"
                    >
                      <Image
                        src={activeIssue.coverImage}
                        alt={activeIssue.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 900px"
                        onError={() =>
                          setCoverErrored((prev) => ({
                            ...prev,
                            [activeIssue.id]: true,
                          }))
                        }
                        className="object-cover"
                      />
                    </motion.div>
                  )}

                  <div className="mx-auto max-w-2xl">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-[#c2410c] uppercase tabular-nums">
                        <span>
                          ISSUE {formatIssueNumber(activeIssue.issue)}
                        </span>
                        <span aria-hidden="true" className="text-ink/30">
                          ·
                        </span>
                        <span className="font-medium text-ink/70 normal-case">
                          {activeIssue.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <motion.button
                          type="button"
                          aria-label={
                            bookmarks.has(activeIssue.id)
                              ? "Remove bookmark"
                              : "Bookmark issue"
                          }
                          aria-pressed={bookmarks.has(activeIssue.id)}
                          whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                          onClick={() => toggleBookmark(activeIssue.id)}
                          className={
                            "inline-flex h-8 items-center gap-1.5 rounded-tool border px-2.5 text-xs font-medium transition-colors " +
                            (bookmarks.has(activeIssue.id)
                              ? "border-[#c2410c]/40 bg-orange-50 text-[#9a3412]"
                              : "border-ink/15 bg-white text-ink/75 hover:border-ink/30")
                          }
                        >
                          <motion.span
                            key={String(bookmarks.has(activeIssue.id))}
                            initial={reduceMotion ? false : { scale: 0.85 }}
                            animate={{ scale: 1 }}
                            transition={{
                              type: "spring",
                              stiffness: 550,
                              damping: 22,
                            }}
                            className="inline-flex"
                          >
                            <Bookmark
                              className={
                                "size-3.5 " +
                                (bookmarks.has(activeIssue.id)
                                  ? "fill-[#c2410c] text-[#c2410c]"
                                  : "text-ink/70")
                              }
                            />
                          </motion.span>
                          {bookmarks.has(activeIssue.id) ? "Saved" : "Save"}
                        </motion.button>

                        {filtered.length > 1 && (
                          <>
                            <button
                              type="button"
                              aria-label="Previous issue"
                              onClick={(e) => stepIssue(-1, e.detail > 0)}
                              className="grid size-8 place-items-center rounded-tool border border-ink/15 bg-white text-ink/80 transition-colors hover:border-ink/30 motion-safe:active:scale-95"
                            >
                              <ChevronLeft className="size-4" />
                            </button>
                            <button
                              type="button"
                              aria-label="Next issue"
                              onClick={(e) => stepIssue(1, e.detail > 0)}
                              className="grid size-8 place-items-center rounded-tool border border-ink/15 bg-white text-ink/80 transition-colors hover:border-ink/30 motion-safe:active:scale-95"
                            >
                              <ChevronRight className="size-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    <h3
                      tabIndex={-1}
                      className="text-2xl leading-tight font-semibold tracking-tight text-balance outline-none @sm:text-3xl @3xl:text-4xl"
                    >
                      {activeIssue.title}
                    </h3>
                    {activeIssue.subtitle && (
                      <p className="mt-2.5 text-base leading-relaxed text-ink/75 @sm:text-lg">
                        {activeIssue.subtitle}
                      </p>
                    )}
                    <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-ink/12 pb-4 text-xs font-medium text-ink/65 @sm:text-sm">
                      <span className="font-semibold text-ink">
                        {activeIssue.author}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={activeIssue.publishedAt}>
                        {formatIssueDate(activeIssue.publishedAt)}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {activeIssue.readingTime}
                      </span>
                    </p>

                    <div className="mt-5 space-y-4 text-sm leading-relaxed text-pretty text-ink/85 @sm:text-base">
                      {activeIssue.paragraphs.map((paragraph, index) => (
                        <p
                          key={index}
                          className={
                            index === 0
                              ? "first-letter:float-left first-letter:mr-2.5 first-letter:text-4xl first-letter:leading-none first-letter:font-bold first-letter:text-[#c2410c]"
                              : undefined
                          }
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ink/12 pt-5">
                      <a
                        href={activeIssue.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => markRead(activeIssue.id)}
                        className="group/cta inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#c2410c] px-4 text-sm font-medium text-white shadow-sm transition-[background-color,transform] duration-150 ease-out hover:bg-[#9a3412] motion-safe:active:not-focus-visible:scale-97"
                      >
                        Continue reading on Substack
                        <ArrowUpRight className="size-4 transition-transform duration-150 motion-safe:group-hover/cta:translate-x-0.5 motion-safe:group-hover/cta:-translate-y-0.5" />
                      </a>
                      <a
                        href={newsletterSubscribeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/sub inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-ink/15 bg-paper px-3.5 text-sm font-medium text-ink transition-colors hover:border-[#c2410c]/40 hover:text-[#9a3412]"
                      >
                        <Mail className="size-4 text-[#c2410c] transition-transform duration-200 ease-settle motion-safe:group-hover/sub:scale-105 motion-safe:group-hover/sub:-rotate-6" />
                        Subscribe free
                      </a>
                    </div>
                  </div>
                </motion.section>
              </AnimatePresence>
            </div>

            <section aria-label="All issues" className="mt-8">
              <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-ink/15 pb-2">
                <h4 className="text-base font-semibold tracking-tight text-ink">
                  Issue Archive
                </h4>
                <span className="text-xs font-medium text-ink/60 tabular-nums">
                  {filtered.length} {filtered.length === 1 ? "issue" : "issues"}
                </span>
              </div>
              <ul className="grid gap-3 @xl:grid-cols-2">
                {filtered.map((entry) => {
                  const isSelected = entry.id === activeIssue.id;
                  const isSaved = bookmarks.has(entry.id);
                  const isUnread = !read.has(entry.id);
                  return (
                    <li
                      key={entry.id}
                      className={
                        "group relative flex items-start gap-3 rounded-xl border p-3 shadow-sm transition-colors duration-150 " +
                        (isSelected
                          ? "border-[#c2410c]/55 bg-orange-50/45"
                          : "border-ink/15 bg-white hover:border-[#c2410c]/35")
                      }
                    >
                      {entry.coverImage && !coverErrored[entry.id] && (
                        <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-ink/10 bg-stone-100">
                          <Image
                            src={entry.coverImage}
                            alt=""
                            fill
                            unoptimized
                            sizes="120px"
                            onError={() =>
                              setCoverErrored((prev) => ({
                                ...prev,
                                [entry.id]: true,
                              }))
                            }
                            className="object-cover transition-transform duration-200 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#c2410c] tabular-nums">
                          <span>ISSUE {formatIssueNumber(entry.issue)}</span>
                          <span aria-hidden="true" className="text-ink/30">
                            ·
                          </span>
                          <span className="font-medium text-ink/65">
                            {entry.category}
                          </span>
                          {isUnread && (
                            <span
                              title="Unread"
                              aria-label="Unread"
                              className="ml-0.5 size-1.5 rounded-full bg-[#c2410c]"
                            />
                          )}
                        </div>
                        <h5 className="mt-0.5">
                          <button
                            type="button"
                            onClick={(e) => selectIssue(entry.id, e.detail > 0)}
                            className="line-clamp-2 text-left text-sm leading-snug font-semibold tracking-tight text-ink after:absolute after:inset-0 hover:text-[#9a3412] focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-blue-700"
                          >
                            {entry.title}
                          </button>
                        </h5>
                        <p className="mt-1 text-xs text-ink/65">
                          {formatIssueDate(entry.publishedAt)} ·{" "}
                          {entry.readingTime}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={
                          isSaved
                            ? `Remove ${entry.title} from bookmarks`
                            : `Save ${entry.title} to bookmarks`
                        }
                        aria-pressed={isSaved}
                        onClick={() => toggleBookmark(entry.id)}
                        className="relative z-10 grid size-8 shrink-0 place-items-center rounded-tool text-ink/60 transition-colors hover:bg-orange-50 hover:text-[#c2410c] motion-safe:active:scale-92"
                      >
                        <Bookmark
                          className={
                            "size-4 " +
                            (isSaved ? "fill-[#c2410c] text-[#c2410c]" : "")
                          }
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            <footer className="mt-8 flex items-center justify-between gap-4 border-t border-ink/15 pt-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wider text-[#c2410c] uppercase">
                  DevClub Dispatch
                </p>
                <p className="mt-0.5 text-sm text-ink/75">
                  Engineering notes published by DevClub, NST × RU.
                </p>
                <a
                  href={newsletterSubscribeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#c2410c] hover:underline"
                >
                  Subscribe on Substack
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
              Reset filters
            </button>
          </div>
        )}
      </article>
    </IllustrationPlayback>
  );
}
