import type { PointerEvent } from "react";
import { clamp } from "@/app/hooks/drag";

const handles = {
  n: "inset-x-3 -top-1 h-2 cursor-n-resize",
  s: "inset-x-3 -bottom-1 h-2 cursor-s-resize",
  w: "inset-y-3 -left-1 w-2 cursor-w-resize",
  e: "inset-y-3 -right-1 w-2 cursor-e-resize",
  nw: "-top-1 -left-1 size-4 cursor-nw-resize",
  ne: "-top-1 -right-1 size-4 cursor-ne-resize",
  sw: "-bottom-1 -left-1 size-4 cursor-sw-resize",
  se: "-bottom-1 -right-1 size-4 cursor-se-resize",
};

function beginResize(event: PointerEvent<HTMLSpanElement>, direction: string) {
  if (!event.isPrimary || event.button !== 0) return;
  const handle = event.currentTarget;
  const frame = handle.parentElement;
  const area = frame?.parentElement;
  if (!frame || !area) return;
  event.preventDefault();
  handle.setPointerCapture(event.pointerId);
  const bounds = area.getBoundingClientRect();
  const rect = frame.getBoundingClientRect();
  const { width, height } = rect;
  const x = rect.left - bounds.left,
    y = rect.top - bounds.top;
  const maxWidth = bounds.width,
    maxHeight = bounds.height;
  const minWidth = Math.min(300, maxWidth),
    minHeight = Math.min(180, maxHeight);
  const resize = (move: globalThis.PointerEvent) => {
    if (move.pointerId !== event.pointerId) return;
    const dx = Math.round(move.clientX - event.clientX),
      dy = Math.round(move.clientY - event.clientY);
    const left = direction.includes("w")
      ? clamp(x + dx, x + width - minWidth)
      : x;
    const top = direction.includes("n")
      ? clamp(y + dy, y + height - minHeight)
      : y;
    const right = direction.includes("e")
      ? x + minWidth + clamp(width + dx - minWidth, maxWidth - x - minWidth)
      : x + width;
    const bottom = direction.includes("s")
      ? y +
        minHeight +
        clamp(height + dy - minHeight, maxHeight - y - minHeight)
      : y + height;
    frame.style.setProperty("--x", left + "px");
    frame.style.setProperty("--y", top + "px");
    frame.style.setProperty("--w", right - left + "px");
    frame.style.setProperty("--h", bottom - top + "px");
  };
  handle.addEventListener("pointermove", resize);
  handle.addEventListener(
    "lostpointercapture",
    () => handle.removeEventListener("pointermove", resize),
    { once: true },
  );
}

export function ResizeHandles() {
  return Object.entries(handles).map(([direction, classes]) => (
    <span
      key={direction}
      aria-hidden="true"
      data-edge={direction}
      onPointerDown={(event) => beginResize(event, direction)}
      className={"absolute touch-none select-none " + classes}
    />
  ));
}
