import { useState } from "react";
import { github, sections } from "./content";
import { useDesktop } from "./desktop-state";
import { Glyph, Icon, type Shortcut } from "./icons";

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
  const { items } = useDesktop();
  if (panel === "Trash") return <p className="mb-3 leading-relaxed">Trash is empty.</p>;
  if (panel === "Search" || panel === "Menu") {
    const matches = items.filter(
      (item) =>
        !item.trashed &&
        item.name.toLowerCase().includes(query.trim().toLowerCase()),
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
              if (e.key === "Enter" && matches.length) open(matches[0].id);
            }}
          />
        )}
        <div className="grid grid-cols-1 @min-[24rem]:grid-cols-2">
          {matches.map(({ id: item, name }) => (
            <button className={row} key={item} onClick={() => open(item)}>
              <Icon name={item} />
              <span className="min-w-0 wrap-anywhere">{name}</span>
            </button>
          ))}
        </div>
        {!matches.length && <p role="status">No matching shortcuts.</p>}
      </>
    );
  }
  const section = sections[panel];
  return (
    <>
      <p className="mb-3 leading-relaxed">{section.description}</p>
      {panel === "FAQ" && (
        <>
          <h3 className="font-medium">Can I start as a beginner?</h3>
          <p className="mb-3">
            Yes. Open Resources and try the Open Source Dojo.
          </p>
          <h3 className="font-medium">How do I join?</h3>
          <p className="mb-3">Contact the team to ask about the next intake.</p>
        </>
      )}
      {panel === "Projects" && (
        <a className={row} href={github}>
          <Glyph name="github" />
          GitHub
        </a>
      )}
      {section.links?.map(([title, url]) => (
        <a
          key={url}
          className={row + " justify-between border-t border-current/15"}
          href={url}
        >
          {title}
          <Glyph name="external" />
        </a>
      ))}
    </>
  );
}

