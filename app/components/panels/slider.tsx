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
  small = false,
}: {
  label: string;
  items: { name: string; content: ReactNode }[];
  index: number;
  onChange: (index: number) => void;
  small?: boolean;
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
    return `inset(0 ${100 - width - start}% 0 ${start}% round 5px)`;
  });
  useLayoutEffect(() => {
    if (reduced || !pointer.current) position.jump(index);
    else position.set(index);
    pointer.current = false;
  }, [index, position, reduced]);
  const row = small
    ? "grid grid-cols-2"
    : items.length === 3
      ? "grid grid-cols-3"
      : "grid grid-cols-5";
  const item =
    "flex min-w-0 items-center justify-center gap-1.5 font-medium " +
    (small
      ? "size-8"
      : "min-h-9 text-[11px] @min-[21rem]:text-xs @min-[30rem]:text-sm");
  return (
    <div
      role="group"
      aria-label={label}
      className={
        "rounded-lg border border-ink/15 bg-white p-[3px] shadow-sm " +
        (small
          ? "shrink-0"
          : "w-full min-w-0 @min-[42rem]:max-w-[34rem] @min-[42rem]:flex-1")
      }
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
              " rounded-md text-ink/75 hover:bg-violet-50 focus-visible:outline-offset-1"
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
            (small
              ? " bg-violet-100 text-violet-900"
              : " bg-[#8050a3] text-white")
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
