import { useRef, useState } from "react";
import { left, shortcuts } from "./content";
import { Icon, type Shortcut } from "./icons";
import { clamp, useDrag } from "./drag";

type Cell = { column: number; row: number };
const rowSpacing = 96;
const initial = shortcuts.map((_, index) => ({
  column: index < left.length ? 0 : 9,
  row: index < left.length ? index : index - left.length,
}));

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
    move({ column, row });
  });
  return (
    <button
      {...handlers}
      ref={button}
      data-movable=""
      onClick={(event) => {
        if (!event.detail || !moved.current) open();
      }}
      style={{
        left: `calc((100% - 6rem) * ${cell.column / 9})`,
        top: `min(${cell.row * rowSpacing}px, ${cell.row * 20}%)`,
      }}
      className="absolute flex h-20 w-24 touch-none flex-col items-center justify-center gap-1 rounded-xl text-[13px] leading-5 font-medium text-white transition-[background-color,scale] duration-150 ease-out text-shadow-[0_1px_3px_#203318,0_0_4px_#203318] hover:bg-white/15 active:bg-black/10 motion-safe:active:not-focus-visible:scale-97 data-dragging:z-10 data-dragging:cursor-grabbing data-dragging:bg-white/20"
    >
      <Icon name={item} />
      {item}
    </button>
  );
}

export function Shortcuts({ open }: { open: (item: Shortcut) => void }) {
  const [cells, setCells] = useState(initial);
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
      aria-label="Desktop shortcuts"
      className="absolute inset-x-2 top-2 bottom-16 hidden desktop:block"
    >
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
