import { Menu } from "@base-ui/react/menu";
import { List } from "@/app/components/ui/doodles";
import { useLayoutEffect, useRef, useState } from "react";
import type { Project } from "@/app/data/projects";
import { studies } from "@/app/data/case-studies";

export const chapters = [
  ["Project Overview", "overview"],
  ["Team & Credits", "contributors"],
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
] as const;
export const chapterNumber = (index: number) =>
  String(index + 1).padStart(2, "0");

export function StudyNavigation({ project }: { project: Project }) {
  const study = studies[project.repo];
  const excerpts = {
    overview: project.summary,
    contributors: study.contributors.map((name) => "@" + name).join(", "),
    metrics: study.metrics
      .map(([value, label]) => value + " " + label)
      .join(" · "),
    context: study.context[0],
    research: study.research[0],
    objectives: study.objectives.summary[0],
    solution: study.solution[0],
    engineering: study.engineering.summary[0],
    decisions: study.decisions[0],
    product: study.product[0],
    results: study.results[0],
    future: study.future[0],
  };
  const bar = useRef<HTMLDivElement>(null);
  const endTarget = useRef<number | null>(null);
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
    let previousTop = viewport.scrollTop;
    function update() {
      if (!viewport || !header) return;
      const boundary = header.getBoundingClientRect().bottom + 10;
      const atEnd =
        viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 1;
      const current = sections.findLastIndex(
        (el) => el.getBoundingClientRect().top <= boundary,
      );
      if (viewport.scrollTop < previousTop) endTarget.current = null;
      previousTop = viewport.scrollTop;
      setActive(
        atEnd
          ? (endTarget.current ?? sections.length - 1)
          : Math.max(0, current),
      );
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
    endTarget.current =
      top >= viewport.scrollHeight - viewport.clientHeight - 1 ? index : null;
    if (
      endTarget.current !== null &&
      viewport.scrollTop >= viewport.scrollHeight - viewport.clientHeight - 1
    )
      setActive(index);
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
    <>
      <div ref={bar} className="sticky top-0 z-20 h-0">
        <Menu.Root modal={false}>
          <Menu.Trigger
            aria-label="Case study sections"
            title={chapters[active][0]}
            className={
              "absolute top-1 right-0 grid size-8 place-items-center rounded-full border border-ink/15 bg-paper text-ink/75 shadow-sm hover:text-violet-800 dark:hover:text-violet-300 " +
              (showRail ? "@min-[44rem]:hidden" : "")
            }
          >
            <List size={16} />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={6} align="end" className="z-200">
              <Menu.Popup
                data-chrome=""
                className="max-h-(--available-height) w-72 max-w-(--available-width) overflow-y-auto overscroll-contain rounded-lg border border-ink/15 bg-(--color-surface) p-1 text-ink shadow-menu dark:border-black/45"
              >
                {chapters.map(([title], i) => (
                  <Menu.Item
                    key={title}
                    onClick={(e) => jump(i, e.detail > 0)}
                    className="flex min-h-9 cursor-pointer items-center gap-3 rounded-md px-2 text-sm outline-none data-highlighted:bg-violet-100 dark:data-highlighted:bg-violet-500/20"
                    aria-current={i === active ? "location" : undefined}
                  >
                    <span className="text-xs text-[#75469b] tabular-nums dark:text-violet-300">
                      {chapterNumber(i)}
                    </span>
                    <span
                      className={
                        i === active
                          ? "font-semibold text-violet-900 dark:text-violet-200"
                          : ""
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
      </div>
      {showRail && (
        <div className="pointer-events-none absolute inset-y-0 left-[calc(50%-50cqw+0.25rem)] z-10 hidden @min-[44rem]:block">
          <nav
            aria-label="Case study progress"
            className="pointer-events-auto sticky top-[max(6.75rem,calc(50cqh-5.25rem))]"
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
                    window.matchMedia("(hover:hover) and (pointer:fine)")
                      .matches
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
                "pointer-events-none absolute -top-9 left-full z-10 grid w-64 gap-1 rounded-lg border border-ink/10 bg-(--color-surface) p-3 text-left text-sm shadow-menu " +
                (visible ? "opacity-100 " : "opacity-0 ") +
                (keyboard
                  ? ""
                  : "transition-opacity duration-150 ease-settle motion-safe:transition-[transform,opacity]")
              }
            >
              <span className="text-xs font-medium text-[#75469b] tabular-nums dark:text-violet-300">
                {chapterNumber(preview)} / {chapters.length}
              </span>
              <strong className="font-semibold">{chapters[preview][0]}</strong>
              <span className="line-clamp-3 text-xs/relaxed text-ink/70">
                {excerpts[chapters[preview][1]]}
              </span>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
