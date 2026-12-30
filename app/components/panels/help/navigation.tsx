import { motion, useSpring } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import {
  BookOpen,
  Saved,
  CalendarDays,
  CodeXml,
  Compass,
  GitBranch,
  GraduationCap,
  House,
  IdCard,
  MessagesSquare,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  Rocket,
  Trophy,
  type DoodleIcon,
} from "@/app/components/ui/doodles";
import { questions } from "@/app/data/faq";
import { isTopic, type Section } from "@/app/lib/help";
import { ToolFilter } from "../../window/tool-filter";

export const sectionSpring = {
  type: "spring",
  stiffness: 580,
  damping: 42,
  mass: 0.76,
  restDelta: 0.01,
  restSpeed: 0.25,
} as const;

const icons: Record<Section, DoodleIcon> = {
  Overview: House,
  "Find my answer": Compass,
  "Getting started": Rocket,
  Membership: IdCard,
  Projects: CodeXml,
  "Open source": GitBranch,
  Events: CalendarDays,
  Learning: GraduationCap,
  Opportunities: Trophy,
  Community: MessagesSquare,
  "DevClub OS": Monitor,
  Saved,
  Dictionary: BookOpen,
};
const options = Object.entries(icons)
  .map(([name, icon]) => ({ name, icon }))
  .filter((item): item is { name: Section; icon: DoodleIcon } =>
    Object.hasOwn(icons, item.name),
  );

type NavProps = {
  section: Section;
  choose: (section: Section, pointer?: boolean) => void;
  unlocked: boolean;
};
export function MobileSections({ section, choose, unlocked }: NavProps) {
  return (
    <div className="@3xl:hidden">
      <ToolFilter
        label="Browse help topics"
        value={section}
        options={options.filter((x) => unlocked || x.name !== "Dictionary")}
        onChange={choose}
      />
    </div>
  );
}
export function Sidebar({
  section,
  choose,
  unlocked,
  saved,
  animate,
}: NavProps & { saved: number; animate: boolean }) {
  const [small, setSmall] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const indicator = useSpring(0, {
    ...sectionSpring,
    restDelta: 0.5,
    restSpeed: 12,
  });
  useLayoutEffect(() => {
    const root = list.current;
    const row = root?.querySelector<HTMLButtonElement>('[aria-current="page"]');
    if (!row || !root) return;
    let top = row.offsetTop;
    if (animate) indicator.set(top);
    else indicator.jump(top);
    const observer = new ResizeObserver(() => {
      if (row.offsetTop !== top) {
        top = row.offsetTop;
        indicator.jump(top);
      }
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, [section, animate, indicator, small]);
  const Toggle = small ? PanelLeftOpen : PanelLeftClose;
  return (
    <nav
      aria-label="Help topics"
      className={
        "hidden h-full shrink-0 overflow-y-auto overscroll-contain border-r border-ink/10 bg-ink/[.018] p-2 @3xl:block " +
        (small ? "w-15" : "w-52 @5xl:w-57")
      }
    >
      <div
        className={
          "mb-1 flex h-9 items-center text-xs font-semibold tracking-wider text-ink/60 " +
          (small ? "justify-center" : "justify-between pl-2")
        }
      >
        {!small && "EXPLORE"}
        <button
          onClick={() => setSmall(!small)}
          className="grid size-9 place-items-center rounded-lg transition-colors hover:bg-ink/5 motion-safe:active:not-focus-visible:scale-95"
          aria-label={small ? "Expand sidebar" : "Collapse sidebar"}
        >
          <Toggle size={20} />
        </button>
      </div>
      <div ref={list} className="relative grid gap-0.5">
        <motion.span
          aria-hidden="true"
          style={{ y: indicator }}
          className="pointer-events-none absolute inset-x-0 top-0 h-9 rounded-lg border border-sky-800/10 bg-sky-100"
        />
        {options.map(({ name, icon: Icon }) => {
          if (name === "Dictionary" && !unlocked) return null;
          const active = section === name;
          const count =
            name === "Saved"
              ? saved
              : isTopic(name)
                ? questions.filter((q) => q.topic === name).length
                : null;
          return (
            <div key={name}>
              {name === "Saved" && (
                <div className="mx-2 my-2 border-t border-ink/10" />
              )}
              <button
                title={small ? name : undefined}
                aria-label={name}
                aria-current={active ? "page" : undefined}
                onClick={(e) => choose(name, e.detail > 0)}
                className={
                  "relative flex h-9 w-full items-center rounded-lg text-left text-sm font-medium text-ink/80 transition-colors duration-150 hover:bg-ink/5 aria-current:text-sky-900 aria-current:hover:bg-transparent " +
                  (small ? "justify-center" : "gap-2.5 px-2")
                }
              >
                <Icon size={22} className="shrink-0" />
                {!small && (
                  <>
                    {name}
                    {count !== null && (
                      <span className="ml-auto text-xs text-ink/60 tabular-nums">
                        {count}
                      </span>
                    )}
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
