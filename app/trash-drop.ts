import type { DropZone } from "./drag";

export function trashDrop(
  area: HTMLElement,
  targets: HTMLElement[],
  remove: (ids: Set<string>) => void,
): DropZone | undefined {
  const bin = area.querySelector<HTMLElement>('[data-shortcut="Trash"]');
  if (!bin || targets.includes(bin)) return;
  const bounds = bin.getBoundingClientRect();
  return {
    hover(x, y) {
      const over =
        x >= bounds.left &&
        x <= bounds.right &&
        y >= bounds.top &&
        y <= bounds.bottom;
      bin.toggleAttribute("data-receiving", over);
      return over;
    },
    clear() {
      bin.removeAttribute("data-receiving");
    },
    drop() {
      remove(new Set(targets.map((target) => target.dataset.shortcut ?? "")));
    },
  };
}
