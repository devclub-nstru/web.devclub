import { ArrowUp, Check, Copy } from "@/app/components/ui/doodles";
import { useEffect, useState } from "react";

const destinations = [
  ["Projects", "projects"],
  ["Contribute", "contribute"],
  ["Campus", "campus"],
  ["FAQ", "questions"],
] as const;

export function AboutNavigation({ back = false }: { back?: boolean }) {
  function jump(id: string, keyboard: boolean) {
    const target = document.getElementById("about-" + id);
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({
      block: "start",
      behavior:
        keyboard ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
    });
  }
  const button =
    "inline-flex min-h-8 items-center justify-center gap-1 rounded-tool px-1 text-xs @sm:text-sm font-medium text-ink/75 transition-colors duration-150 hover:bg-ink/5 hover:text-ink focus-visible:transition-none @min-[34rem]:px-3";
  if (back)
    return (
      <button
        className={button}
        onClick={(event) => jump("top", event.detail === 0)}
      >
        Back to top
        <ArrowUp className="size-4" />
      </button>
    );
  return (
    <nav
      aria-label="About sections"
      className="flex flex-1 flex-wrap items-center justify-between"
    >
      {destinations.map(([label, id]) => (
        <button
          key={id}
          className={button}
          onClick={(event) => jump(id, event.detail === 0)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

export function CopyButton({ label, value }: { label: string; value: string }) {
  const [result, setResult] = useState("");
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(""), 2400);
    return () => clearTimeout(timer);
  }, [result]);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setResult("Copied");
        } catch {
          setResult("Select the text to copy it");
        }
      }}
      className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded px-2 text-sm font-medium transition-colors hover:bg-ink/5"
    >
      {result === "Copied" ? (
        <Check className="size-4 shrink-0 text-teal-700" />
      ) : (
        <Copy className="size-4 shrink-0" />
      )}
      <span role="status">{result || label}</span>
    </button>
  );
}
