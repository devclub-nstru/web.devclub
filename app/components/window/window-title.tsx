import { ChevronLeft, ChevronRight } from "@/app/components/ui/doodles";
import type { HistoryControls } from "@/app/context/window-history";
import { Glyph, Icon } from "@/app/components/ui/icons";
import type { Panel } from "@/app/components/panels/contents";

export function WindowTitle({
  name,
  title,
  history,
}: {
  name: Panel;
  title: string;
  history: HistoryControls;
}) {
  const enabled = Boolean(history.back || history.forward);
  const directions = [
    { label: "Back", Icon: ChevronLeft, move: history.back },
    { label: "Forward", Icon: ChevronRight, move: history.forward },
  ];
  return (
    <div className="group/title relative flex h-full min-w-0 items-center gap-2 pr-10.5">
      <span
        aria-hidden="true"
        className={
          "grid size-5 shrink-0 place-items-center transition-opacity duration-150 ease-out group-hover/title:opacity-0 group-has-focus-visible/title:opacity-0 group-has-focus-visible/title:transition-none [&>svg]:size-5 [&>svg]:drop-shadow-none " +
          (enabled ? "[@media(hover:none)]:opacity-0" : "")
        }
      >
        {name === "Settings" ? (
          <Glyph name="settings" />
        ) : name === "Search" || name === "Menu" ? (
          <Glyph name={name === "Search" ? "search" : "menu"} />
        ) : (
          <Icon name={name === "Join DevClub" ? "Community" : name} />
        )}
      </span>
      <h2
        className={
          "truncate text-base font-semibold group-hover/title:translate-x-10.5 group-has-focus-visible/title:translate-x-10.5 group-has-focus-visible/title:transition-none motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle " +
          (enabled ? "[@media(hover:none)]:translate-x-10.5" : "")
        }
      >
        {title}
      </h2>
      <div
        role="group"
        aria-label="Window history"
        onPointerDown={(event) => event.stopPropagation()}
        onDoubleClick={(event) => event.stopPropagation()}
        className={
          "pointer-events-none absolute top-1.5 -left-1.5 flex h-8 w-17 origin-top-left items-center overflow-hidden rounded-tool border border-ink/15 bg-(--color-surface) opacity-0 shadow-sm transition-opacity duration-150 ease-out group-hover/title:opacity-100 group-has-focus-visible/title:opacity-100 group-has-focus-visible/title:transition-none motion-safe:scale-95 motion-safe:transition-[scale,opacity] motion-safe:group-hover/title:scale-100 motion-safe:group-has-focus-visible/title:scale-100 dark:border-black/35 " +
          (enabled
            ? "group-hover/title:pointer-events-auto group-has-focus-visible/title:pointer-events-auto [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:scale-100 [@media(hover:none)]:opacity-100"
            : "")
        }
      >
        {directions.map(({ label, Icon: Arrow, move }, i) => (
          <button
            key={label}
            aria-label={label}
            disabled={!move}
            onClick={(event) => move?.(event.detail > 0)}
            className={
              "relative grid h-full flex-1 place-items-center text-ink/85 transition-colors duration-150 focus-visible:-outline-offset-2 focus-visible:transition-none enabled:hover:bg-violet-50 enabled:hover:text-violet-800 enabled:active:bg-violet-100 disabled:cursor-default disabled:bg-ink/5 disabled:text-ink/30 dark:enabled:hover:bg-violet-500/18 dark:enabled:hover:text-violet-200 dark:enabled:active:bg-violet-500/28 " +
              (i
                ? "rounded-r-[inherit] before:absolute before:left-0 before:h-4 before:w-px before:bg-ink/15"
                : "rounded-l-[inherit]")
            }
          >
            <Arrow
              className={
                "size-4 transition-[filter,opacity] duration-150 " +
                (move ? "" : "opacity-35 grayscale")
              }
              strokeWidth={2.2}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
