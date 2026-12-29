import { Menu } from "@base-ui/react/menu";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import type { Project } from "@/app/data/projects";
import { studies } from "@/app/data/case-studies";

export const chapters = [
  ["Project Overview", "overview"],
  ["Impact at a Glance", "metrics"],
  ["Context & Problem Statement", "context"],
  ["Research & Discovery", "research"],
  ["Objectives & Constraints", "objectives"],
  ["Proposed Solution", "solution"],
  ["Design & Engineering", "engineering"],
  ["Challenges & Decisions", "decisions"],
  ["Final Product", "product"],
  ["Results & Impact", "results"],
  ["Learnings & Future Scope", "future"],
  ["Team & Credits", "contributors"],
] as const;
export const chapterNumber = (index: number) =>
  String(index + 1).padStart(2, "0");

export function StudyNavigation({
  back,
  project,
}: {
  back: () => void;
  project: Project;
}) {
  const study = studies[project.repo];
  const excerpts = {
    ...study,
    overview: project.summary,
    metrics: study.metrics
      .map(([value, label]) => value + " " + label)
      .join(" · "),
    contributors: study.contributors.map((name) => "@" + name).join(", "),
  };
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState(0);
  const [visible, setVisible] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  function show(index: number, fromKeyboard: boolean) {
    setKeyboard(fromKeyboard);
    setPreview(index);
    setVisible(true);
  }
  const [showRail, setShowRail] = useState(false);

  useLayoutEffect(() => {
    const header = bar.current;
    const viewport = header?.closest<HTMLElement>("[data-window-scroll]");
    const body = header?.parentElement;
    if (!viewport || !body || !header) return;
    const sections = Array.from(
      body.querySelectorAll<HTMLElement>("[data-chapter]"),
    );
    function update() {
      if (!viewport || !header) return;
      const boundary = header.getBoundingClientRect().bottom + 10;
      const atEnd =
        viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 1;
      const current = sections.findLastIndex(
        (el) => el.getBoundingClientRect().top <= boundary,
      );
      setActive(atEnd ? sections.length - 1 : Math.max(0, current));
      setShowRail(viewport.clientHeight >= 310);
    }
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    observer.observe(body);
    viewport.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", update);
    };
  }, []);

  function jump(index: number, pointer: boolean) {
    const header = bar.current;
    const viewport = header?.closest<HTMLElement>("[data-window-scroll]");
    setVisible(false);
    const target = header?.parentElement?.querySelector<HTMLElement>(
      '[data-chapter="' + index + '"]',
    );
    if (!header || !viewport || !target) return;
    const top =
      index === 0
        ? 0
        : viewport.scrollTop +
          target.getBoundingClientRect().top -
          viewport.getBoundingClientRect().top -
          header.offsetHeight;
    viewport.scrollTo({
      top,
      behavior:
        pointer &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "smooth"
          : "instant",
    });
  }

  return (
    <div
      ref={bar}
      className="sticky top-0 z-20 flex min-h-14 items-center justify-between gap-2 border-b border-ink/10 bg-paper py-2"
    >
      <button
        className="flex min-h-9 shrink-0 items-center gap-1.5 rounded-md border border-ink/15 bg-white px-2 text-sm font-medium shadow-sm transition-colors hover:border-ink/40 focus-visible:transition-none @min-[25rem]:px-3"
        onClick={back}
      >
        <ArrowLeft size={15} />
        All projects
      </button>
      <Menu.Root modal={false}>
        <Menu.Trigger
          aria-label="Case study sections"
          className="flex min-h-9 min-w-0 items-center gap-2 rounded-md px-1.5 text-sm font-medium hover:bg-ink/5 data-popup-open:bg-ink/5"
        >
          <span className="shrink-0 text-[#75469b] tabular-nums">
            {chapterNumber(active)} / {chapters.length}
          </span>
          <span className="hidden truncate @min-[26rem]:block">
            {chapters[active][0]}
          </span>
          <ChevronDown size={15} className="shrink-0" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={6} align="end" className="z-[200]">
            <Menu.Popup className="max-h-(--available-height) w-72 max-w-(--available-width) overflow-y-auto overscroll-contain rounded-lg border border-ink/15 bg-white p-1 shadow-menu">
              {chapters.map(([title], i) => (
                <Menu.Item
                  key={title}
                  onClick={(e) => jump(i, e.detail > 0)}
                  className="flex min-h-9 cursor-pointer items-center gap-3 rounded-md px-2 text-sm outline-none data-highlighted:bg-violet-100"
                  aria-current={i === active ? "location" : undefined}
                >
                  <span className="text-xs text-[#75469b] tabular-nums">
                    {chapterNumber(i)}
                  </span>
                  <span
                    className={
                      i === active ? "font-semibold text-violet-900" : ""
                    }
                  >
                    {title}
                  </span>
                </Menu.Item>
              ))}
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      {showRail && (
        <nav
          aria-label="Case study progress"
          className="absolute top-[calc(100%+1rem)] left-[calc(50%-50cqw-0.625rem)] hidden @min-[44rem]:block"
          onPointerLeave={() => setVisible(false)}
          onBlur={() => setVisible(false)}
        >
          {chapters.map(([title], i) => (
            <button
              key={title}
              aria-label={chapterNumber(i) + " " + title}
              aria-current={active === i ? "location" : undefined}
              onPointerEnter={(e) => {
                if (
                  e.pointerType === "mouse" &&
                  window.matchMedia("(hover:hover) and (pointer:fine)").matches
                )
                  show(i, false);
              }}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) show(i, true);
              }}
              onClick={(e) => jump(i, e.detail > 0)}
              className="group flex h-3.5 w-8 items-center rounded-sm pl-2"
            >
              <span className="h-px w-4 origin-left scale-x-35 rounded-full bg-ink/35 transition-[scale,background-color] duration-150 ease-settle group-hover:scale-x-75 group-hover:bg-ink/65 group-focus-visible:scale-x-75 group-focus-visible:transition-none group-aria-[current=location]:scale-x-100 group-aria-[current=location]:bg-[#7553bb] motion-reduce:transition-none" />
            </button>
          ))}
          <div
            aria-hidden="true"
            style={{ transform: "translateY(" + preview * 0.875 + "rem)" }}
            className={
              "pointer-events-none absolute -top-9 left-full z-10 grid w-64 gap-1 rounded-lg border border-ink/10 bg-white p-3 text-left text-sm shadow-menu " +
              (visible ? "opacity-100 " : "opacity-0 ") +
              (keyboard
                ? ""
                : "transition-opacity duration-150 ease-settle motion-safe:transition-[transform,opacity]")
            }
          >
            <span className="text-xs font-medium text-[#75469b] tabular-nums">
              {chapterNumber(preview)} / {chapters.length}
            </span>
            <strong className="font-semibold">{chapters[preview][0]}</strong>
            <span className="line-clamp-3 text-xs leading-relaxed text-ink/70">
              {excerpts[chapters[preview][1]]}
            </span>
          </div>
        </nav>
      )}
    </div>
  );
}
