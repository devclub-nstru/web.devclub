import { HelpDesk } from "./help/help-desk";
import { Trash } from "./trash";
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
  if (panel === "FAQ") return <HelpDesk open={open} />;
  if (panel === "Newsletter") return <Newsletter />;
  if (panel === "Cloud") return <Cloud />;
  if (panel === "Community") return <Community />;
  if (panel === "Resources") return <Resources />;
  if (panel === "Events") return <Events />;
  if (panel === "Projects") return <Projects />;
  if (panel === "About") return <About />;
  if (panel === "Trash") return <Trash />;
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
