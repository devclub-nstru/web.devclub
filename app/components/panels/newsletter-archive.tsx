import { useSite } from "@/app/context/site";
import { Bookmark } from "../ui/doodles";
import {
  formatIssueDate,
  formatIssueNumber,
  type NewsletterIssue,
} from "@/app/data/newsletter";
import { NewsletterCover } from "./newsletter-cover";

export function NewsletterArchive({
  issues,
  activeId,
  bookmarks,
  read,
  selectIssue,
  toggleBookmark,
}: {
  issues: readonly NewsletterIssue[];
  activeId: string;
  bookmarks: ReadonlySet<string>;
  read: ReadonlySet<string>;
  selectIssue: (id: string, pointer: boolean) => void;
  toggleBookmark: (id: string) => void;
}) {
  const { copy } = useSite();

  return (
    <section aria-label="All issues" className="mt-6">
      <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-ink/15 pb-2">
        <h4 className="text-lg font-semibold tracking-tight text-ink">
          {copy["newsletter-archive"]["Issue Archive"]}
        </h4>
        <span className="text-xs font-medium text-ink/60 tabular-nums">
          {issues.length} {issues.length === 1 ? "issue" : "issues"}
        </span>
      </div>
      <ul className="grid gap-2 @3xl:grid-cols-2 @3xl:gap-3">
        {issues.map((entry) => {
          const isSelected = entry.id === activeId;
          const isSaved = bookmarks.has(entry.id);
          const isUnread = !read.has(entry.id);
          return (
            <li
              key={entry.id}
              className={
                "group relative flex items-center gap-2 rounded-lg border p-2 transition-colors duration-150 @sm:gap-3 @sm:p-3 " +
                (isSelected
                  ? "border-orange-300 bg-orange-50 dark:border-orange-400/40 dark:bg-orange-500/18"
                  : "border-ink/15 bg-(--color-surface) hover:border-[#c2410c]/35")
              }
            >
              <NewsletterCover issue={entry} variant="archive" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-1.5 text-xs font-semibold text-[#c2410c] tabular-nums dark:text-orange-400">
                  <span>
                    {copy["newsletter-archive"]["ISSUE"]}{" "}
                    {formatIssueNumber(entry.issue)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden text-ink/30 @sm:inline"
                  >
                    ·
                  </span>
                  <span className="hidden font-medium text-ink/65 @sm:inline">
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
                    aria-current={isSelected ? "location" : undefined}
                    className="line-clamp-2 text-left text-sm/snug font-semibold tracking-tight text-ink after:absolute after:inset-0 hover:text-[#9a3412] focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-blue-700 dark:hover:text-orange-300"
                  >
                    {entry.title}
                  </button>
                </h5>
                <p className="mt-1 text-xs text-ink/65">
                  {formatIssueDate(entry.publishedAt)}
                  <span className="hidden @sm:inline">
                    {" "}
                    · {entry.readingTime}
                  </span>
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
                className="relative z-10 grid size-8 shrink-0 place-items-center rounded-tool text-ink/60 transition-colors hover:bg-orange-50 hover:text-[#c2410c] motion-safe:active:not-focus-visible:scale-97 dark:hover:bg-orange-500/18 dark:hover:text-orange-300"
              >
                <Bookmark className="size-4" saved={isSaved} />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
