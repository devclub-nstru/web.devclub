import { useSite } from "@/app/context/site";
import {
  animate,
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { Clock, Monitor, Palette, Search, Wallpaper } from "lucide-react";
import { useDesktop } from "@/app/context/desktop-state";
import { defaults } from "@/app/hooks/preferences";
import { wallpapers } from "@/app/lib/wallpaper";
import {
  Appearance,
  Background,
  DesktopOptions,
  ClockOptions,
  Preview,
} from "./settings-controls";

const navSpring = {
  type: "spring",
  stiffness: 520,
  damping: 38,
  mass: 0.78,
  restDelta: 0.5,
  restSpeed: 10,
} as const;

const contentSpring = {
  type: "spring",
  stiffness: 480,
  damping: 36,
  mass: 0.75,
} as const;

const pages = [
  {
    name: "Appearance",
    icon: Palette,
    tint: "bg-violet-200",
    terms:
      "theme color light dark auto mint rose lilac citrus solid transparency",
    Content: Appearance,
  },
  {
    name: "Wallpaper",
    icon: Wallpaper,
    tint: "bg-sky-200",
    terms:
      "background image link upload photo blur brightness fit stretch fill campus alpine sunset orbit",
    Content: Background,
  },
  {
    name: "Desktop & Dock",
    icon: Monitor,
    tint: "bg-emerald-200",
    terms:
      "shortcuts icon size labels magnify window title double click minimize maximize alignment",
    Content: DesktopOptions,
  },
  {
    name: "Menu Bar",
    icon: Clock,
    tint: "bg-orange-200",
    terms: "clock date time 24 hour seconds",
    Content: ClockOptions,
  },
];
export function Settings() {
  const { copy } = useSite();

  const { update, temporary, chooseWallpaper } = useDesktop();
  const [confirm, setConfirm] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const [navState, setNavState] = useState({
    page: pages[0],
    direction: 0,
  });
  const [query, setQuery] = useState("");
  const reduced = !!useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const animateNav = useRef(false);
  const hasShown = useRef(false);
  const wasHidden = useRef(false);

  const indicatorX = useSpring(0, navSpring);
  const indicatorY = useSpring(0, navSpring);
  const indicatorWidth = useSpring(0, navSpring);
  const indicatorHeight = useSpring(0, navSpring);
  const indicatorOpacity = useMotionValue(0);

  const current = navState.page;
  const matches = pages.filter((page) =>
    (page.name + " " + page.terms)
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );

  function select(page: typeof current) {
    const prevIndex = pages.indexOf(current);
    const nextIndex = pages.indexOf(page);
    const nextDirection = page === current ? 0 : nextIndex > prevIndex ? 1 : -1;
    animateNav.current = page !== current;
    setConfirm(false);
    setNavState({ page, direction: nextDirection });
    setQuery("");
  }

  useLayoutEffect(() => {
    const root = listRef.current;
    const row = root?.querySelector<HTMLButtonElement>('[aria-current="page"]');
    if (!root || !row) {
      wasHidden.current = true;
      animateNav.current = false;
      if (reduced) {
        indicatorOpacity.jump(0);
      } else {
        animate(indicatorOpacity, 0, { duration: 0.12, ease: "easeOut" });
      }
      return;
    }

    let left = row.offsetLeft;
    let top = row.offsetTop;
    let width = row.offsetWidth;
    let height = row.offsetHeight;

    const shouldAnimate =
      hasShown.current && !wasHidden.current && animateNav.current && !reduced;

    if (shouldAnimate) {
      indicatorX.set(left);
      indicatorY.set(top);
      indicatorWidth.set(width);
      indicatorHeight.set(height);
    } else {
      indicatorX.jump(left);
      indicatorY.jump(top);
      indicatorWidth.jump(width);
      indicatorHeight.jump(height);
    }

    if (!hasShown.current || reduced) {
      indicatorOpacity.jump(1);
    } else {
      animate(indicatorOpacity, 1, { duration: 0.14, ease: "easeOut" });
    }

    hasShown.current = true;
    wasHidden.current = false;
    animateNav.current = false;

    const observer = new ResizeObserver(() => {
      if (
        row.offsetLeft !== left ||
        row.offsetTop !== top ||
        row.offsetWidth !== width ||
        row.offsetHeight !== height
      ) {
        left = row.offsetLeft;
        top = row.offsetTop;
        width = row.offsetWidth;
        height = row.offsetHeight;
        indicatorX.jump(left);
        indicatorY.jump(top);
        indicatorWidth.jump(width);
        indicatorHeight.jump(height);
      }
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, [
    current.name,
    matches.length,
    reduced,
    indicatorX,
    indicatorY,
    indicatorWidth,
    indicatorHeight,
    indicatorOpacity,
  ]);

  const { Content } = current;
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-full flex-col @2xl:h-full @2xl:flex-row">
        <nav
          aria-label="Settings categories"
          className="shrink-0 space-y-3 border-b border-ink/10 bg-ink/4 p-3 @2xl:w-54 @2xl:overflow-y-auto @2xl:border-e @2xl:border-b-0 @2xl:pt-5 dark:border-black/30"
        >
          <label className="flex h-10 items-center gap-2 rounded-lg border border-ink/15 bg-(--color-surface) px-2 focus-within:ring-2 dark:border-black/35">
            <Search className="size-4 shrink-0" />
            <input
              type="search"
              aria-label="Search settings"
              placeholder={copy["settings"]["Search settings"]}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && matches[0]) select(matches[0]);
                if (event.key === "Escape" && query) {
                  event.preventDefault();
                  setQuery("");
                }
              }}
              className="min-w-0 flex-1 text-base outline-none"
            />
          </label>
          <div
            ref={listRef}
            className="relative grid grid-cols-2 gap-1 @2xl:grid-cols-1"
          >
            <motion.span
              aria-hidden="true"
              data-settings-indicator=""
              style={{
                x: indicatorX,
                y: indicatorY,
                width: indicatorWidth,
                height: indicatorHeight,
                opacity: indicatorOpacity,
              }}
              className="pointer-events-none absolute top-0 left-0 rounded-lg bg-tangerine shadow-xs"
            />
            {matches.map((page) => (
              <button
                key={page.name}
                aria-current={page === current ? "page" : undefined}
                className="group relative flex min-h-11 items-center gap-1 rounded-lg px-1 text-start text-[13px] font-medium transition-colors duration-150 ease-out hover:bg-ink/6 aria-[current=page]:text-ink aria-[current=page]:hover:bg-transparent motion-safe:active:not-focus-visible:scale-97 @xs:gap-2 @xs:px-2 @xs:text-sm dark:aria-[current=page]:text-paper"
                onClick={() => select(page)}
              >
                <span
                  className={
                    "grid size-6 shrink-0 place-items-center rounded-md text-ink transition-transform duration-150 ease-out group-hover:scale-105 group-aria-[current=page]:scale-105 dark:text-paper " +
                    page.tint
                  }
                >
                  <page.icon className="size-4" />
                </span>
                {page.name}
              </button>
            ))}
            {!matches.length && (
              <p role="status" className="col-span-full px-2 py-3 text-sm">
                {copy["settings"]["No matching settings"]}
              </p>
            )}
          </div>
        </nav>
        <div className="@container min-w-0 flex-1 @2xl:overflow-y-auto @2xl:overscroll-contain">
          <motion.div
            key={current.name}
            initial={
              reduced || navState.direction === 0
                ? false
                : { opacity: 0, y: navState.direction * 8 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={reduced ? { duration: 0 } : contentSpring}
            className="space-y-4 p-4 @2xl:p-6"
          >
            <h3 className="text-xl font-semibold tracking-tight">
              {current.name}
            </h3>
            {(Content === Appearance || Content === Background) && <Preview />}
            <Content key={resetVersion} />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-3 dark:border-black/30">
              <p role="status" className="text-xs text-ink/75">
                {temporary
                  ? "Storage unavailable. Unsaved changes last until reload."
                  : "Saved automatically in this browser."}
              </p>
              {confirm && (
                <p className="w-full text-sm">
                  {copy["settings"]["Reset all four sections and remove"]}
                </p>
              )}
              {confirm && (
                <button
                  className="min-h-10 px-3 text-sm"
                  onClick={() => setConfirm(false)}
                >
                  {copy["settings"]["Cancel"]}
                </button>
              )}
              <button
                className="min-h-10 rounded-lg border border-ink/15 bg-(--color-surface) px-3 text-sm font-medium hover:bg-ink/5 motion-safe:active:not-focus-visible:scale-97 dark:border-black/35"
                onClick={() => {
                  if (!confirm) {
                    setConfirm(true);
                    return;
                  }
                  setConfirm(false);
                  setResetVersion((value) => value + 1);
                  update(defaults);
                  chooseWallpaper(wallpapers.Campus);
                }}
              >
                {confirm ? "Confirm reset" : "Reset settings"}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}
