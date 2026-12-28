import { useRef, type PointerEvent } from "react";

export type Point = { x: number; y: number };

export function clamp(n: number, max: number) {
  return Math.max(0, Math.min(n, max));
}

export type DropZone = {
  hover: (x: number, y: number) => boolean;
  clear: () => void;
  drop: () => void;
};
export function useDrag(
  drop: (point: Point) => void,
  zone?: (area: HTMLElement, targets: HTMLElement[]) => DropZone | undefined,
) {
  const drag = useRef<{
    zone?: DropZone;
    id: number;
    targets: HTMLElement[];
    minimum: Point;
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
    const targets = target.matches("[data-selected]")
      ? Array.from(area.querySelectorAll<HTMLElement>("[data-selected]"))
      : [target];
    const left = Math.min(...targets.map((node) => node.offsetLeft));
    const right = Math.max(
      ...targets.map((node) => node.offsetLeft + node.offsetWidth),
    );
    const top = Math.min(...targets.map((node) => node.offsetTop));
    const bottom = Math.max(
      ...targets.map((node) => node.offsetTop + node.offsetHeight),
    );
    drag.current = {
      zone: zone?.(area, targets),
      id: event.pointerId,
      targets,
      minimum: { x: target.offsetLeft - left, y: target.offsetTop - top },
      start: { x: event.clientX, y: event.clientY },
      origin: { x: target.offsetLeft, y: target.offsetTop },
      limit: {
        x: area.clientWidth - right + target.offsetLeft,
        y: area.clientHeight - bottom + target.offsetTop,
      },
    };
  }
  function update(event: PointerEvent<HTMLElement>) {
    const state = drag.current;
    if (!state || event.pointerId !== state.id) return;
    const { targets, start, origin, limit, minimum } = state;
    const dx = event.clientX - start.x,
      dy = event.clientY - start.y;
    if (!moved.current && Math.hypot(dx, dy) < 5) return;
    moved.current = true;
    const x = Math.max(minimum.x, clamp(origin.x + dx, limit.x)),
      y = Math.max(minimum.y, clamp(origin.y + dy, limit.y));
    for (const target of targets) {
      target.dataset.dragging = "true";
      target.style.transform = `translate3d(${x - origin.x}px,${y - origin.y}px,0)`;
    }
    return {
      point: { x, y },
      zone: state.zone?.hover(event.clientX, event.clientY)
        ? state.zone
        : undefined,
    };
  }
  function cancel(event: PointerEvent<HTMLElement>) {
    const state = drag.current;
    if (!state || event.pointerId !== state.id) return;
    state.zone?.clear();
    for (const target of state.targets) {
      target.style.removeProperty("transform");
      delete target.dataset.dragging;
    }
    drag.current = null;
  }
  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const end = update(event);
    end?.zone?.drop();
    cancel(event);
    if (end && !end.zone) drop(end.point);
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
