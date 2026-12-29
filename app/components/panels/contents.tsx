import { Newsletter } from "./newsletter";
import { Cloud } from "./cloud";
import { Community } from "./community";
import { About } from "./about";
import { useState } from "react";
import { Events } from "./events";
import { Resources } from "./resources";
import { Projects } from "./projects";
import { sections } from "@/app/data/content";
import { useDesktop } from "@/app/context/desktop-state";
import { Glyph, Icon, type Shortcut } from "@/app/components/ui/icons";

export type Panel = Shortcut | "Search" | "Menu" | "Join DevClub";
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
  if (panel === "Newsletter") return <Newsletter />;
  if (panel === "Cloud") return <Cloud />;
  if (panel === "Community") return <Community />;
  if (panel === "Resources") return <Resources />;
  if (panel === "Events") return <Events />;
  if (panel === "Projects") return <Projects />;
  if (panel === "About") return <About />;
  if (panel === "Trash") return <TrashContents />;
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
        <div className="grid grid-cols-1 @sm:grid-cols-2">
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
  const section = sections[panel === "Join DevClub" ? "Community" : panel];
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

function TrashContents() {
  const { items, restore } = useDesktop();
  const removed = items.filter((item) => item.trashed);
  if (!removed.length)
    return (
      <div className="grid justify-items-center gap-2 py-8 text-center">
        <Icon name="Trash" />
        <h3 className="text-lg font-medium">Trash is empty</h3>
        <p className="text-sm text-ink/75">
          Shortcuts you move to Trash will appear here.
        </p>
      </div>
    );
  return (
    <>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span>
          {removed.length} {removed.length === 1 ? "shortcut" : "shortcuts"}
        </span>
        <button
          className="rounded-lg px-3 py-2 font-medium hover:bg-ink/6 active:bg-ink/10"
          onClick={() => restore()}
        >
          Restore all
        </button>
      </div>
      <ul className="divide-y divide-ink/10 border-t border-ink/10">
        {removed.map(({ id, name }) => (
          <li key={id} className="flex items-center gap-3 py-3">
            <Icon name={id} />
            <div className="min-w-0 flex-1 wrap-anywhere">
              {name}
              {name !== id && <p className="text-xs text-ink/70">{id}</p>}
            </div>
            <button
              aria-label={`Restore ${name}`}
              onClick={() => restore(id)}
              className="flex shrink-0 items-center gap-2 rounded-lg border border-ink/15 px-3 py-2 text-sm shadow-sm hover:bg-ink/5 active:bg-ink/10 [&>svg]:size-4"
            >
              <Glyph name="undo" />
              Restore
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
