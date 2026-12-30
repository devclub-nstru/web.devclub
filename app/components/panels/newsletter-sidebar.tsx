import { Menu } from "@base-ui/react/menu";
import { NewsletterCover } from "./newsletter-cover";
import { Bookmark, List, Mail } from "@/app/components/ui/doodles";
import { useLayoutEffect, useRef, useState } from "react";
import {
  formatIssueDate,
  formatIssueNumber,
  type NewsletterIssue,
} from "@/app/data/newsletter";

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
  const rail = useRef<HTMLElement>(null);
  const [viewportHeight, setViewportHeight] = useState(0);
  useLayoutEffect(() => {
    const viewport = rail.current?.closest("[data-window-scroll]");
    if (!viewport) return;
    const resize = () => setViewportHeight(viewport.clientHeight);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);
  const tickHeight = Math.min(
    18,
    Math.max(10, (viewportHeight - 32) / issues.length),
  );
  const railTop = Math.max(
    8,
    (viewportHeight - issues.length * tickHeight) / 2,
  );
  const previewTop = Math.max(
    8 - railTop,
    Math.min(previewIndex * tickHeight - 64, viewportHeight - railTop - 280),
  );

  function show(index: number, fromKeyboard: boolean) {
    setKeyboard(fromKeyboard);
    setPreviewIndex(index);
    setVisible(true);
  }

  return (
    <>
      <div className="mb-3 flex min-h-9 items-center justify-between gap-2 @max-[44rem]:sticky @max-[44rem]:top-0 @max-[44rem]:z-20 @max-[44rem]:bg-paper @max-[44rem]:py-1.5 @sm:mb-4">
        <div className="flex items-center gap-2 font-semibold tracking-tight @sm:text-lg">
          <Mail size={22} />
          DevClub Dispatch
        </div>
        <span className="hidden items-center gap-2 text-xs font-medium text-ink/65 tabular-nums @min-[44rem]:flex">
          <span className="h-1.5 w-20 overflow-hidden rounded-full bg-ink/10">
            <span
              className="block h-full origin-left bg-orange-500 motion-safe:transition-transform motion-safe:duration-200"
              style={{ transform: "scaleX(" + read.size / totalCount + ")" }}
            />
          </span>
          {read.size} of {totalCount} read
        </span>
        <Menu.Root modal={false}>
          <Menu.Trigger
            aria-label="Dispatch issues"
            title={
              issues[activeIndex]
                ? `ISSUE ${formatIssueNumber(issues[activeIndex].issue)} · ${issues[activeIndex].title}`
                : "Dispatch issues"
            }
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-tool border border-ink/15 bg-white px-2 text-xs font-medium shadow-sm hover:bg-orange-50 @min-[44rem]:hidden"
          >
            <List size={16} /> Issues{" "}
            <span className="text-ink/65 tabular-nums">{issues.length}</span>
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
                        <Bookmark saved className="size-3.5 shrink-0" />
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

      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden @min-[44rem]:block">
        <nav
          ref={rail}
          aria-label="Issue navigation"
          style={{ top: railTop }}
          className="pointer-events-auto sticky"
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
                style={{ height: tickHeight }}
                className="group flex w-9 items-center rounded-sm pl-2"
              >
                <span className="h-0.5 w-5 origin-left scale-x-35 rounded-full bg-ink/35 transition-[scale,background-color] duration-150 ease-settle group-hover:scale-x-75 group-hover:bg-ink/70 group-focus-visible:scale-x-75 group-focus-visible:transition-none group-aria-[current=location]:scale-x-100 group-aria-[current=location]:bg-[#c2410c] motion-reduce:transition-none" />
              </button>
            );
          })}

          {previewIssue && (
            <div
              aria-hidden="true"
              style={{
                transform: "translateY(" + previewTop + "px)",
              }}
              className={
                "pointer-events-none absolute top-0 left-full z-20 grid w-72 gap-2 rounded-xl border border-ink/15 bg-white p-3 text-left text-sm shadow-menu " +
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
              <NewsletterCover issue={previewIssue} variant="preview" />
              <strong className="line-clamp-2 text-sm leading-snug font-semibold text-ink">
                {previewIssue.title}
              </strong>
              <span className="flex items-center justify-between gap-2 text-xs text-ink/65">
                <span>{formatIssueDate(previewIssue.publishedAt)}</span>
                <span>{previewIssue.readingTime}</span>
              </span>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
