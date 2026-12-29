import { Menu } from "@base-ui/react/menu";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { MenuSurface } from "@/app/components/ui/menu-surface";
import { sections } from "@/app/data/content";
import { Glyph, Icon } from "@/app/components/ui/icons";

type Topic = keyof typeof sections;
type Entry = { title: string; topic: Topic; heading: string; related: Topic[] };
const entries: Entry[] = [
  {
    title: "About",
    topic: "About",
    heading: "The club",
    related: ["Cloud", "Community", "FAQ"],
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
    related: ["Cloud", "Newsletter", "FAQ"],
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
    related: ["Newsletter", "Events", "Cloud"],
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
  Community: "Meet the team",
  Newsletter: "Club newsletter",
  Cloud: "Cloud storage & tools",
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
  "h-10 rounded-sm px-2 py-2 text-sm font-normal transition-transform duration-150 ease-out motion-safe:active:not-focus-visible:scale-97 lg:px-3 lg:text-[15px]";
const join =
  "ml-auto inline-flex h-10 shrink-0 items-center gap-2 rounded-md border border-orange-800/25 bg-tangerine px-3 py-1.5 text-sm font-medium shadow-sm transition-transform duration-150 ease-out motion-safe:active:not-focus-visible:scale-97";

function horizontalPosition(style: CSSProperties | undefined) {
  if (typeof style?.left !== "number") return style;
  return { ...style, left: 0, translate: style.left + "px" };
}

function MenuContent({
  entry,
  open,
}: {
  entry: Entry;
  open: (id: Topic) => void;
}) {
  const { topic, heading: group, related } = entry;
  const links = sections[topic].links;
  return (
    <div className="max-h-(--available-height) overflow-y-auto overscroll-contain p-1">
      <Menu.Item className={row + " font-medium"} onClick={() => open(topic)}>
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
        <Menu.GroupLabel className={heading}>{group}</Menu.GroupLabel>
        {related.map((id) => (
          <Menu.Item key={id} className={row} onClick={() => open(id)}>
            <Icon name={id} />
            {labels[id]}
          </Menu.Item>
        ))}
      </Menu.Group>
    </div>
  );
}

type Phase = "closed" | "open" | "switch";

function MenuHighlight({
  entry,
  phase,
}: {
  entry: Entry | undefined;
  phase: Phase;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const highlight = ref.current;
    const nav = highlight?.parentElement;
    if (!highlight || !nav || !entry || phase === "closed") return;
    const buttons = Array.from(nav.querySelectorAll("button"));
    const target = buttons.find(
      (button) => button.dataset.section === entry.title,
    );
    if (!target) return;
    const align = () => {
      const bounds = target.getBoundingClientRect();
      if (!bounds.width) return;
      const x = bounds.left - nav.getBoundingClientRect().left;
      highlight.style.transform = `translateX(${x}px) scaleX(${bounds.width / highlight.offsetWidth})`;
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(nav);
    buttons.forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [entry, phase]);
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-highlight={phase}
      className="pointer-events-none absolute top-0 left-0 z-10 h-10 w-24 origin-left rounded-sm bg-ink/8 transition-opacity duration-150 ease-out data-[highlight=closed]:opacity-0 motion-safe:data-[highlight=switch]:transition-[transform,opacity] motion-safe:data-[highlight=switch]:duration-225 motion-safe:data-[highlight=switch]:ease-settle"
    />
  );
}

export function Navigation({
  open,
}: {
  open: (id: Topic | "Join DevClub") => void;
}) {
  const actions = useRef<Menu.Root.Actions>(null);
  const [phase, setPhase] = useState<Phase>("closed");
  return (
    <nav
      aria-label="Main"
      className="pointer-events-auto relative hidden min-w-0 flex-1 items-center desktop:flex"
    >
      <Menu.Root<Entry>
        actionsRef={actions}
        modal={false}
        onOpenChange={(show, details) => {
          if (
            show &&
            details.reason === "trigger-press" &&
            details.event.type !== "keydown" &&
            "detail" in details.event &&
            details.event.detail
          )
            return details.cancel();
          if (
            show &&
            details.reason === "trigger-hover" &&
            !matchMedia("(hover:hover) and (pointer:fine)").matches
          )
            return details.cancel();
          setPhase((previous) =>
            !show
              ? "closed"
              : previous !== "closed" && details.reason === "trigger-hover"
                ? "switch"
                : "open",
          );
        }}
      >
        {({ payload }) => (
          <>
            <MenuHighlight entry={payload} phase={phase} />
            {entries.map((entry) => {
              const isJoin = entry.title === "Join DevClub";
              return (
                <Menu.Trigger
                  key={entry.title}
                  data-section={entry.title}
                  payload={entry}
                  openOnHover
                  delay={phase === "closed" ? 100 : 25}
                  closeDelay={150}
                  className={isJoin ? join : button}
                  onClick={(event) => {
                    if (!event.detail) return;
                    actions.current?.close();
                    open(isJoin ? "Join DevClub" : entry.topic);
                  }}
                >
                  {entry.title}
                  {isJoin && <Glyph name="external" />}
                </Menu.Trigger>
              );
            })}
            <Menu.Portal>
              <Menu.Positioner
                align={payload?.title === "Join DevClub" ? "end" : "start"}
                sideOffset={18}
                collisionPadding={10}
                render={({ style, ...props }) => (
                  <div {...props} style={horizontalPosition(style)} />
                )}
                data-sliding={phase === "switch" || undefined}
                className="group/nav z-50 motion-safe:data-sliding:transition-[translate] motion-safe:data-sliding:duration-225 motion-safe:data-sliding:ease-settle"
              >
                <Menu.Popup
                  aria-label={payload?.title}
                  className="relative isolate w-72 origin-(--transform-origin) rounded-md border border-transparent text-ink transition-[opacity,scale] duration-200 ease-settle outline-none data-ending-style:pointer-events-none data-ending-style:opacity-0 data-ending-style:duration-100 data-starting-style:opacity-0 motion-safe:data-ending-style:scale-96 motion-safe:data-starting-style:scale-96"
                >
                  <Menu.Arrow
                    render={({ style, ...props }) => (
                      <div {...props} style={horizontalPosition(style)} />
                    )}
                    aria-hidden="true"
                    className="pointer-events-none -top-2.25 -ml-px h-2.5 w-5 text-paper drop-shadow-[0_-1px_0_rgba(27,33,25,0.12)] data-[side=top]:hidden motion-safe:group-data-sliding/nav:transition-[translate] motion-safe:group-data-sliding/nav:duration-225 motion-safe:group-data-sliding/nav:ease-settle"
                  >
                    <svg
                      viewBox="0 0 20 10"
                      fill="currentColor"
                      className="size-full"
                    >
                      <path d="M0 10 9.3 1.3a1 1 0 0 1 1.4 0L20 10Z" />
                    </svg>
                  </Menu.Arrow>

                  <MenuSurface>
                    <Menu.Viewport className="relative *:w-full *:transition-[opacity,translate] *:duration-150 *:ease-out *:data-ending-style:opacity-0 *:data-previous:pointer-events-none *:data-starting-style:opacity-0 motion-safe:data-[activation-direction~=left]:*:data-ending-style:translate-x-3 motion-safe:data-[activation-direction~=left]:*:data-starting-style:-translate-x-3 motion-safe:data-[activation-direction~=right]:*:data-ending-style:-translate-x-3 motion-safe:data-[activation-direction~=right]:*:data-starting-style:translate-x-3">
                      {payload && <MenuContent entry={payload} open={open} />}
                    </Menu.Viewport>
                  </MenuSurface>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </>
        )}
      </Menu.Root>
    </nav>
  );
}
