import { useState } from "react";
import { shortcuts } from "./content";
import { Icon, type Shortcut } from "./icons";

export type Panel = Shortcut | "Search" | "Menu";
const row =
  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-start font-medium transition-[background-color,scale,opacity] duration-150 ease-out hover:bg-ink/6 active:opacity-80 motion-safe:active:not-focus-visible:scale-[0.99]";
export function Contents({
  panel,
  open,
}: {
  panel: Panel;
  open: (item: Panel) => void;
}) {
  const [query, setQuery] = useState("");
  if (panel === "Search" || panel === "Menu") {
    const matches = shortcuts.filter((item) =>
      item.toLowerCase().includes(query.trim().toLowerCase()),
    );
    return (
      <>
        {panel === "Search" && (
          <input
            type="search"
            aria-label="Search shortcuts"
            className="mb-3 w-full rounded-lg border px-3 py-2"
            placeholder="Search shortcuts…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matches.length) open(matches[0]);
            }}
          />
        )}
        <div className="grid grid-cols-1 @min-[24rem]:grid-cols-2">
          {matches.map((item) => (
            <button className={row} key={item} onClick={() => open(item)}>
              <Icon name={item} />
              {item}
            </button>
          ))}
        </div>
        {!matches.length && <p role="status">No matching shortcuts.</p>}
      </>
    );
  }
  return null;
}
