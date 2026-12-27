import { useRef, type PointerEvent } from "react";

export type Point = { x: number; y: number };

export function clamp(n: number, max: number) {
  return Math.max(0, Math.min(n, max));
}

export function useDrag(drop: (point: Point) => void) {
  const drag = useRef<{
    id: number;
    target: HTMLElement;
    start: Point;
    origin: Point;
    limit: Point;
  } | null>(null);
  const moved = useRef(false);
  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const handle = event.currentTarget;
    const target = handle.closest<HTMLElement>("[data-movable]");
    const area = target?.parentElement;
    if (!target || !area) return;
    moved.current = false;
    handle.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId,
      target,
      start: { x: event.clientX, y: event.clientY },
      origin: { x: target.offsetLeft, y: target.offsetTop },
      limit: {
        x: area.clientWidth - target.offsetWidth,
        y: area.clientHeight - target.offsetHeight,
      },
    };
  }
  function update(event: PointerEvent<HTMLElement>) {
    const state = drag.current;
    if (!state || event.pointerId !== state.id) return;
    const { target, start, origin, limit } = state;
    const dx = event.clientX - start.x,
      dy = event.clientY - start.y;
    if (!moved.current && Math.hypot(dx, dy) < 5) return;
    moved.current = true;
    const x = clamp(origin.x + dx, limit.x),
      y = clamp(origin.y + dy, limit.y);
    target.dataset.dragging = "true";
    target.style.transform = `translate3d(${x - origin.x}px,${y - origin.y}px,0)`;
    return { x, y };
  }
  function cancel(event: PointerEvent<HTMLElement>) {
    const state = drag.current;
    if (!state || event.pointerId !== state.id) return;
    state.target.style.removeProperty("transform");
    delete state.target.dataset.dragging;
    drag.current = null;
  }
  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const end = update(event);
    cancel(event);
    if (end) drop(end);
  }
  return {
    moved,
    handlers: {
      onPointerDown,
      onPointerMove: update,
      onPointerUp,
      onLostPointerCapture: cancel,
      onPointerCancel: cancel,
    },
  };
}
