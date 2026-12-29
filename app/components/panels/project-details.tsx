import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  GitBranch,
  GitCommitHorizontal,
} from "lucide-react";
import { studies } from "@/app/data/case-studies";
import { catalog, type Project } from "@/app/data/projects";
import { Glyph } from "@/app/components/ui/icons";
import { CopyButton } from "./about-actions";
import { ProjectArt } from "./project-art";
import { projectSource } from "./project-filters";
import { ProjectWalkthrough } from "./project-walkthrough";
import { ProjectPreview } from "./project-preview";
import { chapters, chapterNumber, StudyNavigation } from "./study-navigation";

const link =
  "inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-md border border-ink/15 bg-white px-3 text-sm font-medium text-ink shadow-sm transition-colors hover:border-violet-400 hover:text-violet-900 focus-visible:transition-none [&>svg]:size-4 [&>svg]:shrink-0";
const inline =
  "inline-flex items-center gap-1 text-sm font-medium text-[#75469b] underline-offset-4 hover:underline [&>svg]:size-4 [&>svg]:shrink-0";

function Overview({ project, url }: { project: Project; url: string }) {
  return (
    <section
      data-chapter={0}
      className="grid items-center gap-3 py-6 @min-[44rem]:grid-cols-[1.55fr_1fr] @min-[44rem]:gap-6 @min-[44rem]:py-9"
    >
      <div className="grid min-w-0 gap-4">
        <p className="text-sm font-medium text-[#75469b]">
          <span className="mr-3">01</span>
          {chapters[0][0]}
        </p>
        <div>
          <h3 className="text-3xl leading-tight font-semibold tracking-tight @min-[44rem]:text-[2.6rem]">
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
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-ink/20 bg-tangerine px-3 text-sm font-medium shadow-sm transition-colors hover:bg-orange-300"
            href={url}
          >
            View repository <ArrowUpRight size={16} />
          </a>
          <a className={link} href={url + "/issues"}>
            Issues <ArrowUpRight />
          </a>
          <a className={link} href={url + "/pulls"}>
            Pull requests <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="row-start-1 @min-[44rem]:row-auto [&_svg]:w-40 @min-[44rem]:[&_svg]:w-full @min-[44rem]:[&_svg]:max-w-72 [&>div]:h-auto [&>div]:py-2">
        <ProjectArt project={{ art: project.art }} />
      </div>
    </section>
  );
}

function Credits({ project, url }: { project: Project; url: string }) {
  const command = "git clone " + url + ".git";
  return (
    <>
      <p>
        Selected contributors to {project.repo} from the{" "}
        {project.owner.split("/").pop()} GitHub organization.
      </p>
      <div className="flex flex-wrap gap-2">
        {studies[project.repo].contributors.map((name) => (
          <a key={name} href={"https://github.com/" + name} className={link}>
            <Glyph name="github" />
            <span>@{name}</span>
          </a>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <a className={inline} href={url + "/graphs/contributors"}>
          All contributors <ArrowUpRight />
        </a>
        <a className={inline} href={url + "/commits/main/"}>
          <GitBranch /> Commit history
        </a>
        <a className={inline} href={url + "#readme"}>
          Read the README <ArrowUpRight />
        </a>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-md border border-ink/15 bg-white p-3 shadow-sm">
        <code className="min-w-0 text-xs leading-relaxed wrap-anywhere select-text">
          {command}
        </code>
        <CopyButton label="Copy command" value={command} />
      </div>
    </>
  );
}

export function ProjectDetails({
  project,
  back,
  explore,
}: {
  project: Project;
  back: () => void;
  explore: (project: Project, pointer: boolean) => void;
}) {
  const study = studies[project.repo];
  const url = project.owner + "/" + project.repo;
  const related = catalog
    .filter(
      (item) =>
        item.category === project.category && item.repo !== project.repo,
    )
    .slice(0, 2);
  const content = [
    <dl key="scope" className="grid gap-2 @min-[31rem]:grid-cols-3">
      {study.metrics.map(([value, label]) => (
        <div
          key={label}
          className="flex items-center justify-between gap-2 rounded-lg border border-ink/10 bg-white p-3 shadow-sm @min-[31rem]:flex-col-reverse @min-[31rem]:items-start @min-[31rem]:justify-end @min-[45rem]:p-5"
        >
          <dt className="text-sm text-ink/70">{label}</dt>
          <dd className="text-xl font-semibold tracking-tight text-[#75469b] tabular-nums @min-[45rem]:text-2xl">
            {value}
          </dd>
        </div>
      ))}
    </dl>,
    <p key="context">{study.context}</p>,
    <div key="research" className="grid justify-items-start gap-3">
      <p>{study.research}</p>
      <a href={url + "#readme"} className={inline}>
        Project documentation <ArrowUpRight />
      </a>
    </div>,
    <p key="objectives">{study.objectives}</p>,
    <div key="solution" className="grid gap-4">
      <p>{study.solution}</p>
      <ProjectWalkthrough project={project} />
      <ul className="grid gap-2 border-t border-ink/10 pt-3">
        {project.highlights.map((text) => (
          <li
            key={text}
            className="flex items-start gap-2 text-sm leading-relaxed"
          >
            <CheckCircle2 className="mt-1 size-4 shrink-0 text-teal-700" />
            {text}
          </li>
        ))}
      </ul>
    </div>,
    <div key="engineering" className="grid gap-4">
      <p>{study.engineering}</p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-ink/10 bg-white px-2 py-1 text-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>,
    <div key="decisions" className="grid justify-items-start gap-3">
      <p>{study.decisions}</p>
      <a className={inline} href={url + "/commit/" + study.commit}>
        <GitCommitHorizontal />
        <span>{study.change}</span>
        <ArrowUpRight />
      </a>
    </div>,
    <div key="product" className="grid gap-4">
      <p>{study.product}</p>
      {project.demo !== undefined && (
        <div className="mx-auto grid w-full max-w-lg gap-2">
          <ProjectPreview index={project.demo} />
          <p className="text-center text-xs text-ink/65">
            Local demo · Changes stay in this preview
          </p>
        </div>
      )}
      <div className="rounded-lg border border-ink/10 bg-white p-4 text-sm leading-relaxed">
        <strong className="mb-1 block font-semibold text-ink">
          Try it yourself
        </strong>
        {project.exercise}
      </div>
    </div>,
    <p key="results">{study.results}</p>,
    <p key="future">{study.future}</p>,
    <Credits key="credits" project={project} url={url} />,
  ];
  return (
    <div className="mx-auto max-w-4xl @min-[44rem]:pl-7">
      <StudyNavigation project={project} back={back} />
      <Overview project={project} url={url} />
      {content.map((body, index) => (
        <section
          key={chapters[index + 1][0]}
          data-chapter={index + 1}
          className="grid items-start gap-4 border-t border-ink/15 py-5 @min-[48rem]:grid-cols-[29%_1fr] @min-[48rem]:gap-6 @min-[48rem]:py-6"
        >
          <h4 className="flex items-baseline gap-3 text-xl leading-tight font-semibold tracking-tight text-balance @min-[48rem]:grid @min-[48rem]:gap-2">
            <span className="text-sm font-medium tracking-normal text-[#75469b] tabular-nums">
              {chapterNumber(index + 1)}
            </span>
            {chapters[index + 1][0]}
          </h4>
          <div className="grid min-w-0 gap-4 leading-relaxed text-pretty text-ink/80">
            {body}
          </div>
        </section>
      ))}
      <section className="grid min-h-[calc(100cqh-21rem)] content-start gap-4 border-t border-ink/15 py-6">
        <h4 className="text-xl font-semibold tracking-tight">
          Related projects
        </h4>
        <div className="grid gap-3 @min-[38rem]:grid-cols-2">
          {related.map((item) => (
            <button
              type="button"
              key={item.repo}
              className="group flex items-center gap-3 rounded-md border border-ink/15 bg-white p-3 text-left transition-colors hover:border-violet-400"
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
