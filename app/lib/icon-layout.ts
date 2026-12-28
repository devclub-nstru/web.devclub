import { left, shortcuts } from "@/app/data/content";
import type { Shortcut } from "@/app/components/ui/icons";

export type Cell = { column: number; row: number };
export type DesktopItem = {
  id: Shortcut;
  name: string;
  trashed: boolean;
  cell: Cell;
};
export const initial = shortcuts.map((id, index): DesktopItem => ({
  id,
  name: id,
  trashed: false,
  cell: {
    column: index < left.length ? 0 : 9,
    row: index < left.length ? index : index - left.length,
  },
}));
const storageKey = "devclub.desktop.positions.v1";
export const nameLimit = 40;

export function nameError(name: string, items: DesktopItem[], id: Shortcut) {
  if (!name.trim()) return "Enter a name.";
  if (name.length > nameLimit) return "Use 40 characters or fewer.";
  if (
    items.some(
      (item) =>
        item.id !== id &&
        item.name.normalize().toLowerCase() ===
          name.trim().normalize().toLowerCase(),
    )
  )
    return "That name is already in use.";
  return "";
}

function isCell(value: unknown): value is Cell {
  return (
    typeof value === "object" &&
    value !== null &&
    "row" in value &&
    "column" in value &&
    typeof value.column === "number" &&
    Number.isInteger(value.column) &&
    value.column >= 0 &&
    value.column <= 9 &&
    typeof value.row === "number" &&
    Number.isSafeInteger(value.row) &&
    value.row >= 0
  );
}

function occupied(cell: Cell, items: DesktopItem[]) {
  return items.some(
    (other) =>
      !other.trashed &&
      other.cell.column === cell.column &&
      other.cell.row === cell.row,
  );
}

function freeCell(items: DesktopItem[]) {
  const free = initial.find((item) => !occupied(item.cell, items));
  if (!free) throw Error("No available desktop slot");
  return free.cell;
}

export function readLayout(): DesktopItem[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return initial;
    const saved: unknown = JSON.parse(raw);
    if (!saved || typeof saved !== "object" || Array.isArray(saved))
      return initial;
    const items: DesktopItem[] = [];
    for (const id of shortcuts) {
      const value: unknown = Object.getOwnPropertyDescriptor(saved, id)?.value;
      if (!isCell(value)) return initial;
      const name = "name" in value ? value.name : id;
      const trashed = "trashed" in value ? value.trashed : false;
      if (
        typeof name !== "string" ||
        nameError(name, items, id) ||
        typeof trashed !== "boolean" ||
        (!trashed && occupied(value, items)) ||
        (id === "Trash" && (trashed || name !== id))
      )
        return initial;
      items.push({
        id,
        name: name.trim(),
        trashed,
        cell: { column: value.column, row: value.row },
      });
    }
    return items;
  } catch (error) {
    if (error instanceof SyntaxError || error instanceof DOMException)
      return initial;
    throw error;
  }
}

export function saveLayout(items: DesktopItem[]) {
  try {
    const saved = Object.fromEntries(
      items.map(({ id, name, cell, trashed }) => [
        id,
        { ...cell, name, trashed },
      ]),
    );
    localStorage.setItem(storageKey, JSON.stringify(saved));
    return true;
  } catch (error) {
    if (error instanceof DOMException) return false;
    throw error;
  }
}

export function restoreItems(items: DesktopItem[], id?: Shortcut) {
  const next = items.slice();
  for (const [i, item] of next.entries()) {
    if (!item.trashed || (id && item.id !== id)) continue;
    next[i] = {
      ...item,
      trashed: false,
      cell: occupied(item.cell, next) ? freeCell(next) : item.cell,
    };
  }
  return next;
}

export function fitLayout(items: DesktopItem[], lastRow: number) {
  const next = items.slice();
  for (const [i, item] of items.entries()) {
    if (item.cell.row > lastRow) next[i] = { ...item, cell: freeCell(next) };
  }
  return next;
}

export function arrangeLayout(
  items: DesktopItem[],
  order: "reset" | "asc" | "desc",
) {
  const sorted = items
    .filter((item) => !item.trashed)
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
  if (order === "desc") sorted.reverse();
  return items.map((item, index) =>
    item.trashed
      ? item
      : {
          ...item,
          cell: initial[order === "reset" ? index : sorted.indexOf(item)].cell,
        },
  );
}
