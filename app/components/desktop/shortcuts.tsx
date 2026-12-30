import { useEffect, useRef, useState } from "react";
import { trashDrop } from "@/app/lib/trash-drop";
import { ShortcutName } from "./shortcut-name";
import { Selection } from "./selection";
import { DesktopMenu } from "./desktop-menu";
import { fitLayout, type Cell } from "@/app/lib/icon-layout";
import { useDesktop } from "@/app/context/desktop-state";
import { Icon, type Shortcut } from "@/app/components/ui/icons";
import { clamp, useDrag, type Point } from "@/app/hooks/drag";
import { useTooltip } from "@/app/components/ui/tooltip";

const rowSpacing = 96;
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
  selected,
  rowsBelow,
  toggle,
  editing,
  finish,
  clear,
}: {
  item: Shortcut;
  cell: Cell;
  move: (next: Cell, lastRow: number) => void;
  selected: boolean;
  rowsBelow: number;
  toggle: () => void;
  editing: boolean;
  finish: () => void;
  clear: () => void;
  open: () => void;
}) {
  const { label, items, commit } = useDesktop();
  const count =
    item === "Trash" ? items.filter((entry) => entry.trashed).length : 0;
  const button = useRef<HTMLButtonElement>(null);
  const { triggerProps, portal } = useTooltip<HTMLButtonElement>({
    label: `Open ${label(item)}`,
    placement: "top",
    anchorRef: button,
  });
  const { handlers, moved } = useDrag(
    ({ x, y }) => {
      const element = button.current;
      const area = element?.parentElement;
      if (!element || !area) return;
      const step = (area.clientWidth - element.offsetWidth) / 9;
      const rowHeight = Math.min(rowSpacing, area.clientHeight / 5);
      const column = Math.round(x / step);
      const lastRow = Math.floor(
        (area.clientHeight - element.offsetHeight) / rowHeight,
      );
      const row = clamp(Math.round(y / rowHeight), lastRow - rowsBelow);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const targets = selected
          ? area.querySelectorAll("button[data-selected]")
          : [element];
        for (const target of targets)
          target.animate(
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
      move({ column, row }, lastRow);
    },
    (area, targets) =>
      trashDrop(area, targets, (ids) => {
        clear();
        commit(
          items.map((entry) =>
            ids.has(entry.id) ? { ...entry, trashed: true } : entry,
          ),
        );
      }),
  );
  const position = {
    left: `calc((100% - 6rem) * ${cell.column / 9})`,
    top: `min(${cell.row * rowSpacing}px, ${cell.row * 20}%)`,
  };
  const describedBy = ["shortcut-help", triggerProps["aria-describedby"]]
    .filter(Boolean)
    .join(" ");
  return (
    <>
      <button
        {...handlers}
        ref={button}
        data-movable=""
        data-shortcut={item}
        data-selected={selected || undefined}
        data-editing={editing || undefined}
        aria-pressed={selected}
        aria-describedby={describedBy}
        onPointerEnter={triggerProps.onPointerEnter}
        onPointerLeave={triggerProps.onPointerLeave}
        onPointerDown={(event) => {
          triggerProps.onPointerDown();
          if (
            event.button === 0 &&
            !selected &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.metaKey
          )
            clear();
          handlers.onPointerDown(event);
        }}
        onFocus={triggerProps.onFocus}
        onBlur={triggerProps.onBlur}
        onClick={(event) => {
          if (event.detail && moved.current) return;
          if (event.shiftKey || event.metaKey || event.ctrlKey) toggle();
          else {
            clear();
            open();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === " ") {
            event.preventDefault();
            if (!event.repeat) toggle();
            return;
          }
          const delta = arrows[event.key];
          const area = event.currentTarget.parentElement;
          if (!delta || !area) return;
          event.preventDefault();
          const lastRow = Math.floor(
            (area.clientHeight - event.currentTarget.offsetHeight) /
              Math.min(rowSpacing, area.clientHeight / 5),
          );
          move(
            {
              column: clamp(cell.column + delta.x, 9),
              row: clamp(cell.row + delta.y, lastRow),
            },
            lastRow,
          );
        }}
        style={position}
        className="group pointer-events-auto absolute flex h-20 w-24 touch-none flex-col items-center justify-center gap-1 rounded-xl text-[13px]/5 font-medium text-white transition-[background-color,scale,opacity,translate] duration-200 ease-settle text-shadow-[0_1px_3px_#203318,0_0_4px_#203318] hover:bg-white/15 active:bg-black/10 data-dragging:z-10 data-dragging:cursor-grabbing data-dragging:bg-white/20 group-has-data-receiving/desktop:data-dragging:opacity-60 data-editing:bg-black/20 data-receiving:z-20 data-receiving:bg-white/35 data-receiving:ring-2 data-receiving:ring-white data-selected:bg-blue-500/30 data-selected:ring-1 data-selected:ring-blue-100/85 data-selected:ring-inset motion-safe:active:not-data-dragging:not-focus-visible:scale-97 motion-safe:group-has-data-receiving/desktop:data-dragging:-translate-x-8 motion-safe:data-receiving:scale-110 group-has-data-receiving/desktop:data-dragging:[&>span]:invisible data-editing:[&>span]:invisible"
      >
        <Icon name={item} />
        <span className="max-w-full truncate rounded px-1 group-data-labels/workspace:bg-black/65">
          {label(item)}
        </span>
        {count > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-8 right-4 grid size-5 place-items-center rounded-full border border-white bg-orange-500 text-xs font-medium text-white text-shadow-none"
          >
            {count}
          </span>
        )}
      </button>
      {editing ? (
        <ShortcutName
          id={item}
          position={position}
          finish={() => {
            finish();
            button.current?.focus({ preventScroll: true });
          }}
          dismiss={finish}
        />
      ) : (
        portal
      )}
    </>
  );
}

export function Shortcuts({
  open,
}: {
  open: (item: Shortcut | "Settings") => void;
}) {
  const [editing, setEditing] = useState<Shortcut>();
  const [selection, setSelection] = useState<Shortcut[]>([]);
  const { items, commit, saveFailed, preferences } = useDesktop();
  const [lastVisibleRow, setLastVisibleRow] = useState(4);
  const visible = fitLayout(
    items.filter((item) => !item.trashed),
    lastVisibleRow,
  );
  const selected = visible.flatMap(({ id }, index) =>
    selection.includes(id) ? [index] : [],
  );
  function setSelected(indices: number[]) {
    setSelection(indices.map((index) => visible[index].id));
  }
  const cells = visible.map((item) => item.cell);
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
      setLastVisibleRow(last);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  function move(index: number, to: Cell, lastRow: number) {
    const group = selected.includes(index) ? selected : [index];
    const dx = to.column - cells[index].column,
      dy = to.row - cells[index].row;
    const next = cells.slice();
    for (const i of group) {
      const column = cells[i].column + dx,
        row = cells[i].row + dy;
      if (column < 0 || column > 9 || row < 0 || row > lastRow) return;
      next[i] = { column, row };
    }
    const occupied = (cell: Cell) =>
      group.some(
        (i) => next[i].column === cell.column && next[i].row === cell.row,
      );
    const vacated = group
      .map((i) => cells[i])
      .filter((cell) => !occupied(cell));
    let free = 0;
    cells.forEach((cell, i) => {
      if (!group.includes(i) && occupied(cell)) next[i] = vacated[free++];
    });
    commit(
      items.map((item) => {
        const i = visible.findIndex((entry) => entry.id === item.id);
        return i >= 0 && cells[i] !== next[i]
          ? { ...item, cell: next[i] }
          : item;
      }),
    );
  }
  return (
    <>
      <DesktopMenu
        editing={!!editing}
        rename={(id) => {
          setSelected([]);
          setEditing(id);
        }}
        open={open}
        clear={() => setSelected([])}
      >
        <Selection area={area} selected={selected} select={setSelected} />
        <nav
          ref={area}
          aria-label="Desktop shortcuts"
          inert={!preferences.shortcuts}
          data-hidden={!preferences.shortcuts || undefined}
          className="group/desktop pointer-events-none absolute inset-x-2 top-2 bottom-16 hidden data-hidden:invisible desktop:block group-data-[size=Large]/workspace:[&_button>svg]:size-11 group-data-[size=Small]/workspace:[&_button>svg]:size-7"
        >
          <span className="sr-only" id="shortcut-help">
            Drag on the desktop or press Space to select shortcuts. Drag or use
            the arrow keys to move. Press Enter to open. Drop shortcuts onto
            Trash to remove them.
          </span>
          {visible.map(({ id: item }, index) => (
            <DesktopIcon
              key={item}
              editing={editing === item}
              finish={() => setEditing(undefined)}
              item={item}
              cell={cells[index]}
              selected={selected.includes(index)}
              rowsBelow={
                selected.includes(index)
                  ? Math.max(...selected.map((i) => cells[i].row)) -
                    cells[index].row
                  : 0
              }
              clear={() => setSelected([])}
              toggle={() =>
                setSelection((current) =>
                  current.includes(item)
                    ? current.filter((id) => id !== item)
                    : [...current, item],
                )
              }
              move={(next, lastRow) => move(index, next, lastRow)}
              open={() => open(item)}
            />
          ))}
        </nav>
      </DesktopMenu>
      {saveFailed && (
        <p
          role="status"
          className="absolute bottom-16 left-1/2 z-30 -translate-x-1/2 rounded-lg bg-paper px-4 py-2 text-sm shadow-md"
        >
          Browser storage unavailable. Changes will last until you reload.
        </p>
      )}
    </>
  );
}
