import { useSite } from "@/app/context/site";
import { motion, useReducedMotion, useSpring } from "motion/react";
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

const sidebarSpring = {
  type: "spring",
  stiffness: 520,
  damping: 38,
  mass: 0.78,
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
  const { copy, questions } = useSite();

  const [small, setSmall] = useState(false);
  const [expandedWidth, setExpandedWidth] = useState(208);
  const navRef = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const reduced = !!useReducedMotion();
  const indicator = useSpring(0, {
    ...sectionSpring,
    restDelta: 0.5,
    restSpeed: 12,
  });

  useLayoutEffect(() => {
    const parent = navRef.current?.parentElement;
    if (!parent) return;
    const syncWidth = () =>
      setExpandedWidth(parent.clientWidth >= 1024 ? 228 : 208);
    syncWidth();
    const observer = new ResizeObserver(syncWidth);
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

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
    <motion.nav
      ref={navRef}
      aria-label="Help topics"
      initial={false}
      animate={{ width: small ? 60 : expandedWidth }}
      transition={reduced ? { duration: 0.08 } : sidebarSpring}
      className="hidden h-full shrink-0 overflow-x-hidden overflow-y-auto overscroll-contain border-r border-ink/10 bg-ink/[.018] p-2 @3xl:block"
    >
      <div className="mb-1 flex h-9 items-center overflow-hidden text-xs font-semibold tracking-wider text-ink/60">
        <motion.span
          initial={false}
          animate={{
            opacity: small ? 0 : 1,
            x: small ? -6 : 0,
            maxWidth: small ? 0 : 160,
            paddingLeft: small ? 0 : 10,
          }}
          transition={
            reduced
              ? { duration: 0.06 }
              : { duration: 0.18, ease: [0.23, 1, 0.32, 1] }
          }
          className="overflow-hidden whitespace-nowrap"
        >
          {copy["navigation"]["EXPLORE"]}
        </motion.span>
        <motion.button
          onClick={() => setSmall(!small)}
          initial={false}
          animate={{ marginRight: small ? 3.5 : 0 }}
          whileTap={reduced ? undefined : { scale: 0.92 }}
          transition={reduced ? { duration: 0.06 } : sidebarSpring}
          className="ml-auto grid size-9 shrink-0 place-items-center rounded-lg transition-colors hover:bg-ink/5"
          aria-label={small ? "Expand sidebar" : "Collapse sidebar"}
        >
          <Toggle size={20} />
        </motion.button>
      </div>
      <div ref={list} className="relative grid gap-0.5">
        <motion.span
          aria-hidden="true"
          style={{ y: indicator }}
          className="pointer-events-none absolute inset-x-0 top-0 h-9 rounded-lg border border-sky-800/10 bg-sky-100 dark:border-sky-400/20 dark:bg-sky-500/20"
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
                className="relative flex h-9 w-full items-center gap-2.5 overflow-hidden rounded-lg pr-2.5 pl-[10.5px] text-left text-sm font-medium text-ink/80 transition-colors duration-150 hover:bg-ink/5 aria-current:text-sky-900 aria-current:hover:bg-transparent motion-safe:active:not-focus-visible:scale-[0.98] dark:aria-current:text-sky-200"
              >
                <Icon size={22} className="shrink-0" />
                <motion.span
                  initial={false}
                  inert={small || undefined}
                  animate={{
                    opacity: small ? 0 : 1,
                    x: small ? -6 : 0,
                  }}
                  transition={
                    reduced
                      ? { duration: 0.06 }
                      : { duration: 0.16, ease: [0.23, 1, 0.32, 1] }
                  }
                  className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden whitespace-nowrap"
                >
                  <span className="truncate">{name}</span>
                  {count !== null && (
                    <span className="ml-auto shrink-0 text-xs text-ink/60 tabular-nums">
                      {count}
                    </span>
                  )}
                </motion.span>
              </button>
            </div>
          );
        })}
      </div>
    </motion.nav>
  );
}
