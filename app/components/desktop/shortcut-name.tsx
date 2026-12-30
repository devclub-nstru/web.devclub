import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useDesktop } from "@/app/context/desktop-state";
import { nameError, nameLimit } from "@/app/lib/icon-layout";
import type { Shortcut } from "@/app/components/ui/icons";

export function ShortcutName({
  id,
  position,
  finish,
  dismiss,
}: {
  id: Shortcut;
  position: CSSProperties;
  finish: () => void;
  dismiss: () => void;
}) {
  const { items, label, change } = useDesktop();
  const [name, setName] = useState(label(id));
  const input = useRef<HTMLTextAreaElement>(null);
  const finished = useRef(false);
  const error = nameError(name, items, id);
  useLayoutEffect(() => {
    input.current?.focus({ preventScroll: true });
    input.current?.select();
  }, []);
  function end(save: boolean, returnFocus: boolean) {
    if (finished.current) return;
    finished.current = true;
    if (save && !error && name.trim() !== label(id))
      change(id, { name: name.trim() });
    if (returnFocus) finish();
    else dismiss();
  }
  return (
    <div
      style={position}
      className="absolute z-20 flex w-24 flex-col items-center pt-13"
    >
      <textarea
        ref={input}
        aria-label="Name"
        rows={1}
        maxLength={nameLimit}
        value={name}
        spellCheck={false}
        aria-invalid={!!error}
        aria-describedby={error ? "name-error" : undefined}
        onChange={(event) =>
          setName(event.target.value.replace(/[\r\n]+/g, " "))
        }
        onBlur={() => end(true, false)}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          if (event.key !== "Enter" && event.key !== "Escape") return;
          event.preventDefault();
          if (event.key === "Escape") end(false, true);
          else if (!error) end(true, true);
        }}
        className="pointer-events-auto field-sizing-content max-h-12 w-fit max-w-29 min-w-12 resize-none rounded-sm border border-white/70 bg-slate-800/95 px-1 py-px text-center text-xs/3.5 font-medium break-all text-white ring-3 ring-sky-500/80 transition-opacity duration-100 ease-out outline-none selection:bg-blue-500 selection:text-white focus-visible:outline-none aria-invalid:ring-red-400 motion-safe:starting:opacity-70"
      />
      {error && (
        <span
          id="name-error"
          role="status"
          data-chrome=""
          className="absolute bottom-full w-28 rounded-md bg-paper p-1 text-center text-xs text-red-800 shadow-md dark:text-red-300"
        >
          {error}
        </span>
      )}
    </div>
  );
}
