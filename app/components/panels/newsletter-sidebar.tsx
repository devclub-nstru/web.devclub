import { Menu } from "@base-ui/react/menu";
import Image from "next/image";
import { Bookmark, List } from "lucide-react";
import { useState } from "react";
import { formatIssueNumber, type NewsletterIssue } from "@/app/data/newsletter";

function formatShortDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function NewsletterSidebar({
  issues,
  activeId,
  bookmarks,
  read,
  totalCount,
  onSelect,
}: {
  issues: readonly NewsletterIssue[];
  activeId: string;
  bookmarks: ReadonlySet<string>;
  read: ReadonlySet<string>;
  totalCount: number;
  onSelect: (id: string, fromPointer: boolean) => void;
}) {
  const [previewIndex, setPreviewIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [keyboard, setKeyboard] = useState(false);

  const activeIndex = Math.max(
    0,
    issues.findIndex((item) => item.id === activeId),
  );
  const previewIssue = issues[previewIndex] ?? issues[0];

  function show(index: number, fromKeyboard: boolean) {
    setKeyboard(fromKeyboard);
    setPreviewIndex(index);
    setVisible(true);
  }

  return (
    <>
      <div className="sticky top-0 z-20 h-0">
        <Menu.Root modal={false}>
          <Menu.Trigger
            aria-label="Dispatch issues"
            title={
              issues[activeIndex]
                ? `ISSUE ${formatIssueNumber(issues[activeIndex].issue)} · ${issues[activeIndex].title}`
                : "Dispatch issues"
            }
            className="absolute top-1 right-0 grid size-8 place-items-center rounded-full border border-ink/15 bg-paper text-ink/75 shadow-sm hover:text-[#c2410c] @min-[44rem]:hidden"
          >
            <List size={16} />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={6} align="end" className="z-200">
              <Menu.Popup className="max-h-(--available-height) w-76 max-w-(--available-width) overflow-y-auto overscroll-contain rounded-lg border border-ink/15 bg-white p-1 shadow-menu">
                <div className="flex items-center justify-between border-b border-ink/10 px-2 py-1.5 text-xs font-medium text-ink/65">
                  <span>Reading progress</span>
                  <span className="text-[#c2410c] tabular-nums">
                    {read.size} / {totalCount} read
                  </span>
                </div>
                {issues.map((entry) => {
                  const isActive = entry.id === activeId;
                  const isUnread = !read.has(entry.id);
                  return (
                    <Menu.Item
                      key={entry.id}
                      onClick={(e) => onSelect(entry.id, e.detail > 0)}
                      aria-current={isActive ? "location" : undefined}
                      className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm outline-none data-highlighted:bg-orange-50"
                    >
                      <span className="shrink-0 text-xs font-semibold text-[#c2410c] tabular-nums">
                        {formatIssueNumber(entry.issue)}
                      </span>
                      <span
                        className={
                          "min-w-0 flex-1 truncate " +
                          (isActive ? "font-semibold text-[#9a3412]" : "")
                        }
                      >
                        {entry.title}
                      </span>
                      {bookmarks.has(entry.id) && (
                        <Bookmark className="size-3.5 shrink-0 fill-[#c2410c] text-[#c2410c]" />
                      )}
                      {isUnread && (
                        <span
                          aria-label="Unread"
                          className="size-1.5 shrink-0 rounded-full bg-[#c2410c]"
                        />
                      )}
                    </Menu.Item>
                  );
                })}
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-[calc(50%-50cqw+0.25rem)] z-10 hidden @min-[44rem]:block">
        <nav
          aria-label="Issue navigation"
          className="pointer-events-auto sticky top-[max(6.25rem,calc(50cqh-6rem))]"
          onPointerLeave={() => setVisible(false)}
          onBlur={() => setVisible(false)}
        >
          {issues.map((entry, i) => {
            const isActive = entry.id === activeId;
            return (
              <button
                key={entry.id}
                type="button"
                aria-label={`Issue ${formatIssueNumber(entry.issue)}: ${entry.title}`}
                aria-current={isActive ? "location" : undefined}
                onPointerEnter={(e) => {
                  if (
                    e.pointerType === "mouse" &&
                    window.matchMedia("(hover:hover) and (pointer:fine)")
                      .matches
                  )
                    show(i, false);
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) show(i, true);
                }}
                onClick={(e) => {
                  setVisible(false);
                  onSelect(entry.id, e.detail > 0);
                }}
                className="group relative flex h-3.5 w-8 items-center rounded-sm pl-2"
              >
                {!read.has(entry.id) && (
                  <span
                    aria-hidden="true"
                    className="mr-1 size-1.5 shrink-0 rounded-full bg-[#c2410c]"
                  />
                )}
                <span className="h-px w-4 origin-left scale-x-35 rounded-full bg-ink/35 transition-[scale,background-color] duration-150 ease-settle group-hover:scale-x-75 group-hover:bg-ink/70 group-focus-visible:scale-x-75 group-focus-visible:transition-none group-aria-[current=location]:scale-x-100 group-aria-[current=location]:bg-[#c2410c] motion-reduce:transition-none" />
              </button>
            );
          })}

          {previewIssue && (
            <div
              aria-hidden="true"
              style={{
                transform: "translateY(" + previewIndex * 0.875 + "rem)",
              }}
              className={
                "pointer-events-none absolute -top-12 left-full z-20 grid w-72 gap-2 rounded-xl border border-ink/15 bg-white p-3 text-left text-sm shadow-menu " +
                (visible ? "opacity-100 " : "opacity-0 ") +
                (keyboard
                  ? ""
                  : "transition-opacity duration-150 ease-settle motion-safe:transition-[transform,opacity]")
              }
            >
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#c2410c] tabular-nums">
                <span>
                  ISSUE {formatIssueNumber(previewIssue.issue)} ·{" "}
                  {previewIssue.category}
                </span>
                <span className="font-medium text-ink/60">
                  {read.size}/{totalCount} read
                </span>
              </div>
              {previewIssue.coverImage && (
                <div className="relative h-24 w-full overflow-hidden rounded-lg border border-ink/10 bg-stone-100">
                  <Image
                    src={previewIssue.coverImage}
                    alt=""
                    fill
                    unoptimized
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
              )}
              <strong className="line-clamp-2 text-sm leading-snug font-semibold text-ink">
                {previewIssue.title}
              </strong>
              <span className="flex items-center justify-between gap-2 text-xs text-ink/65">
                <span>{formatShortDate(previewIssue.publishedAt)}</span>
                <span>{previewIssue.readingTime}</span>
              </span>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
