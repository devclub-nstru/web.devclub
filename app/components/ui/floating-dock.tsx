"use client";

import { useDesktop } from "@/app/context/desktop-state";
import { cn } from "@/app/lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useIsPresent,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState, type ReactNode } from "react";

export type FloatingDockItem = {
  id?: string;
  title: string;
  ariaLabel?: string;
  icon: ReactNode;
  onClick?: () => void;
  href?: string;
};

const dockSpring = {
  type: "spring",
  mass: 0.75,
  stiffness: 540,
  damping: 37,
} as const;
const hoverSpring = { mass: 0.55, stiffness: 570, damping: 33 };
export function FloatingDock({
  items,
  ariaLabel = "Minimized windows",
  className,
}: {
  items: FloatingDockItem[];
  ariaLabel?: string;
  className?: string;
}) {
  const { preferences } = useDesktop();
  const mouseX = useMotionValue(Infinity);
  const reduced = useReducedMotion();

  const present = useIsPresent();
  const transition = reduced ? { duration: 0.1 } : dockSpring;
  return (
    <motion.nav
      aria-label={ariaLabel}
      inert={!present}
      initial={{ opacity: 0, y: reduced ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{
        opacity: 0,
        y: reduced ? 0 : 9,
        transition: { duration: 0.15, ease: "easeOut" },
      }}
      transition={{ ...transition, opacity: { duration: 0.12 } }}
      onMouseMove={(event) => {
        if (
          preferences.magnify &&
          !reduced &&
          matchMedia("(hover: hover) and (pointer: fine)").matches
        )
          mouseX.set(event.clientX);
      }}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "pointer-events-auto relative isolate flex h-14 max-w-full items-center gap-1 px-2 sm:gap-2.5",
        className,
      )}
    >
      <motion.div
        aria-hidden="true"
        data-solid={preferences.solid || undefined}
        layout={!reduced}
        transition={transition}
        className="pointer-events-none absolute inset-0 -z-10 rounded-2xl border border-white/55 bg-paper/95 shadow-menu data-solid:bg-paper dark:border-black/45"
      />
      <AnimatePresence initial={false} mode="popLayout">
        {items.map((item) => (
          <motion.div
            key={item.id ?? item.title}
            layout={reduced ? false : "position"}
            initial={{ opacity: 0, y: reduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: reduced ? 0 : -7,
              transition: { duration: 0.14, ease: "easeOut" },
            }}
            transition={transition}
            className="relative aspect-square w-11 min-w-0 focus-within:z-10 hover:z-10"
          >
            <DockItem mouseX={mouseX} item={item} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.nav>
  );
}

function DockItem({
  mouseX,
  item,
}: {
  mouseX: MotionValue<number>;
  item: FloatingDockItem;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (value) => {
    const node = item.href ? anchorRef.current : ref.current;
    const bounds = node?.parentElement?.getBoundingClientRect();
    return bounds ? value - bounds.left - bounds.width / 2 : Infinity;
  });
  const present = useIsPresent();
  const magnification = useTransform(distance, [-108, 0, 108], [1, 1.42, 1]);
  const push = useTransform(
    distance,
    [-160, -55, 0, 55, 160],
    [0, 12, 0, -12, 0],
  );
  const scale = useSpring(magnification, hoverSpring);
  const x = useSpring(push, hoverSpring);
  const tipY = useTransform(scale, (value) => -(value - 1) * 44);
  const { preferences } = useDesktop();
  const style = reduced || !preferences.magnify ? undefined : { scale, x };
  const tipStyle = reduced || !preferences.magnify ? undefined : { x, y: tipY };
  const icon = (
    <span className="flex size-3/5 items-center justify-center [&>svg]:size-full">
      {item.icon}
    </span>
  );

  const tooltip = (
    <AnimatePresence>
      {hovered && present && (
        <motion.span
          role="tooltip"
          style={tipStyle}
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-36 -translate-x-1/2 rounded-lg border border-ink/20 bg-paper px-2 py-0.5 text-[11px] leading-tight font-medium wrap-anywhere text-ink shadow-[0_4px_14px_-4px_rgba(27,33,25,0.18),0_1px_4px_-1px_rgba(27,33,25,0.08)] dark:border-black/45"
        >
          {item.title}
          <span
            aria-hidden="true"
            className="absolute bottom-[-3.5px] left-1/2 size-1.5 -translate-x-1/2 rotate-45 border-r border-b border-ink/20 bg-paper dark:border-black/45"
          />
        </motion.span>
      )}
    </AnimatePresence>
  );

  const sharedClassName =
    "relative flex size-full origin-bottom items-center justify-center rounded-xl border border-ink/10 bg-(--color-surface)/95 text-ink shadow-[0_1px_2px_rgba(27,33,25,0.06)] transition-[background-color,border-color,box-shadow] duration-150 ease-out hover:border-ink/18 hover:bg-(--color-surface) hover:shadow-sm focus-visible:outline-offset-2 active:bg-(--color-muted) dark:border-black/35 dark:hover:border-black/50";

  if (item.href) {
    return (
      <>
        {tooltip}
        <motion.a
          ref={anchorRef}
          id={item.id}
          href={item.href}
          aria-label={item.ariaLabel ?? item.title}
          inert={!present}
          style={style}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) setHovered(true);
          }}
          onBlur={() => setHovered(false)}
          className={sharedClassName}
        >
          {icon}
        </motion.a>
      </>
    );
  }

  return (
    <>
      {tooltip}
      <motion.button
        ref={ref}
        id={item.id}
        type="button"
        aria-label={item.ariaLabel ?? item.title}
        inert={!present}
        style={style}
        onClick={() => {
          setHovered(false);
          item.onClick?.();
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onPointerDown={() => setHovered(false)}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) setHovered(true);
        }}
        onBlur={() => setHovered(false)}
        className={sharedClassName}
      >
        {icon}
      </motion.button>
    </>
  );
}
