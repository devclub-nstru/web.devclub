import { Menu } from "@base-ui/react/menu";
import { useState } from "react";
import { sections } from "./content";
import { Glyph, Icon } from "./icons";

type Topic = keyof typeof sections;
type Entry = { title: string; topic: Topic; heading: string; related: Topic[] };
const entries: Entry[] = [
  {
    title: "About",
    topic: "About",
    heading: "The club",
    related: ["Campus", "Community", "FAQ"],
  },
  {
    title: "Projects",
    topic: "Projects",
    heading: "Get involved",
    related: ["Resources", "Community"],
  },
  {
    title: "Events",
    topic: "Events",
    heading: "Plan your visit",
    related: ["Campus", "Newsletter", "FAQ"],
  },
  {
    title: "Resources",
    topic: "Resources",
    heading: "Explore",
    related: ["Projects", "FAQ"],
  },
  {
    title: "Community",
    topic: "Community",
    heading: "Stay connected",
    related: ["Newsletter", "Events", "Campus"],
  },
  {
    title: "Join DevClub",
    topic: "Community",
    heading: "Before you join",
    related: ["About", "Projects", "FAQ"],
  },
];
const labels: Record<Topic, string> = {
  About: "About DevClub",
  Projects: "Browse projects",
  Events: "Workshops & hackathons",
  Resources: "Learning resources",
  Community: "Join the community",
  Newsletter: "Club newsletter",
  Campus: "Find our campus",
  FAQ: "Frequently asked questions",
};
function LinkIcon({ href }: { href: string }) {
  if (href.endsWith("/Open-Source-Tracker-NST"))
    return (
      <span className="text-blue-600">
        <Glyph name="chart" />
      </span>
    );
  if (href.endsWith("/tekron-2.0-APK"))
    return (
      <span className="text-orange-600">
        <Glyph name="ticket" />
      </span>
    );
  if (href.endsWith("/cluster-watch"))
    return (
      <span className="text-teal-600">
        <Glyph name="pulse" />
      </span>
    );
  if (href.startsWith("mailto:"))
    return (
      <span className="text-orange-700">
        <Glyph name="mail" />
      </span>
    );
  if (href.startsWith("https://github.com"))
    return (
      <span className="text-violet-600">
        <Glyph name="github" />
      </span>
    );
  return (
    <span className="text-blue-600">
      <Glyph name="external" />
    </span>
  );
}
const row =
  "flex min-h-10 cursor-pointer items-center gap-2.5 rounded-sm px-2.5 text-sm outline-none transition-colors duration-100 select-none data-highlighted:bg-ink/6 active:bg-ink/10 [&>svg]:size-5 [&>svg]:drop-shadow-none";
const heading =
  "px-2.5 pt-1 pb-1 text-[11px] font-semibold tracking-wider text-ink/60 uppercase";
const button =
  "h-10 rounded-sm px-2 py-2 text-sm font-normal transition-[background-color,scale] duration-150 ease-out hover:bg-ink/6 data-popup-open:bg-ink/8 motion-safe:active:not-focus-visible:scale-97 lg:px-3 lg:text-[15px]";
const join =
  "ml-auto inline-flex h-10 shrink-0 items-center gap-2 rounded-md border border-orange-800/25 bg-tangerine px-3 py-1.5 text-sm font-medium shadow-sm transition-[background-color,scale] duration-150 ease-out hover:bg-orange-300 data-popup-open:bg-orange-300 motion-safe:active:not-focus-visible:scale-97";

export function Navigation({ open }: { open: (id: Topic) => void }) {
  const [active, setActive] = useState<string>();
  return (
    <nav
      aria-label="Main"
      className="pointer-events-auto hidden min-w-0 flex-1 items-center desktop:flex"
    >
      {entries.map(({ title, topic, heading: group, related }) => {
        const links = sections[topic].links;
        const isJoin = title === "Join DevClub";
        return (
          <Menu.Root
            key={title}
            modal={false}
            open={active === title}
            onOpenChange={(show, details) => {
              if (
                show &&
                details.reason === "trigger-press" &&
                details.event.type !== "keydown"
              )
                return;
              if (
                show &&
                details.reason === "trigger-hover" &&
                !matchMedia("(hover:hover) and (pointer:fine)").matches
              )
                return;
              setActive((previous) =>
                show ? title : previous === title ? undefined : previous,
              );
            }}
          >
            <Menu.Trigger
              openOnHover
              delay={active ? 35 : 100}
              closeDelay={120}
              className={isJoin ? join : button}
              onClick={(event) => {
                if (!event.detail) {
                  setActive(active === title ? undefined : title);
                  return;
                }
                setActive(undefined);
                open(topic);
              }}
            >
              {title}
              {isJoin && <Glyph name="external" />}
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner
                align={isJoin ? "end" : "start"}
                sideOffset={18}
                collisionPadding={10}
                className="z-50"
              >
                <Menu.Popup
                  aria-label={title}
                  className="relative w-72 origin-(--transform-origin) rounded-md border border-ink/10 bg-paper text-ink shadow-menu transition-[opacity,scale,translate] duration-200 ease-settle outline-none data-ending-style:opacity-0 data-ending-style:duration-100 data-starting-style:opacity-0 motion-safe:data-ending-style:scale-96 motion-safe:data-starting-style:scale-96"
                >
                  <Menu.Arrow
                    aria-hidden="true"
                    className="pointer-events-none -top-[9px] h-2.5 w-5 -translate-x-px text-paper drop-shadow-[0_-1px_0_rgba(27,33,25,0.12)] data-[side=top]:hidden"
                  >
                    <svg
                      viewBox="0 0 20 10"
                      fill="currentColor"
                      className="size-full"
                    >
                      <path d="M0 10 9.3 1.3a1 1 0 0 1 1.4 0L20 10Z" />
                    </svg>
                  </Menu.Arrow>
                  <div className="max-h-(--available-height) overflow-y-auto overscroll-contain p-1">
                    <Menu.Item
                      className={row + " font-medium"}
                      onClick={() => open(topic)}
                    >
                      <Icon name={topic} />
                      {labels[topic]}
                    </Menu.Item>
                    {links && (
                      <Menu.Group className="my-1 border-y border-ink/15 py-1.5">
                        <Menu.GroupLabel className={heading}>
                          {topic === "Projects"
                            ? "Repositories"
                            : topic === "Resources"
                              ? "Get started"
                              : topic === "Community"
                                ? "Ways to join"
                                : "Links"}
                        </Menu.GroupLabel>
                        {links.map(([name, href]) => (
                          <Menu.LinkItem className={row} key={href} href={href}>
                            <LinkIcon href={href} />
                            {name}
                          </Menu.LinkItem>
                        ))}
                      </Menu.Group>
                    )}
                    <Menu.Group>
                      <Menu.GroupLabel className={heading}>
                        {group}
                      </Menu.GroupLabel>
                      {related.map((id) => (
                        <Menu.Item
                          key={id}
                          className={row}
                          onClick={() => open(id)}
                        >
                          <Icon name={id} />
                          {labels[id]}
                        </Menu.Item>
                      ))}
                    </Menu.Group>
                  </div>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        );
      })}
    </nav>
  );
}
