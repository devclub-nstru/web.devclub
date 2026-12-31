import { useSite } from "@/app/context/site";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  GitCommitHorizontal,
  Github,
} from "@/app/components/ui/doodles";

import { type Project } from "@/app/data/projects";
import { Glyph } from "@/app/components/ui/icons";
import { ProjectArt } from "./project-art";
import { projectSource } from "./project-filters";
import { ProjectWalkthrough } from "./project-walkthrough";
import { ProjectPreview } from "./project-preview";
import { chapterNumber, StudyNavigation } from "./study-navigation";

const link =
  "inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-md border border-ink/15 bg-(--color-surface) px-3 text-sm font-medium text-ink shadow-sm transition-colors hover:border-violet-400 hover:text-violet-900 focus-visible:transition-none dark:border-black/35 dark:hover:text-violet-200 [&>svg]:size-4 [&>svg]:shrink-0";
const inline =
  "inline-flex items-center gap-1 text-sm font-medium text-[#75469b] underline-offset-4 hover:underline dark:text-violet-300 [&>svg]:size-4 [&>svg]:shrink-0";

function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="space-y-3">
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

function Overview({ project, url }: { project: Project; url: string }) {
  const { copy } = useSite();

  return (
    <section
      data-chapter={0}
      className="grid items-center gap-3 pb-6 @min-[44rem]:grid-cols-[1.55fr_1fr] @min-[44rem]:gap-6 @min-[44rem]:pb-8"
    >
      <div className="grid min-w-0 gap-4">
        <div>
          <h3
            tabIndex={-1}
            className="text-3xl/tight font-semibold tracking-tight outline-none @min-[44rem]:text-[2.6rem]"
          >
            {project.name}
          </h3>
          <div className="mt-2 flex items-center gap-1.5 text-sm text-ink/65 [&>svg]:size-4 [&>svg]:shrink-0">
            <Glyph name="github" />
            <span>
              {project.owner.split("/").pop()} / {project.repo}
            </span>
          </div>
        </div>
        <p className="leading-relaxed text-pretty text-ink/80">
          {project.overview}
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-ink/20 bg-tangerine px-3 text-sm font-medium text-ink shadow-sm transition-colors hover:bg-orange-300 dark:border-black/40 dark:text-paper"
            href={url}
          >
            {copy["project-details"]["View repository"]} <Github size={16} />
          </a>
          <a className={link} href={url + "/issues"}>
            {copy["project-details"]["Issues"]} <ArrowUpRight />
          </a>
          <a className={link} href={url + "/pulls"}>
            {copy["project-details"]["Pull requests"]} <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="row-start-1 @min-[44rem]:row-auto [&_svg]:w-40 @min-[44rem]:[&_svg]:w-full @min-[44rem]:[&_svg]:max-w-72 [&>div]:h-auto [&>div]:py-2">
        <ProjectArt project={{ art: project.art }} />
      </div>
    </section>
  );
}

function Credits({ project }: { project: Project }) {
  const { copy, studies } = useSite();

  return (
    <>
      <p>
        {copy["project-details"]["Selected contributors to"]} {project.repo}{" "}
        {copy["project-details"]["from the"]} {project.owner.split("/").pop()}{" "}
        {copy["project-details"]["GitHub organization"]}
      </p>
      <div className="flex flex-wrap gap-2">
        {studies[project.repo].contributors.map((name) => (
          <a key={name} href={"https://github.com/" + name} className={link}>
            <Glyph name="github" />
            <span>@{name}</span>
          </a>
        ))}
      </div>
    </>
  );
}

export function ProjectDetails({
  project,
  explore,
}: {
  project: Project;
  explore: (project: Project, pointer: boolean) => void;
}) {
  const { studies, catalog, copy, chapters } = useSite();

  const study = studies[project.repo];
  const url = project.owner + "/" + project.repo;
  const related = catalog
    .filter(
      (item) =>
        item.category === project.category && item.repo !== project.repo,
    )
    .slice(0, 2);
  const content = [
    <Credits key="credits" project={project} />,
    <dl
      key="scope"
      className="grid gap-2.5 @min-[31rem]:grid-cols-2 @min-[45rem]:grid-cols-3"
    >
      {study.metrics.map(([value, label]) => (
        <div
          key={label}
          className="flex items-center justify-between gap-2 rounded-lg border border-ink/10 bg-(--color-surface) p-3 shadow-sm @min-[31rem]:flex-col-reverse @min-[31rem]:items-start @min-[31rem]:justify-end @min-[45rem]:p-4"
        >
          <dt className="text-xs font-medium text-ink/65 @min-[45rem]:text-sm">
            {label}
          </dt>
          <dd className="text-lg font-semibold tracking-tight text-[#75469b] tabular-nums @min-[45rem]:text-xl dark:text-violet-300">
            {value}
          </dd>
        </div>
      ))}
    </dl>,
    <Prose key="context" paragraphs={study.context} />,
    <div key="research" className="grid justify-items-start gap-3">
      <Prose paragraphs={study.research} />
      <a href={url + "#readme"} className={inline}>
        {copy["project-details"]["Project documentation"]} <ArrowUpRight />
      </a>
    </div>,
    <div key="objectives" className="grid gap-4">
      <Prose paragraphs={study.objectives.summary} />
      <ul className="grid gap-2 border-t border-ink/10 pt-3">
        {study.objectives.goals.map((goal) => (
          <li key={goal} className="flex items-start gap-2 text-sm/relaxed">
            <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#75469b] dark:text-violet-300" />
            <span>{goal}</span>
          </li>
        ))}
      </ul>
    </div>,
    <div key="solution" className="grid gap-4">
      <Prose paragraphs={study.solution} />
      <ProjectWalkthrough project={project} />
      <ul className="grid gap-2 border-t border-ink/10 pt-3">
        {project.highlights.map((text) => (
          <li key={text} className="flex items-start gap-2 text-sm/relaxed">
            <CheckCircle2 className="mt-1 size-4 shrink-0 text-teal-700 dark:text-teal-300" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>,
    <div key="engineering" className="grid gap-4">
      <Prose paragraphs={study.engineering.summary} />
      <dl className="grid gap-2.5 @min-[31rem]:grid-cols-3">
        {study.engineering.specs.map(([layer, tech]) => (
          <div
            key={layer}
            className="rounded-lg border border-ink/10 bg-(--color-surface) p-3 shadow-xs"
          >
            <dt className="text-xs font-medium text-ink/60">{layer}</dt>
            <dd className="mt-0.5 text-sm font-semibold text-ink">{tech}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-ink/10 bg-(--color-surface) px-2.5 py-1 text-xs font-medium text-ink/80"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>,
    <div key="decisions" className="grid justify-items-start gap-3">
      <Prose paragraphs={study.decisions} />
      <a className={inline} href={url + "/commit/" + study.commit}>
        <GitCommitHorizontal />
        <span>{study.change}</span>
        <ArrowUpRight />
      </a>
    </div>,
    <div key="product" className="grid gap-4">
      <Prose paragraphs={study.product} />
      {project.demo !== undefined && (
        <div className="mx-auto grid w-full max-w-lg gap-2">
          <ProjectPreview index={project.demo} />
          <p className="text-center text-xs text-ink/65">
            {copy["project-details"]["Local demo Changes stay in this"]}
          </p>
        </div>
      )}
      <div className="rounded-lg border border-ink/10 bg-(--color-surface) p-4 text-sm/relaxed">
        <strong className="mb-1 block font-semibold text-ink">
          {copy["project-details"]["Try it yourself"]}
        </strong>
        {project.exercise}
      </div>
    </div>,
    <Prose key="results" paragraphs={study.results} />,
    <Prose key="future" paragraphs={study.future} />,
  ];
  return (
    <div className="relative mx-auto max-w-4xl @min-[44rem]:pl-7">
      <StudyNavigation project={project} />
      <Overview project={project} url={url} />
      {content.map((body, index) => (
        <section
          key={chapters[index + 1][0]}
          data-chapter={index + 1}
          className="grid items-start gap-4 border-t border-ink/15 py-5 @3xl:grid-cols-[29%_1fr] @3xl:gap-6 @3xl:py-6"
        >
          <h4 className="flex items-baseline gap-3 text-xl/tight font-semibold tracking-tight text-balance @3xl:grid @3xl:gap-2">
            <span className="text-sm font-medium tracking-normal text-[#75469b] tabular-nums dark:text-violet-300">
              {chapterNumber(index + 1)}
            </span>
            {chapters[index + 1][0]}
          </h4>
          <div className="grid min-w-0 gap-4 leading-relaxed text-pretty text-ink/80">
            {body}
          </div>
        </section>
      ))}
      <section className="grid gap-4 border-t border-ink/15 pt-6">
        <h4 className="text-xl font-semibold tracking-tight">
          {copy["project-details"]["Related projects"]}
        </h4>
        <div className="grid gap-3 @min-[38rem]:grid-cols-2">
          {related.map((item) => (
            <button
              type="button"
              key={item.repo}
              className="group flex items-center gap-3 rounded-md border border-ink/15 bg-(--color-surface) p-3 text-left transition-colors hover:border-violet-400"
              onClick={(event) => explore(item, event.detail > 0)}
            >
              <ProjectArt project={item} compact />
              <span className="flex-1">
                <strong className="font-medium">{item.name}</strong>
                <span className="block text-xs text-ink/65">
                  {projectSource(item)} · {item.category}
                </span>
              </span>
              <ChevronRight className="size-4 text-ink/60 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
