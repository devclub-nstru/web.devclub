import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useLayoutEffect, useRef, type ReactNode } from "react";

export function Slider({
  label,
  items,
  index,
  onChange,
}: {
  label: string;
  items: { name: string; content: ReactNode }[];
  index: number;
  onChange: (index: number) => void;
}) {
  const reduced = useReducedMotion();
  const pointer = useRef(false);
  const position = useSpring(index, {
    stiffness: 620,
    damping: 42,
    mass: 0.7,
    restDelta: 0.001,
  });
  const clipPath = useTransform(position, (value) => {
    const width = 100 / items.length;
    const start = Math.max(0, Math.min(items.length - 1, value)) * width;
    return `inset(0 ${100 - width - start}% 0 ${start}% round var(--radius-tool-inset))`;
  });
  useLayoutEffect(() => {
    if (reduced || !pointer.current) position.jump(index);
    else position.set(index);
    pointer.current = false;
  }, [index, position, reduced]);
  const row = "grid grid-cols-2";
  const item = "flex h-7 w-8 items-center justify-center";
  return (
    <div
      role="group"
      aria-label={label}
      className="shrink-0 rounded-tool border border-ink/15 bg-(--color-surface) p-px shadow-sm dark:border-black/35"
    >
      <div className={"relative " + row}>
        {items.map(({ name, content }, i) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={i === index}
            className={
              item +
              " rounded-tool-inset text-ink/75 hover:bg-violet-50 focus-visible:outline-offset-1 dark:hover:bg-violet-500/18"
            }
            onClick={(event) => {
              pointer.current = i !== index && event.detail > 0;
              onChange(i);
            }}
            onKeyDown={(event) => {
              const offset =
                event.key === "ArrowLeft"
                  ? -1
                  : event.key === "ArrowRight"
                    ? 1
                    : 0;
              if (!offset && event.key !== "Home" && event.key !== "End")
                return;
              event.preventDefault();
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? items.length - 1
                    : (i + offset + items.length) % items.length;
              pointer.current = false;
              onChange(next);
              event.currentTarget.parentElement
                ?.querySelectorAll("button")
                [next]?.focus({ preventScroll: true });
            }}
          >
            {content}
          </button>
        ))}
        <motion.div
          aria-hidden="true"
          data-slider=""
          style={{ clipPath }}
          className={
            "pointer-events-none absolute inset-0 " +
            row +
            " bg-violet-100 text-violet-900 dark:bg-violet-500/25 dark:text-violet-100"
          }
        >
          {items.map(({ name, content }) => (
            <span key={name} className={item}>
              {content}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
