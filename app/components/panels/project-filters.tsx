import { IllustrationControl } from "./illustration-motion";
import { Select } from "@base-ui/react/select";
import {
  Boxes,
  Check,
  ChevronDown,
  Layers,
  LayoutGrid,
  List,
  School,
  Search,
  X,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { organization } from "@/app/data/club";
import { categories, type Project } from "@/app/data/projects";

const sources = [
  { name: "All sources", icon: Layers },
  { name: "DevClub", icon: Boxes },
  { name: "Campus", icon: School },
] as const;
export type Source = (typeof sources)[number]["name"];
export const projectSource = (project: Project) =>
  project.owner === organization ? "DevClub" : "Campus";
const groups = ["All", ...categories] as const;
export type Category = (typeof groups)[number];

function SourcePicker({
  owner,
  onChange,
  projects,
}: {
  owner: Source;
  onChange: (value: Source) => void;
  projects: readonly Project[];
}) {
  const [keyboard, setKeyboard] = useState(false);
  const Symbol = sources.find((item) => item.name === owner)?.icon ?? Layers;
  return (
    <Select.Root<Source>
      value={owner}
      modal={false}
      onValueChange={(value) => {
        if (value) onChange(value);
      }}
    >
      <Select.Trigger
        aria-label="Project source"
        onPointerDownCapture={() => setKeyboard(false)}
        onKeyDownCapture={() => setKeyboard(true)}
        className="group flex h-10 grow items-center gap-1.5 rounded-md border border-ink/15 bg-white px-3 text-sm font-medium shadow-sm transition-colors hover:border-ink/35 focus-visible:transition-none data-popup-open:border-violet-500 data-popup-open:ring-2 data-popup-open:ring-violet-100 @min-[34rem]:w-46 @min-[34rem]:grow-0"
      >
        <Symbol className="size-4 text-[#8050a3]" />
        <Select.Value>{owner}</Select.Value>
        <ChevronDown
          className={
            "ml-auto size-4 text-ink/60 group-data-popup-open:rotate-180 " +
            (keyboard
              ? ""
              : "motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle")
          }
        />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner
          sideOffset={6}
          align="end"
          alignItemWithTrigger={false}
          className="z-[200]"
        >
          <Select.Popup
            className={
              "w-[max(10.5rem,var(--anchor-width))] max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg border border-ink/15 bg-white p-1 shadow-menu data-ending-style:opacity-0 data-starting-style:opacity-0 " +
              (keyboard
                ? ""
                : "transition-[opacity,scale] duration-150 ease-out motion-safe:data-ending-style:scale-95 motion-safe:data-starting-style:scale-95")
            }
          >
            <Select.List className="max-h-(--available-height) overflow-y-auto overscroll-contain">
              {sources.map(({ name, icon: Icon }) => (
                <Select.Item
                  key={name}
                  value={name}
                  className="flex min-h-10 cursor-pointer items-center gap-1 rounded-md px-2 text-sm font-medium text-ink outline-none select-none data-highlighted:bg-violet-50 data-selected:text-violet-900"
                >
                  <Icon className="size-4 text-[#8050a3]" />
                  <Select.ItemText>{name}</Select.ItemText>
                  <span
                    aria-hidden="true"
                    className="ml-auto text-xs text-ink/60 tabular-nums"
                  >
                    {
                      projects.filter(
                        (p) =>
                          name === "All sources" || projectSource(p) === name,
                      ).length
                    }
                  </span>
                  <span className="size-4">
                    <Select.ItemIndicator>
                      <Check className="size-4" />
                    </Select.ItemIndicator>
                  </span>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

function Slider({
  label,
  items,
  index,
  onChange,
  small = false,
}: {
  label: string;
  items: { name: string; content: ReactNode }[];
  index: number;
  onChange: (index: number) => void;
  small?: boolean;
}) {
  const reduced = useReducedMotion();
  const pointer = useRef(false);
  const position = useSpring(index, {
    stiffness: 620,
    damping: 42,
    mass: 0.7,
    restDelta: 0.001,
  });
  const clipPath = useTransform(position, (value) => {
    const width = 100 / items.length;
    const start = Math.max(0, Math.min(items.length - 1, value)) * width;
    return `inset(0 ${100 - width - start}% 0 ${start}% round 5px)`;
  });
  useLayoutEffect(() => {
    if (reduced || !pointer.current) position.jump(index);
    else position.set(index);
    pointer.current = false;
  }, [index, position, reduced]);
  const row = small ? "grid grid-cols-2" : "grid grid-cols-5";
  const item =
    "flex min-w-0 items-center justify-center gap-1.5 font-medium " +
    (small
      ? "size-8"
      : "min-h-9 text-[11px] @min-[21rem]:text-xs @min-[30rem]:text-sm");
  return (
    <div
      role="group"
      aria-label={label}
      className={
        "rounded-lg border border-ink/15 bg-white p-[3px] shadow-sm " +
        (small
          ? "shrink-0"
          : "w-full min-w-0 @min-[42rem]:max-w-[34rem] @min-[42rem]:flex-1")
      }
    >
      <div className={"relative " + row}>
        {items.map(({ name, content }, i) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={i === index}
            className={
              item +
              " rounded-md text-ink/75 hover:bg-violet-50 focus-visible:outline-offset-1"
            }
            onClick={(event) => {
              pointer.current = i !== index && event.detail > 0;
              onChange(i);
            }}
            onKeyDown={(event) => {
              const offset =
                event.key === "ArrowLeft"
                  ? -1
                  : event.key === "ArrowRight"
                    ? 1
                    : 0;
              if (!offset && event.key !== "Home" && event.key !== "End")
                return;
              event.preventDefault();
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? items.length - 1
                    : (i + offset + items.length) % items.length;
              pointer.current = false;
              onChange(next);
              event.currentTarget.parentElement
                ?.querySelectorAll("button")
                [next]?.focus({ preventScroll: true });
            }}
          >
            {content}
          </button>
        ))}
        <motion.div
          aria-hidden="true"
          data-slider=""
          style={{ clipPath }}
          className={
            "pointer-events-none absolute inset-0 " +
            row +
            (small
              ? " bg-violet-100 text-violet-900"
              : " bg-[#8050a3] text-white")
          }
        >
          {items.map(({ name, content }) => (
            <span key={name} className={item}>
              {content}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

type FilterProps = {
  query: string;
  setQuery: (value: string) => void;
  owner: Source;
  setOwner: (value: Source) => void;
  category: Category;
  setCategory: (value: Category) => void;
  compact: boolean;
  setCompact: (value: boolean) => void;
  matches: readonly Project[];
  count: number;
};

export function ProjectFilters({
  query,
  setQuery,
  owner,
  setOwner,
  category,
  setCategory,
  compact,
  setCompact,
  matches,
  count,
}: FilterProps) {
  const search = useRef<HTMLInputElement>(null);
  const fromOwner = matches.filter(
    (p) => owner === "All sources" || projectSource(p) === owner,
  );
  const items = groups.map((name) => ({
    name,
    content: (
      <>
        {name}
        <span className="hidden text-xs tabular-nums opacity-75 @min-[36rem]:inline">
          {
            fromOwner.filter((p) => name === "All" || name === p.category)
              .length
          }
        </span>
      </>
    ),
  }));
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex h-10 min-w-0 basis-full items-center gap-2 rounded-md border border-ink/15 bg-white px-3 shadow-sm focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100 @min-[34rem]:flex-1">
          <Search className="size-4 shrink-0 text-ink/55" />
          <input
            ref={search}
            type="search"
            aria-label="Search projects"
            placeholder="Search by project or tech"
            className="min-w-0 flex-1 text-base focus-visible:outline-none @min-[34rem]:text-sm [&::-webkit-search-cancel-button]:hidden"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape" && query) {
                e.preventDefault();
                setQuery("");
              }
            }}
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              className="rounded p-1 hover:bg-ink/5"
              onClick={() => {
                setQuery("");
                search.current?.focus();
              }}
            >
              <X className="size-4" />
            </button>
          )}
        </div>
        <SourcePicker
          owner={owner}
          onChange={setOwner}
          projects={matches.filter(
            (p) => category === "All" || p.category === category,
          )}
        />
        <Slider
          small
          label="Project layout"
          items={[
            { name: "Grid view", content: <LayoutGrid className="size-4" /> },
            { name: "List view", content: <List className="size-4" /> },
          ]}
          index={Number(compact)}
          onChange={(i) => setCompact(i === 1)}
        />
        <IllustrationControl />
      </div>
      <div className="my-4 flex flex-wrap items-center justify-between gap-2">
        <Slider
          label="Project category"
          items={items}
          index={groups.indexOf(category)}
          onChange={(i) => setCategory(groups[i])}
        />
        <span role="status" className="text-sm text-ink/65 tabular-nums">
          {count} {count === 1 ? "project" : "projects"}
        </span>
      </div>
    </>
  );
}
