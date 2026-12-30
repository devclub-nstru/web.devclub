import { useLayoutEffect, useRef, type ReactNode } from "react";

export function MenuSurface({ children }: { children: ReactNode }) {
  const surface = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const height = useRef(0);
  const motion = useRef<Animation[]>([]);
  useLayoutEffect(() => {
    const element = surface.current;
    const viewport = content.current;
    if (!element || !viewport) return;
    const next = element.offsetHeight;
    if (!next || next === height.current) return;
    const transform = getComputedStyle(element).transform;
    const scale =
      transform === "none" ? 1 : new DOMMatrixReadOnly(transform).m22;
    const previous = height.current * scale;
    height.current = next;
    motion.current.forEach((animation) => animation.cancel());
    if (
      !previous ||
      !element.closest("[data-sliding]") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timing = {
      duration: 225,
      easing: getComputedStyle(element).getPropertyValue("--ease-settle"),
    };
    motion.current = [
      element.animate(
        [
          { transform: `scaleY(${previous / next})` },
          { transform: "scaleY(1)" },
        ],
        timing,
      ),
      viewport.animate(
        [
          {
            clipPath: `inset(0 0 ${Math.max(0, next - previous)}px 0 round 5px)`,
          },
          { clipPath: "inset(0 0 0px 0 round 5px)" },
        ],
        timing,
      ),
    ];
  });
  return (
    <>
      <div
        ref={surface}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px -z-10 origin-top rounded-md border border-ink/10 bg-paper shadow-menu dark:border-black/45"
      />
      <div ref={content} className="relative overflow-clip rounded-md">
        {children}
      </div>
    </>
  );
}
