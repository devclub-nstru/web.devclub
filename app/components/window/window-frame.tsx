import { ToolSlot } from "./window-tools";
import { useEffect, useState, type RefObject } from "react";
import { useDesktop } from "@/app/context/desktop-state";
import { Contents, type Panel } from "@/app/components/panels/contents";
import { useDrag } from "@/app/hooks/drag";
import {
  WindowHistory,
  type HistoryControls,
} from "@/app/context/window-history";
import { WindowTitle } from "./window-title";
import { Glyph } from "@/app/components/ui/icons";
import { TooltipButton } from "@/app/components/ui/tooltip";
import {
  useWindowMotion,
  type WindowSnapshots,
  type WindowStatus,
} from "@/app/hooks/window-motion";
import { ResizeHandles } from "./window-resize";

type Props = {
  name: Panel;
  active: boolean;
  status: WindowStatus;
  snapshots: WindowSnapshots;
  dockVisible: boolean;
  offset: number;
  keyboard: RefObject<boolean>;
  open: (name: Panel) => void;
  dismiss: (name: Panel) => void;
  close: () => void;
  minimize: () => void;
};

export function WindowFrame({
  name,
  active,
  status,
  snapshots,
  dockVisible,
  keyboard,
  open,
  close,
  minimize,
  dismiss,
  offset,
}: Props) {
  const wide =
    name === "About" ||
    name === "Join DevClub" ||
    name === "Projects" ||
    name === "Events" ||
    name === "Resources" ||
    name === "Community" ||
    name === "Cloud" ||
    name === "FAQ" ||
    name === "Newsletter" ||
    name === "Trash";
  const terminal = name === "Terminal";
  const width =
    name === "Settings"
      ? "min(52rem,96cqw)"
      : wide
        ? "min(72rem,max(79cqw,min(100cqw,45rem)))"
        : terminal
          ? "min(48rem,max(58cqw,min(100cqw,34rem)))"
          : "34rem";
  const height =
    name === "Settings"
      ? "min(38rem,94cqh)"
      : name === "Projects"
        ? "min(50rem,84cqh)"
        : wide
          ? "min(50rem,94cqh)"
          : terminal
            ? "min(32rem,80cqh)"
            : "24rem";
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const [history, setHistory] = useState<HistoryControls>({});
  const [maximized, setMaximized] = useState(false);
  const [cascade] = useState((offset % 5) * 26);
  const { frame, zoom, finishMotion } = useWindowMotion(
    name,
    status,
    keyboard,
    dismiss,
    snapshots,
    dockVisible,
  );
  const { handlers } = useDrag(({ x, y }) => {
    frame.current?.style.setProperty("--x", x + "px");
    frame.current?.style.setProperty("--y", y + "px");
  });
  const { label, preferences } = useDesktop();
  const title = label(name);
  const toggle = () => zoom(() => setMaximized((value) => !value));
  const controls = [
    {
      label: "Minimize",
      tooltip: "Minimize window",
      glyph: "minimize",
      keys: undefined,
      action: minimize,
    },
    {
      label: maximized ? "Restore" : "Maximize",
      tooltip: maximized ? "Restore window" : "Maximize window",
      glyph: maximized ? "restore" : "maximize",
      keys: undefined,
      action: toggle,
    },
    {
      label: "Close",
      tooltip: "Close window",
      glyph: "close",
      keys: active ? (["Esc"] as const) : undefined,
      action: close,
    },
  ] as const;
  useEffect(() => {
    const element = frame.current;
    if (active && element && !element.contains(document.activeElement)) {
      const target =
        name === "Search" || name === "Menu" || name === "Terminal"
          ? (element.querySelector("input") ?? element)
          : element;
      target.focus({ preventScroll: true });
    }
  }, [active, frame, name]);

  useEffect(() => {
    if (!active || status !== "open" || !slot) return;
    function find(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "f"
      )
        return;
      const trigger = slot?.querySelector<HTMLButtonElement>(
        "[data-window-search]",
      );
      if (!trigger) return;
      event.preventDefault();
      trigger.click();
    }
    window.addEventListener("keydown", find);
    return () => window.removeEventListener("keydown", find);
  }, [active, status, slot]);

  return (
    <section
      role="dialog"
      aria-label={title}
      ref={frame}
      tabIndex={-1}
      data-movable=""
      data-panel={name}
      inert={status !== "open"}
      onPointerDownCapture={(event) => {
        if (!active) open(name);
        if (event.target instanceof Element && !event.target.closest("button"))
          finishMotion();
      }}
      onFocus={() => {
        if (!active && status === "open") open(name);
      }}
      style={{
        zIndex: offset,
        ...(!maximized && {
          width: `min(100%,var(--w,${width}))`,
          height: `min(100%,var(--h,${height}))`,
          left: `clamp(0px,var(--x,50cqw - ${width} / 2 + ${cascade}px),100cqw - var(--w,${width}))`,
          top: `clamp(0px,var(--y,50cqh - ${height} / 2 + ${cascade}px),100cqh - var(--h,${height}))`,
        }),
      }}
      className={
        "absolute rounded-2xl shadow-xl outline-none " +
        (status === "open" ? "pointer-events-auto " : "pointer-events-none ") +
        (maximized ? "inset-0 " : "") +
        (active
          ? "shadow-ink/20 dark:shadow-black/45"
          : "shadow-ink/10 dark:shadow-black/30")
      }
    >
      <div
        data-chrome={terminal ? undefined : ""}
        className={
          "@container flex size-full flex-col overflow-hidden rounded-2xl border " +
          (terminal
            ? "border-black/50 bg-[#1f1c1d]"
            : "border-ink/20 bg-(--color-surface) text-ink dark:border-black/45")
        }
      >
        <div
          data-chrome={terminal ? undefined : ""}
          className={
            "relative flex shrink-0 flex-wrap items-center gap-x-1.5 border-b select-none " +
            (terminal
              ? active
                ? "border-white/12 bg-[#2f2b2c] text-[#dcd7d3]"
                : "border-white/8 bg-[#272425] text-[#9e9995]"
              : "border-ink/15 text-ink dark:border-black/30 " +
                (active ? "bg-paper" : "bg-(--color-muted)"))
          }
        >
          <div
            {...(maximized ? {} : handlers)}
            onDoubleClick={
              preferences.action === "Maximize"
                ? toggle
                : preferences.action === "Minimize"
                  ? minimize
                  : undefined
            }
            className={
              "flex h-11 min-w-0 flex-1 touch-none items-center pl-3 " +
              (maximized ? "" : "cursor-grab active:cursor-grabbing")
            }
          >
            <WindowTitle name={name} title={title} history={history} />
          </div>
          <div ref={setSlot} className="contents" />
          <div
            role="group"
            aria-label="Window controls"
            className="mr-1.5 flex shrink-0 items-center gap-1.5"
          >
            {controls.map(({ label, tooltip, glyph, keys, action }) => (
              <TooltipButton
                key={glyph === "restore" ? "maximize" : glyph}
                aria-label={label}
                tooltip={tooltip}
                keys={keys}
                placement={maximized ? "bottom" : "top"}
                onClick={action}
                className={
                  "grid size-8 place-items-center rounded-tool border transition-[background-color,border-color,color,scale] duration-150 ease-out focus-visible:outline-offset-1 motion-safe:active:not-focus-visible:scale-92 [&>svg]:size-4 " +
                  (terminal
                    ? (active ? "text-[#cfc9c4] " : "text-[#8e8884] ") +
                      (glyph === "close"
                        ? "border-transparent hover:border-red-400/35 hover:bg-red-500/20 hover:text-red-300 active:bg-red-500/30"
                        : "border-transparent hover:border-white/15 hover:bg-white/10 hover:text-white active:bg-white/15")
                    : (active ? "text-ink/80 " : "text-ink/50 ") +
                      (glyph === "close"
                        ? "border-transparent hover:border-red-600/35 hover:bg-red-500/12 hover:text-red-700 active:border-red-600/45 active:bg-red-500/20 dark:hover:border-red-400/35 dark:hover:bg-red-500/20 dark:hover:text-red-300 dark:active:bg-red-500/30"
                        : "border-transparent hover:border-ink/15 hover:bg-ink/6 hover:text-ink active:border-ink/20 active:bg-ink/12"))
                }
              >
                <Glyph name={glyph} />
              </TooltipButton>
            ))}
          </div>
        </div>
        <div
          data-window-scroll=""
          data-chrome={terminal ? undefined : ""}
          className={
            (name === "Projects" ? "@container-size " : "@container ") +
            "min-h-0 flex-1 overflow-auto overscroll-contain wrap-anywhere " +
            (name === "Settings"
              ? "bg-paper text-ink"
              : terminal
                ? "bg-[#1f1c1d]"
                : wide
                  ? "bg-paper text-ink"
                  : "bg-(--color-surface) p-5 text-ink sm:p-6")
          }
        >
          <div
            className={
              name === "Settings" || name === "FAQ" || terminal
                ? "h-full"
                : wide
                  ? undefined
                  : "mx-auto max-w-3xl"
            }
          >
            <WindowHistory.Provider value={setHistory}>
              <ToolSlot.Provider value={slot}>
                <Contents panel={name} open={open} />
              </ToolSlot.Provider>
            </WindowHistory.Provider>
          </div>
        </div>
      </div>
      {!maximized && <ResizeHandles />}
    </section>
  );
}
