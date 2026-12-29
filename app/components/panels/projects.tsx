import { useWindowHistory } from "@/app/context/window-history";
import { Search, ArrowUpRight, ChevronRight } from "lucide-react";
import {
  ProjectFilters,
  projectSource,
  type Category,
  type Source,
} from "./project-filters";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import fox from "@/app/icon.svg";
import { organization } from "@/app/data/club";
import { catalog, type Project } from "@/app/data/projects";
import { Glyph } from "@/app/components/ui/icons";
import { ProjectDetails } from "./project-details";
import { IllustrationPlayback } from "./illustration-motion";
import { ProjectArt } from "./project-art";

const button =
  "inline-flex min-h-9 items-center justify-center gap-2 rounded-md border border-ink/15 bg-white px-3 text-sm font-medium shadow-sm transition-colors duration-150 hover:border-ink/35 hover:bg-paper focus-visible:transition-none [&>svg]:size-4";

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
        "group relative flex min-w-0 overflow-hidden rounded-lg border border-ink/15 bg-white shadow-sm transition-colors duration-150 focus-within:border-violet-500 hover:border-violet-400 " +
        (compact ? "items-center gap-3 p-3" : "flex-col")
      }
    >
      <ProjectArt project={project} compact={compact} />
      <div className={"flex min-w-0 flex-1 flex-col " + (compact ? "" : "p-4")}>
        <div className="mb-1 flex flex-wrap items-center gap-x-2 text-xs font-medium text-ink/65">
          <span>{projectSource(project)}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
        </div>
        <h4>
          <button
            type="button"
            onClick={(event) => onOpen(event.currentTarget, event.detail > 0)}
            className="text-left text-lg leading-tight font-medium tracking-tight after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-blue-700"
          >
            {project.name}
          </button>
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-ink/75">
          {project.summary}
        </p>
        {!compact && (
          <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
            {project.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded border border-ink/10 bg-paper px-1.5 py-0.5 text-xs text-ink/75"
              >
                {tag}
              </span>
            ))}
            <ChevronRight className="ml-auto size-4 text-ink/60 group-hover:text-violet-800 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5" />
          </div>
        )}
      </div>
      {compact && (
        <ChevronRight className="size-4 shrink-0 text-ink/60 group-hover:text-violet-800 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5" />
      )}
    </li>
  );
}

export function Projects() {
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
  function reset() {
    setQuery("");
    setCategory("All");
    setOwner("All sources");
  }
  return (
    <IllustrationPlayback>
      <article
        ref={area}
        className="mx-auto max-w-6xl px-3 py-4 @min-[21rem]:px-4 @min-[36rem]:px-7 @min-[36rem]:pt-7 @min-[36rem]:pb-6 @min-[52rem]:px-[6.5%] @min-[52rem]:pt-9"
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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xl font-semibold tracking-tight @min-[24rem]:text-2xl">
              <Image src={fox} width={37} height={35} alt="" />
              DevClub
              <span className="ml-1 hidden border-l border-ink/20 pl-3 text-sm font-medium tracking-normal text-ink/65 @min-[27rem]:inline">
                NST × RU
              </span>
            </div>
            <a href={organization + "?tab=repositories"} className={button}>
              <Glyph name="github" />
              GitHub
              <ArrowUpRight />
            </a>
          </div>
          <div className="my-4 @min-[36rem]:my-5">
            <h3 className="text-3xl leading-tight font-semibold tracking-tight @min-[52rem]:text-[2.4rem]">
              Student <span className="text-[#7553bb]">projects.</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/80 @min-[34rem]:text-base">
              Explore open-source work from DevClub and the wider NST community.
            </p>
          </div>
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
            count={results.length}
          />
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
            <div className="grid justify-items-center gap-3 rounded-lg border border-dashed border-ink/20 bg-white py-10 text-center">
              <Search className="size-7 text-ink/50" />
              <h4 className="text-lg font-medium">No matching projects</h4>
              <button className={button} onClick={reset}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      </article>
    </IllustrationPlayback>
  );
}
