import type { DropZone } from "@/app/hooks/drag";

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
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const destination =
        bin.querySelector("svg")?.getBoundingClientRect() ?? bounds;
      const icons = targets.flatMap((target) => {
        const icon = target.querySelector("svg");
        return icon ? [{ icon, rect: icon.getBoundingClientRect() }] : [];
      });
      for (const { icon, rect } of icons) {
        const ghost = icon.cloneNode(true);
        if (!(ghost instanceof SVGSVGElement)) continue;
        ghost.setAttribute("class", "pointer-events-none fixed z-40 size-9");
        ghost.style.left = rect.left + "px";
        ghost.style.top = rect.top + "px";
        document.body.append(ghost);
        const dx =
          destination.left + destination.width / 2 - rect.left - rect.width / 2;
        const dy =
          destination.top + destination.height / 2 - rect.top - rect.height / 2;
        const animation = ghost.animate(
          reduced
            ? [{ opacity: 1 }, { opacity: 0 }]
            : [
                { transform: "translate(0,0) scale(1)", opacity: 1 },
                {
                  transform: `translate(${dx * 0.72}px,${dy * 0.72 - 14}px) scale(.68) rotate(-9deg)`,
                  opacity: 0.95,
                  offset: 0.48,
                },
                {
                  transform: `translate(${dx}px,${dy + 4}px) scale(.16)`,
                  opacity: 0,
                },
              ],
          {
            duration: reduced ? 100 : 245,
            easing: "ease-out",
            fill: "forwards",
          },
        );
        animation.finished.then(
          () => ghost.remove(),
          () => ghost.remove(),
        );
      }
      remove(new Set(targets.map((target) => target.dataset.shortcut ?? "")));
    },
  };
}
