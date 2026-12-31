import { useSite } from "@/app/context/site";
import { useWindowHistory } from "@/app/context/window-history";
import { ChevronRight, RotateCcw } from "@/app/components/ui/doodles";
import {
  ProjectFilters,
  projectSource,
  type Category,
  type Source,
} from "./project-filters";
import { useLayoutEffect, useRef, useState } from "react";
import { type Project } from "@/app/data/projects";
import { ProjectDetails } from "./project-details";
import { IllustrationPlayback } from "./illustration-motion";
import { ProjectArt } from "./project-art";

function ProjectCard({
  project,
  compact,
  onOpen,
}: {
  project: Project;
  compact: boolean;
  onOpen: (trigger: HTMLButtonElement, pointer: boolean) => void;
}) {
  return (
    <li
      className={
        "group relative flex min-w-0 overflow-hidden rounded-lg border border-ink/15 bg-(--color-surface) shadow-sm transition-colors duration-150 focus-within:border-violet-500 hover:border-violet-400 dark:border-black/35 " +
        (compact ? "items-center gap-3 p-3" : "flex-col")
      }
    >
      <ProjectArt project={project} compact={compact} />
      <div className={"flex min-w-0 flex-1 flex-col " + (compact ? "" : "p-4")}>
        <div className="mb-1 flex flex-wrap items-center gap-x-2 text-xs font-medium text-ink/65">
          <span>{projectSource(project)}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="text-ink/80">{project.stage}</span>
        </div>
        <h4>
          <button
            type="button"
            onClick={(event) => onOpen(event.currentTarget, event.detail > 0)}
            className="text-left text-lg/tight font-medium tracking-tight after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-blue-700"
          >
            {project.name}
          </button>
        </h4>
        <p className="mt-1 text-sm/relaxed text-ink/75">{project.summary}</p>
        {!compact && (
          <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded border border-ink/10 bg-paper px-1.5 py-0.5 text-xs text-ink/75"
              >
                {tag}
              </span>
            ))}
            <ChevronRight className="ml-auto size-4 text-ink/60 group-hover:text-violet-800 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 dark:group-hover:text-violet-300" />
          </div>
        )}
      </div>
      {compact && (
        <ChevronRight className="size-4 shrink-0 text-ink/60 group-hover:text-violet-800 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 dark:group-hover:text-violet-300" />
      )}
    </li>
  );
}

export function Projects() {
  const { catalog, copy } = useSite();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [owner, setOwner] = useState<Source>("All sources");
  const [compact, setCompact] = useState(false);
  const {
    value: selected,
    visit,
    pointer: animateOpen,
    index,
  } = useWindowHistory<Project | undefined>(undefined);
  const area = useRef<HTMLElement>(null);
  const lastCard = useRef<HTMLButtonElement | null>(null);
  const positions = useRef<number[]>([]);
  useLayoutEffect(() => {
    const viewport = area.current?.closest<HTMLElement>("[data-window-scroll]");
    if (!viewport) return;
    viewport.scrollTop = positions.current[index] ?? 0;
    if (selected) {
      area.current?.querySelector("h3")?.focus({ preventScroll: true });
    } else if (lastCard.current?.isConnected) {
      lastCard.current.focus({ preventScroll: true });
      lastCard.current.scrollIntoView({ block: "nearest" });
    }
    function save() {
      if (viewport) positions.current[index] = viewport.scrollTop;
    }
    viewport.addEventListener("scroll", save, { passive: true });
    return () => viewport.removeEventListener("scroll", save);
  }, [selected, index]);
  function explore(item: Project, pointer: boolean) {
    positions.current.length = index + 1;
    visit(item, pointer);
  }
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = catalog.filter((project) => {
    const text = [
      project.name,
      project.repo,
      project.category,
      project.stage,
      project.timeline,
      project.license,
      project.tagline,
      project.audience,
      ...project.domains,
      project.summary,
      project.overview,
      ...project.highlights,
      ...project.tags,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => text.includes(term));
  });
  const results = matches.filter(
    (project) =>
      (category === "All" || category === project.category) &&
      (owner === "All sources" || owner === projectSource(project)),
  );
  useLayoutEffect(() => {
    const viewport = area.current?.closest("[data-window-scroll]");
    if (viewport) viewport.scrollTop = 0;
  }, [query, category, owner, compact]);
  function reset() {
    setQuery("");
    setCategory("All");
    setOwner("All sources");
  }
  return (
    <IllustrationPlayback>
      <article
        ref={area}
        className="mx-auto max-w-6xl px-3 py-4 @min-[21rem]:px-4 @xl:px-7 @xl:pt-7 @xl:pb-6 @min-[52rem]:px-[6.5%] @min-[52rem]:pt-9"
      >
        {selected && (
          <div
            key={index}
            className={
              animateOpen
                ? "motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0"
                : undefined
            }
          >
            <ProjectDetails
              key={selected.repo}
              explore={explore}
              project={selected}
            />
          </div>
        )}
        <div hidden={!!selected}>
          {!selected && (
            <ProjectFilters
              query={query}
              setQuery={setQuery}
              owner={owner}
              setOwner={setOwner}
              category={category}
              setCategory={setCategory}
              compact={compact}
              setCompact={setCompact}
              matches={matches}
            />
          )}
          <ul
            className={
              compact
                ? "grid gap-2"
                : "grid gap-4 @min-[34rem]:grid-cols-2 @min-[54rem]:grid-cols-3"
            }
          >
            {results.map((project) => (
              <ProjectCard
                project={project}
                key={project.repo}
                compact={compact}
                onOpen={(trigger, pointer) => {
                  lastCard.current = trigger;
                  explore(project, pointer);
                }}
              />
            ))}
          </ul>
          {!results.length && (
            <div className="grid justify-items-center gap-4 rounded-xl border border-dashed border-ink/20 bg-(--color-surface) px-5 py-10 text-center shadow-sm dark:border-black/35">
              <div className="space-y-1">
                <h4 className="text-xl font-semibold tracking-tight">
                  {copy["projects"]["0 repos found Not even inside"]}{" "}
                  <code className="rounded bg-paper px-1.5 py-0.5 text-[#75469b] dark:text-violet-300">
                    {copy["projects"]["node modules"]}
                  </code>
                  .
                </h4>
                <p className="text-sm text-ink/70">
                  {copy["projects"]["We checked every branch stashed commit"]}
                </p>
              </div>
              <div className="w-full max-w-md rounded-lg border border-ink/15 bg-paper px-4 py-3 text-left font-mono text-xs/relaxed wrap-anywhere text-ink/80 dark:border-black/35">
                <p className="font-medium text-[#75469b] dark:text-violet-300">
                  {copy["projects"]["git grep"]}{" "}
                  {query.trim()
                    ? `"${query.trim().length > 28 ? query.trim().slice(0, 28) + "…" : query.trim()}"`
                    : "--all"}
                </p>
                <p>
                  {copy["projects"]["fatal zero student repos survived that"]}
                </p>
                <p className="text-ink/55">
                  {copy["projects"]["hint blame a typo bribe the"]}
                </p>
              </div>
              <button
                type="button"
                className="inline-flex min-h-9 items-center justify-center gap-2 rounded-md border border-ink/20 bg-tangerine px-3.5 text-sm font-medium text-ink shadow-sm transition-colors duration-150 hover:border-ink/35 hover:bg-orange-300 focus-visible:transition-none dark:border-black/40 dark:text-paper [&>svg]:size-4"
                onClick={reset}
              >
                <RotateCcw />
                {copy["projects"]["Reset filters"]}
              </button>
            </div>
          )}
        </div>
      </article>
    </IllustrationPlayback>
  );
}
