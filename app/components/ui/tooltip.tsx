"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type FocusEvent,
  type PointerEvent,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

type Placement = "top" | "bottom";
type Phase = "closed" | "open" | "closing";

type TooltipOptions = {
  label: string;
  keys?: readonly string[];
  placement?: Placement;
  disabled?: boolean;
  anchorRef: RefObject<HTMLElement | null>;
};

let lastClosedAt = 0;

export function useTooltip<T extends HTMLElement = HTMLButtonElement>({
  label,
  keys,
  placement = "top",
  disabled = false,
  anchorRef,
}: TooltipOptions) {
  const id = useId();
  const tipRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const openTimer = useRef<number | null>(null);
  const animation = useRef<Animation | null>(null);
  const activePlacement = useRef<Placement>(placement);
  const [phase, setPhase] = useState<Phase>("closed");

  const clearTimer = useCallback(() => {
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
  }, []);

  const showNow = useCallback(() => {
    clearTimer();
    if (!disabled) setPhase("open");
  }, [clearTimer, disabled]);

  const scheduleShow = useCallback(() => {
    clearTimer();
    if (disabled) return;
    const warm = performance.now() - lastClosedAt < 300;
    if (warm) {
      setPhase("open");
      return;
    }
    openTimer.current = window.setTimeout(() => {
      openTimer.current = null;
      setPhase("open");
    }, 110);
  }, [clearTimer, disabled]);

  const hide = useCallback(
    (immediate = false) => {
      clearTimer();
      lastClosedAt = performance.now();
      setPhase((current) => {
        if (current === "closed") return "closed";
        return immediate ? "closed" : "closing";
      });
    },
    [clearTimer],
  );

  useEffect(() => () => clearTimer(), [clearTimer]);

  useEffect(() => {
    if (phase === "closed") return;
    const dismiss = () => hide(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("scroll", dismiss, true);
    window.addEventListener("resize", dismiss);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", dismiss, true);
      window.removeEventListener("resize", dismiss);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase, hide]);

  useLayoutEffect(() => {
    if (phase === "closed") return;
    const tip = tipRef.current;
    const arrow = arrowRef.current;
    const anchor = anchorRef.current;
    if (!tip || !arrow || !anchor) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease =
      getComputedStyle(tip).getPropertyValue("--ease-out") || "ease-out";

    if (phase === "open") {
      const running = animation.current?.playState === "running";
      const snapshot = running
        ? {
            opacity: getComputedStyle(tip).opacity,
            transform: getComputedStyle(tip).transform,
          }
        : null;
      if (running) animation.current?.cancel();

      const rect = anchor.getBoundingClientRect();
      const tipRect = tip.getBoundingClientRect();
      const gap = 8;
      const margin = 8;

      let chosen: Placement = placement;
      let top =
        placement === "top"
          ? rect.top - gap - tipRect.height
          : rect.bottom + gap;

      if (
        placement === "top" &&
        top < margin &&
        rect.bottom + gap + tipRect.height <= window.innerHeight - margin
      ) {
        chosen = "bottom";
        top = rect.bottom + gap;
      } else if (
        placement === "bottom" &&
        top + tipRect.height > window.innerHeight - margin &&
        rect.top - gap - tipRect.height >= margin
      ) {
        chosen = "top";
        top = rect.top - gap - tipRect.height;
      }
      top = Math.max(
        margin,
        Math.min(top, window.innerHeight - tipRect.height - margin),
      );

      const center = rect.left + rect.width / 2;
      const left = Math.max(
        margin,
        Math.min(
          center - tipRect.width / 2,
          window.innerWidth - tipRect.width - margin,
        ),
      );
      const arrowX = Math.max(10, Math.min(center - left, tipRect.width - 10));

      activePlacement.current = chosen;
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
      tip.style.transformOrigin = `${arrowX}px ${chosen === "top" ? "100%" : "0%"}`;
      arrow.style.left = `${arrowX}px`;
      arrow.dataset.placement = chosen;

      const startFrame =
        snapshot ??
        (reduced
          ? { opacity: 0 }
          : {
              opacity: 0,
              transform: `translateY(${chosen === "top" ? 5 : -5}px) scale(0.94)`,
            });

      const effect = tip.animate(
        [startFrame, { opacity: 1, transform: "translateY(0) scale(1)" }],
        {
          duration: reduced ? 100 : 165,
          easing: ease,
        },
      );
      animation.current = effect;
      return;
    }

    const chosen = activePlacement.current;
    const current = getComputedStyle(tip);
    const start = { opacity: current.opacity, transform: current.transform };
    const end = reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          transform: `translateY(${chosen === "top" ? 3 : -3}px) scale(0.95)`,
        };

    animation.current?.cancel();
    const effect = tip.animate([start, end], {
      duration: reduced ? 80 : 120,
      easing: ease,
      fill: "forwards",
    });
    animation.current = effect;
    effect.onfinish = () => {
      if (animation.current === effect) setPhase("closed");
    };
  }, [phase, label, keys, placement, anchorRef]);

  useLayoutEffect(() => () => animation.current?.cancel(), []);

  const visible = !disabled && phase !== "closed";

  const triggerProps = {
    "aria-describedby": visible ? id : undefined,
    onPointerEnter: (event: PointerEvent<T>) => {
      if (event.pointerType !== "touch") scheduleShow();
    },
    onPointerLeave: () => hide(false),
    onPointerDown: () => hide(true),
    onFocus: (event: FocusEvent<T>) => {
      if (event.currentTarget.matches(":focus-visible")) showNow();
    },
    onBlur: () => hide(false),
  };

  const portal =
    visible && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={tipRef}
            id={id}
            data-chrome=""
            role="tooltip"
            className={
              "pointer-events-none fixed z-50 rounded-lg border border-ink/20 bg-paper px-2 text-ink shadow-[0_4px_14px_-4px_rgba(27,33,25,0.18),0_1px_4px_-1px_rgba(27,33,25,0.08)] dark:border-black/45 " +
              (keys && keys.length > 0 ? "py-1" : "py-0.5")
            }
          >
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="max-w-36 text-[11px] leading-tight font-medium wrap-anywhere">
                {label}
              </span>
              {keys && keys.length > 0 && (
                <span className="flex items-center gap-1">
                  {keys.map((key) => (
                    <kbd
                      key={key}
                      className="rounded border border-ink/22 bg-(--color-surface)/90 px-1 py-0.5 text-[10px] leading-none font-medium text-ink/85 shadow-[0_1px_0_rgba(27,33,25,0.12)] dark:border-black/35"
                    >
                      {key}
                    </kbd>
                  ))}
                </span>
              )}
            </div>
            <span
              ref={arrowRef}
              aria-hidden="true"
              className="absolute size-1.5 -translate-x-1/2 rotate-45 border-ink/20 bg-paper data-[placement=bottom]:top-[-3.5px] data-[placement=bottom]:border-t data-[placement=bottom]:border-l data-[placement=top]:bottom-[-3.5px] data-[placement=top]:border-r data-[placement=top]:border-b dark:border-black/45"
            />
          </div>,
          document.body,
        )
      : null;

  return { triggerProps, portal, hide };
}

export function TooltipButton({
  tooltip,
  keys,
  placement,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  onFocus,
  onBlur,
  "aria-describedby": ariaDescribedBy,
  ...props
}: ComponentPropsWithoutRef<"button"> & {
  tooltip: string;
  keys?: readonly string[];
  placement?: Placement;
}) {
  const anchorRef = useRef<HTMLButtonElement>(null);
  const { triggerProps, portal } = useTooltip<HTMLButtonElement>({
    anchorRef,
    label: tooltip,
    keys,
    placement,
    disabled: props.disabled,
  });

  const describedBy = [ariaDescribedBy, triggerProps["aria-describedby"]]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <button
        {...props}
        ref={anchorRef}
        aria-describedby={describedBy || undefined}
        onPointerEnter={(event) => {
          triggerProps.onPointerEnter(event);
          onPointerEnter?.(event);
        }}
        onPointerLeave={(event) => {
          triggerProps.onPointerLeave();
          onPointerLeave?.(event);
        }}
        onPointerDown={(event) => {
          triggerProps.onPointerDown();
          onPointerDown?.(event);
        }}
        onFocus={(event) => {
          triggerProps.onFocus(event);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          triggerProps.onBlur();
          onBlur?.(event);
        }}
      />
      {portal}
    </>
  );
}
