import { useEffect, useRef, type PointerEvent, type RefObject } from "react";
import { clamp } from "@/app/hooks/drag";

type SelectionProps = {
  area: RefObject<HTMLElement | null>;
  selected: number[];
  select: (indices: number[]) => void;
};

export function Selection({ area, selected, select }: SelectionProps) {
  const surface = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    pointer: number;
    bounds: DOMRect;
    targets: DOMRect[];
    x: number;
    y: number;
    initial: number[];
    additive: boolean;
    previous: number[];
  } | null>(null);

  useEffect(() => {
    function cancel() {
      const state = drag.current;
      if (!state) return;
      drag.current = null;
      select(state.initial);
      box.current?.removeAttribute("data-visible");
      surface.current?.releasePointerCapture(state.pointer);
    }
    function escape(event: KeyboardEvent) {
      if (
        event.key !== "Escape" ||
        (event.target instanceof Element &&
          event.target.closest('[role="menu"]'))
      )
        return;
      if (drag.current) {
        event.stopImmediatePropagation();
        cancel();
      } else if (!document.querySelector('[role="dialog"]:not([inert])'))
        select([]);
    }
    window.addEventListener("keydown", escape, true);
    window.addEventListener("blur", cancel);
    window.addEventListener("resize", cancel);
    return () => {
      window.removeEventListener("keydown", escape, true);
      window.removeEventListener("blur", cancel);
      window.removeEventListener("resize", cancel);
    };
  }, [select]);

  function start(event: PointerEvent<HTMLDivElement>) {
    if (
      !event.isPrimary ||
      event.button !== 0 ||
      event.pointerType === "touch" ||
      !area.current
    )
      return;
    const target = event.currentTarget;
    target.setPointerCapture(event.pointerId);
    const bounds = target.getBoundingClientRect();
    const additive = event.shiftKey || event.metaKey || event.ctrlKey;
    const previous = additive ? selected : [];
    drag.current = {
      pointer: event.pointerId,
      bounds,
      targets: Array.from(area.current.querySelectorAll("button"), (button) =>
        button.getBoundingClientRect(),
      ),
      x: event.clientX,
      y: event.clientY,
      initial: selected,
      additive,
      previous,
    };
    if (!additive) select([]);
  }
  function track(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    const rect = box.current;
    if (!state || state.pointer !== event.pointerId || !rect) return;
    const { bounds, x, y, initial, additive, previous } = state;
    const endX = bounds.left + clamp(event.clientX - bounds.left, bounds.width);
    const endY = bounds.top + clamp(event.clientY - bounds.top, bounds.height);
    const left = Math.min(x, endX),
      top = Math.min(y, endY);
    const width = Math.abs(x - endX),
      height = Math.abs(y - endY);
    const visible = Math.max(width, height) >= 3;
    rect.toggleAttribute("data-visible", visible);
    if (visible) {
      rect.style.transform = `translate3d(${left - bounds.left}px,${top - bounds.top}px,0)`;
      rect.style.width = width + "px";
      rect.style.height = height + "px";
    }
    const next: number[] = [];
    state.targets.forEach((target, index) => {
      if (
        (additive && initial.includes(index)) ||
        (visible &&
          target.left < left + width &&
          target.right > left &&
          target.top < top + height &&
          target.bottom > top)
      )
        next.push(index);
    });
    if (
      next.length !== previous.length ||
      next.some((index, i) => index !== previous[i])
    ) {
      state.previous = next;
      select(next);
    }
  }
  function finish(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state || state.pointer !== event.pointerId) return;
    if (event.type === "pointerup") track(event);
    else select(state.initial);
    drag.current = null;
    box.current?.removeAttribute("data-visible");
  }
  return (
    <div
      ref={surface}
      aria-hidden="true"
      className="absolute -inset-x-2.5 top-0 -bottom-2.5 hidden select-none desktop:block"
      onPointerDown={start}
      onPointerMove={track}
      onPointerUp={finish}
      onPointerCancel={finish}
      onLostPointerCapture={finish}
    >
      <div
        ref={box}
        className="pointer-events-none absolute top-0 left-0 rounded-md border border-blue-500/65 bg-blue-400/20 opacity-0 transition-opacity duration-100 ease-out data-visible:opacity-100 data-visible:duration-0 motion-reduce:transition-none"
      />
    </div>
  );
}
