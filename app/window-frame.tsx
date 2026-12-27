import { useEffect, useState, type RefObject } from "react";
import { Contents, type Panel } from "./contents";
import { useDrag } from "./drag";
import { Glyph, Icon } from "./icons";
import { useWindowMotion, type WindowStatus } from "./window-motion";

type Props = {
  name: Panel;
  active: boolean;
  status: WindowStatus;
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
  keyboard,
  open,
  close,
  dismiss,
  offset,
}: Props) {
  const [cascade] = useState((offset % 5) * 26);
  const { frame, finishMotion } = useWindowMotion(
    name,
    status,
    keyboard,
    dismiss,
  );
  const { handlers } = useDrag(({ x, y }) => {
    frame.current?.style.setProperty("--x", x + "px");
    frame.current?.style.setProperty("--y", y + "px");
  });
  const title = name === "Community" ? "Join DevClub" : name;
  useEffect(() => {
    const element = frame.current;
    if (active && element && !element.contains(document.activeElement)) {
      (element.querySelector("input") ?? element).focus({
        preventScroll: true,
      });
    }
  }, [active, frame]);

  return (
    <section
      role="dialog"
      aria-label={title}
      ref={frame}
      tabIndex={-1}
      data-movable=""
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
        width: "min(100%,var(--w,34rem))",
        height: "min(100%,var(--h,24rem))",
        left: `clamp(0px,var(--x,50cqw - 17rem + ${cascade}px),100cqw - var(--w,34rem))`,
        top: `clamp(0px,var(--y,50cqh - 12rem + ${cascade}px),100cqh - var(--h,24rem))`,
      }}
      className={
        "absolute rounded-xl shadow-xl outline-none " +
        (status === "open" ? "pointer-events-auto " : "pointer-events-none ") +
        (active ? "shadow-ink/20" : "shadow-ink/10")
      }
    >
      <div className="flex size-full flex-col overflow-hidden rounded-xl border border-ink/20 bg-white">
        <div
          className={
            "relative flex shrink-0 items-center border-b border-ink/10 select-none " +
            (active ? "bg-paper" : "bg-stone-50")
          }
        >
          <div
            {...handlers}
            className="flex h-11 min-w-0 flex-1 cursor-grab touch-none items-center gap-2 pl-3 active:cursor-grabbing [&>svg]:size-5 [&>svg]:drop-shadow-none"
          >
            {name === "Search" || name === "Menu" ? (
              <Glyph name={name === "Search" ? "search" : "menu"} />
            ) : (
              <Icon name={name} />
            )}
            <h2 className="truncate text-[15px] font-medium">{title}</h2>
          </div>
          <button
            aria-label="Close"
            onClick={close}
            className="grid size-11 place-items-center text-ink/80 hover:bg-red-100 hover:text-red-800 [&>svg]:size-[18px]"
          >
            <Glyph name="close" />
          </button>
        </div>
        <div className="@container min-h-0 flex-1 overflow-auto overscroll-contain p-5 wrap-anywhere sm:p-6">
          <div className="mx-auto max-w-3xl">
            <Contents panel={name} open={open} />
          </div>
        </div>
      </div>
    </section>
  );
}
