import { useEffect, useRef, useState } from "react";
import { left, shortcuts } from "./content";
import { Icon, type Shortcut } from "./icons";
import { clamp, useDrag, type Point } from "./drag";
import { useTooltip } from "./tooltip";

type Cell = { column: number; row: number };
const rowSpacing = 96;
const initial = shortcuts.map((_, index) => ({
  column: index < left.length ? 0 : 9,
  row: index < left.length ? index : index - left.length,
}));
const arrows: Record<string, Point> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

function DesktopIcon({
  item,
  cell,
  move,
  open,
}: {
  item: Shortcut;
  cell: Cell;
  move: (next: Cell) => void;
  open: () => void;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const { triggerProps, portal } = useTooltip<HTMLButtonElement>({
    label: `Open ${item}`,
    placement: "top",
    anchorRef: button,
  });
  const { handlers, moved } = useDrag(({ x, y }) => {
    const element = button.current;
    const area = element?.parentElement;
    if (!element || !area) return;
    const step = (area.clientWidth - element.offsetWidth) / 9;
    const rowHeight = Math.min(rowSpacing, area.clientHeight / 5);
    const column = Math.round(x / step);
    const row = clamp(
      Math.round(y / rowHeight),
      Math.floor((area.clientHeight - element.offsetHeight) / rowHeight),
    );
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.animate(
        [
          {
            transform: `translate(${x - column * step}px,${y - row * rowHeight}px)`,
          },
          { transform: "translate(0,0)" },
        ],
        {
          duration: 150,
          easing: getComputedStyle(element).getPropertyValue("--ease-out"),
        },
      );
    }
    move({ column, row });
  });
  const describedBy = ["shortcut-help", triggerProps["aria-describedby"]]
    .filter(Boolean)
    .join(" ");
  return (
    <>
      <button
        {...handlers}
        ref={button}
        data-movable=""
        aria-describedby={describedBy}
        onPointerEnter={triggerProps.onPointerEnter}
        onPointerLeave={triggerProps.onPointerLeave}
        onPointerDown={(event) => {
          triggerProps.onPointerDown();
          handlers.onPointerDown(event);
        }}
        onFocus={triggerProps.onFocus}
        onBlur={triggerProps.onBlur}
        onClick={(event) => {
          if (!event.detail || !moved.current) open();
        }}
        onKeyDown={(event) => {
          const delta = arrows[event.key];
          const area = event.currentTarget.parentElement;
          if (!delta || !area) return;
          event.preventDefault();
          const lastRow = Math.floor(
            (area.clientHeight - event.currentTarget.offsetHeight) /
              Math.min(rowSpacing, area.clientHeight / 5),
          );
          move({
            column: clamp(cell.column + delta.x, 9),
            row: clamp(cell.row + delta.y, lastRow),
          });
        }}
        style={{
          left: `calc((100% - 6rem) * ${cell.column / 9})`,
          top: `min(${cell.row * rowSpacing}px, ${cell.row * 20}%)`,
        }}
        className="absolute flex h-20 w-24 touch-none flex-col items-center justify-center gap-1 rounded-xl text-[13px] leading-5 font-medium text-white transition-[background-color,scale] duration-150 ease-out text-shadow-[0_1px_3px_#203318,0_0_4px_#203318] hover:bg-white/15 active:bg-black/10 data-dragging:z-10 data-dragging:cursor-grabbing data-dragging:bg-white/20 motion-safe:active:not-focus-visible:scale-97"
      >
        <Icon name={item} />
        {item}
      </button>
      {portal}
    </>
  );
}

export function Shortcuts({ open }: { open: (item: Shortcut) => void }) {
  const [cells, setCells] = useState(initial);
  const area = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = area.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      if (!element.clientHeight) return;
      const height = element.querySelector("button")?.offsetHeight;
      if (!height) return;
      const last = Math.floor(
        (element.clientHeight - height) /
          Math.min(rowSpacing, element.clientHeight / 5),
      );
      setCells((previous) => {
        if (previous.every((cell) => cell.row <= last)) return previous;
        const next = previous.slice();
        for (const [index, cell] of previous.entries()) {
          if (cell.row <= last) continue;
          const free = initial.find(
            (slot) =>
              !next.some(
                (other) =>
                  other.row === slot.row && other.column === slot.column,
              ),
          );
          if (free) next[index] = free;
        }
        return next;
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  function move(index: number, next: Cell) {
    setCells((current) =>
      current.map((cell, i) =>
        i === index
          ? next
          : cell.column === next.column && cell.row === next.row
            ? current[index]
            : cell,
      ),
    );
  }
  return (
    <nav
      ref={area}
      aria-label="Desktop shortcuts"
      className="absolute inset-x-2 top-2 bottom-16 hidden desktop:block"
    >
      <span className="sr-only" id="shortcut-help">
        Drag or use the arrow keys to move. Press Enter to open.
      </span>
      {shortcuts.map((item, index) => (
        <DesktopIcon
          key={item}
          item={item}
          cell={cells[index]}
          move={(next) => move(index, next)}
          open={() => open(item)}
        />
      ))}
    </nav>
  );
}
