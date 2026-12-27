"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

type Placement = "top" | "bottom";

type TooltipOptions = {
  label: string;
  placement?: Placement;
  disabled?: boolean;
  anchorRef?: RefObject<HTMLElement | null>;
};

export function useTooltip<T extends HTMLElement = HTMLButtonElement>({
  label,
  placement = "top",
  disabled = false,
  anchorRef,
}: TooltipOptions) {
  const id = useId();
  const internalRef = useRef<T>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  const hide = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }, [open, hide]);

  useLayoutEffect(() => {
    if (!open) return;
    const tip = tipRef.current;
    const arrow = arrowRef.current;
    const anchor = anchorRef?.current ?? internalRef.current;
    if (!tip || !arrow || !anchor) return;

    const rect = anchor.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    const gap = 10;
    const margin = 8;
    let chosen: Placement = placement;
    let top =
      placement === "top" ? rect.top - gap - tipRect.height : rect.bottom + gap;
    if (
      placement === "top" &&
      top < margin &&
      rect.bottom + gap + tipRect.height <= window.innerHeight - margin
    ) {
      chosen = "bottom";
      top = rect.bottom + gap;
    }
    const center = rect.left + rect.width / 2;
    const left = Math.max(
      margin,
      Math.min(
        center - tipRect.width / 2,
        window.innerWidth - tipRect.width - margin,
      ),
    );
    const arrowX = Math.max(14, Math.min(center - left, tipRect.width - 14));
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
    arrow.style.left = `${arrowX}px`;
    arrow.dataset.placement = chosen;
  }, [open, label, placement, anchorRef]);

  const visible = !disabled && open;

  const triggerProps = {
    ref: internalRef,
    "aria-describedby": visible ? id : undefined,
    onPointerEnter: (event: PointerEvent<T>) => {
      if (event.pointerType !== "touch" && !disabled) setOpen(true);
    },
    onPointerLeave: hide,
    onPointerDown: hide,
    onFocus: (event: FocusEvent<T>) => {
      if (event.currentTarget.matches(":focus-visible") && !disabled)
        setOpen(true);
    },
    onBlur: hide,
  };

  const portal =
    visible && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={tipRef}
            id={id}
            role="tooltip"
            className="pointer-events-none fixed z-50 rounded-xl border border-ink/20 bg-paper px-3 py-1.5 text-ink shadow-md"
          >
            <span className="text-[13px] leading-snug font-medium whitespace-nowrap">
              {label}
            </span>
            <span
              ref={arrowRef}
              aria-hidden="true"
              className="absolute size-2.5 -translate-x-1/2 rotate-45 border-ink/20 bg-paper data-[placement=bottom]:-top-[5.5px] data-[placement=bottom]:border-t data-[placement=bottom]:border-l data-[placement=top]:-bottom-[5.5px] data-[placement=top]:border-r data-[placement=top]:border-b"
            />
          </div>,
          document.body,
        )
      : null;

  return { triggerProps, portal, hide };
}
