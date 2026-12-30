import { Search, X } from "@/app/components/ui/doodles";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

export const ToolSlot = createContext<HTMLDivElement | null>(null);

export const toolLink =
  "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-tool border border-ink/15 bg-(--color-surface) px-2 text-sm font-medium text-ink shadow-sm transition-colors hover:bg-violet-50 hover:text-violet-900 focus-visible:transition-none dark:border-black/35 dark:hover:bg-violet-500/18 dark:hover:text-violet-200 @min-[54rem]:px-3 [&>svg]:size-4";

type SearchProps = {
  label: string;
  value: string;
  change: (text: string) => void;
};

export function WindowTools({
  children,
  ...search
}: { children?: ReactNode } & (SearchProps | { label?: never })) {
  const slot = useContext(ToolSlot);
  if (!slot) return null;
  return createPortal(
    <div className="order-2 flex min-w-0 basis-full items-center justify-end gap-1.5 px-2 pb-2 @min-[46rem]:order-0 @min-[46rem]:basis-auto @min-[46rem]:gap-2 @min-[46rem]:border-r @min-[46rem]:border-ink/15 @min-[46rem]:pr-3 @min-[46rem]:pb-0 dark:@min-[46rem]:border-ink/10">
      {search.label ? (
        <SearchTools {...search}>{children}</SearchTools>
      ) : (
        children
      )}
    </div>,
    slot,
  );
}

function SearchTools({
  children,
  label,
  value,
  change,
}: SearchProps & { children?: ReactNode }) {
  const [expanded, setExpanded] = useState(Boolean(value));
  const [animate, setAnimate] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const focusOnOpen = useRef(false);
  const id = useId();

  useLayoutEffect(() => {
    if (expanded && focusOnOpen.current) {
      input.current?.focus({ preventScroll: true });
      focusOnOpen.current = false;
    }
  }, [expanded]);

  useEffect(() => {
    if (!expanded || value) return;
    function outside(event: MouseEvent) {
      if (
        event.target instanceof Node &&
        !root.current?.contains(event.target)
      ) {
        setAnimate(event.detail > 0);
        setExpanded(false);
      }
    }
    document.addEventListener("click", outside, true);
    return () => document.removeEventListener("click", outside, true);
  }, [expanded, value]);

  function open(pointer: boolean) {
    if (expanded) {
      input.current?.focus({ preventScroll: true });
      input.current?.select();
      return;
    }
    focusOnOpen.current = true;
    setAnimate(pointer);
    setExpanded(true);
  }

  function close(pointer: boolean) {
    setAnimate(pointer);
    setExpanded(false);
    trigger.current?.focus({ preventScroll: true });
  }

  const motion = animate
    ? " motion-safe:duration-250 motion-safe:ease-settle motion-safe:transition-[translate,opacity,clip-path,visibility]"
    : "";
  const travel = expanded
    ? " @lg:-translate-x-36 @min-[54rem]:-translate-x-56"
    : "";

  return (
    <>
      <div
        className={
          "flex items-center gap-1.5 @min-[46rem]:gap-2" +
          motion +
          travel +
          (expanded
            ? " @max-lg:invisible @max-lg:-translate-x-4 @max-lg:opacity-0"
            : "")
        }
      >
        {children}
      </div>
      <div
        ref={root}
        className="relative size-8 shrink-0"
        onKeyDown={(event) => {
          if (event.key === "Escape" && expanded) {
            event.preventDefault();
            if (value) {
              change("");
              input.current?.focus();
            } else close(false);
          }
        }}
        onBlur={(event) => {
          if (
            !value &&
            event.relatedTarget instanceof Element &&
            !event.currentTarget.contains(event.relatedTarget) &&
            event.relatedTarget.matches(":focus-visible")
          ) {
            setAnimate(false);
            setExpanded(false);
          }
        }}
      >
        <div
          aria-hidden={!expanded}
          inert={!expanded}
          className={
            "absolute inset-y-0 right-0 flex w-[calc(100cqw-1rem)] items-center rounded-tool border border-ink/20 bg-(--color-surface) pr-0.5 pl-8 text-ink shadow-sm focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100 focus-within:ring-inset @lg:w-44 @min-[54rem]:w-64 dark:border-black/40 dark:focus-within:ring-violet-500/20" +
            motion +
            (expanded
              ? " [clip-path:inset(-3px_round_var(--radius-tool))]"
              : " pointer-events-none opacity-0 [clip-path:inset(0_0_0_calc(100%-2rem)_round_var(--radius-tool))]")
          }
        >
          <input
            ref={input}
            id={id}
            type="search"
            value={value}
            aria-label={label}
            placeholder={label}
            onChange={(e) => change(e.target.value)}
            className="min-w-0 flex-1 text-base outline-none @lg:text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            aria-label={value ? "Clear search" : "Collapse search"}
            className="grid size-6 shrink-0 place-items-center rounded-md text-ink/65 hover:bg-ink/10 hover:text-ink"
            onClick={(e) => {
              if (value) {
                change("");
                input.current?.focus();
              } else close(e.detail > 0);
            }}
          >
            <X size={14} />
          </button>
        </div>
        <button
          ref={trigger}
          data-window-search=""
          aria-label={label}
          title={label}
          aria-expanded={expanded}
          aria-controls={id}
          aria-keyshortcuts="Meta+f Control+f"
          tabIndex={expanded ? -1 : 0}
          onClick={(e) => open(e.detail > 0)}
          className={
            "relative grid size-8 place-items-center rounded-tool border" +
            motion +
            travel +
            (expanded
              ? " border-transparent text-violet-800 @max-lg:translate-x-[calc(3rem-100cqw)] dark:text-violet-300"
              : " border-ink/15 bg-(--color-surface) text-ink shadow-sm hover:bg-violet-50 hover:text-violet-900 dark:border-black/35 dark:hover:bg-violet-500/18 dark:hover:text-violet-200")
          }
        >
          <Search size={16} />
        </button>
      </div>
    </>
  );
}
