import { useState } from "react";
import Image from "next/image";
import { useSite } from "@/app/context/site";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GitCommitHorizontal,
  Github,
  MonitorPlay,
} from "@/app/components/ui/doodles";

import type { CaseStudy } from "@/app/data/case-studies";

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
          <p className="mt-1 text-base font-medium text-ink/80">
            {project.tagline}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink/65 [&>svg]:size-4 [&>svg]:shrink-0">
            <Glyph name="github" />
            <span>
              {project.owner.split("/").pop()} / {project.repo}
            </span>
            <span aria-hidden="true">·</span>
            <span className="rounded border border-ink/15 bg-(--color-surface) px-1.5 py-0.5 text-xs font-medium text-ink/80">
              {project.stage}
            </span>
            <span className="text-xs text-ink/60">{project.timeline}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-ink/65">
            {project.domains.map((domain) => (
              <span
                key={domain}
                className="rounded border border-ink/10 bg-paper px-1.5 py-0.5 text-ink/75"
              >
                {domain}
              </span>
            ))}
          </div>
        </div>
        <p className="leading-relaxed text-pretty text-ink/80">
          {project.overview}
        </p>
        <p className="text-xs/relaxed text-ink/65">
          <strong className="font-medium text-ink/85">Target audience: </strong>
          {project.audience}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.privateRepo ? (
            <>
              {project.live && (
                <a
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-ink/20 bg-tangerine px-3 text-sm font-medium text-ink shadow-sm transition-colors hover:bg-orange-300 dark:border-black/40 dark:text-paper [&>svg]:size-4"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live website <ArrowUpRight />
                </a>
              )}
              <a
                className={link}
                href={project.owner}
                target="_blank"
                rel="noopener noreferrer"
              >
                Lead GitHub <Github size={16} />
              </a>
            </>
          ) : (
            <>
              <a
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-ink/20 bg-tangerine px-3 text-sm font-medium text-ink shadow-sm transition-colors hover:bg-orange-300 dark:border-black/40 dark:text-paper"
                href={url}
              >
                {copy["project-details"]["View repository"]}{" "}
                <Github size={16} />
              </a>
              <a className={link} href={url + "/issues"}>
                {copy["project-details"]["Issues"]} <ArrowUpRight />
              </a>
              <a className={link} href={url + "/pulls"}>
                {copy["project-details"]["Pull requests"]} <ArrowUpRight />
              </a>
              {project.live && (
                <a
                  className={link}
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live site <ArrowUpRight />
                </a>
              )}
            </>
          )}
          {project.video && (
            <a
              className={link}
              href={project.video}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MonitorPlay /> Demo video
            </a>
          )}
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
  const study: CaseStudy = studies[project.repo];

  return (
    <>
      <p>
        {copy["project-details"]["Selected contributors to"]} {project.repo}{" "}
        {copy["project-details"]["from the"]} {project.owner.split("/").pop()}{" "}
        {copy["project-details"]["GitHub organization"]}
        {project.license ? ` · License: ${project.license}.` : ""}
      </p>
      {study.team?.length ? (
        <div className="flex flex-wrap gap-2">
          {study.team.map((member) => (
            <div
              key={member.name}
              className="flex flex-wrap items-center gap-2 rounded-md border border-ink/15 bg-(--color-surface) px-3 py-1.5 text-sm shadow-sm dark:border-black/35"
            >
              {member.github ? (
                <a
                  href={"https://github.com/" + member.github}
                  className="inline-flex items-center gap-1.5 font-medium text-ink underline-offset-4 hover:text-violet-900 hover:underline dark:hover:text-violet-200 [&>svg]:size-4 [&>svg]:shrink-0"
                >
                  <Glyph name="github" />
                  <span>{member.name}</span>
                </a>
              ) : (
                <span className="font-medium text-ink">{member.name}</span>
              )}
              <span className="text-xs text-ink/65">
                ({member.contribution})
              </span>
              {member.linkedin && (
                <a
                  href={"https://www.linkedin.com/in/" + member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-xs font-medium text-[#75469b] underline-offset-2 hover:underline dark:text-violet-300"
                >
                  LinkedIn <ArrowUpRight className="size-3" />
                </a>
              )}
              {member.portfolio && (
                <a
                  href={member.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-xs font-medium text-[#75469b] underline-offset-2 hover:underline dark:text-violet-300"
                >
                  Portfolio <ArrowUpRight className="size-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {study.contributors.map((name) => (
            <a key={name} href={"https://github.com/" + name} className={link}>
              <Glyph name="github" />
              <span>@{name}</span>
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function demoVideoEmbed(
  url: string,
): { kind: "iframe" | "video"; src: string } | null {
  const drive = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (drive) {
    return {
      kind: "iframe",
      src: `https://drive.google.com/file/d/${drive[1]}/preview`,
    };
  }
  if (/\.(mp4|webm|ogg)(\?|#|$)/i.test(url)) {
    return { kind: "video", src: url };
  }
  return null;
}

function ProductShowcase({ project }: { project: Project }) {
  const [active, setActive] = useState(0);

  if (project.demo !== undefined) {
    return (
      <div className="mx-auto grid w-full max-w-lg gap-2">
        <ProjectPreview index={project.demo} />
      </div>
    );
  }

  const videoEmbed = project.video ? demoVideoEmbed(project.video) : null;
  if (videoEmbed && project.video) {
    return (
      <figure className="mx-auto grid w-full max-w-xl gap-2">
        <div className="overflow-hidden rounded-lg border border-ink/15 bg-black/90 shadow-sm dark:border-black/35">
          {videoEmbed.kind === "iframe" ? (
            <iframe
              src={videoEmbed.src}
              title={`${project.name} demo video`}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="aspect-video w-full border-0"
            />
          ) : (
            <video
              controls
              playsInline
              preload="metadata"
              src={videoEmbed.src}
              className="aspect-video w-full"
            />
          )}
        </div>
        <figcaption className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-ink/65">
          <span>{project.name} · Demo video</span>
          <a
            href={project.video}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-medium text-[#75469b] underline-offset-2 hover:underline dark:text-violet-300"
          >
            Open video <ArrowUpRight className="size-3.5" />
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-[#75469b] underline-offset-2 hover:underline dark:text-violet-300"
            >
              Open live app <ArrowUpRight className="size-3.5" />
            </a>
          )}
        </figcaption>
      </figure>
    );
  }

  const images = project.screenshots?.length
    ? project.screenshots
    : project.screenshot
      ? [project.screenshot]
      : [];

  if (!images.length) return null;
  const current = images[active] ?? images[0];

  return (
    <figure className="mx-auto grid w-full max-w-xl gap-2.5">
      <div className="relative overflow-hidden rounded-lg border border-ink/15 bg-ink/5 shadow-sm dark:border-black/35">
        <Image
          unoptimized
          src={current}
          alt={`${project.name} final product screenshot ${active + 1}`}
          width={1200}
          height={675}
          referrerPolicy="no-referrer"
          className="aspect-video w-full object-contain"
        />
        {images.length > 1 && (
          <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between">
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={() =>
                setActive((i) => (i - 1 + images.length) % images.length)
              }
              className="pointer-events-auto grid size-8 place-items-center rounded-full border border-ink/20 bg-(--color-surface)/90 text-ink shadow-sm backdrop-blur-xs transition-colors hover:border-violet-400"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              onClick={() => setActive((i) => (i + 1) % images.length)}
              className="pointer-events-auto grid size-8 place-items-center rounded-full border border-ink/20 bg-(--color-surface)/90 text-ink shadow-sm backdrop-blur-xs transition-colors hover:border-violet-400"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 overflow-x-auto py-0.5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`View screenshot ${i + 1}`}
              aria-current={active === i ? "true" : undefined}
              onClick={() => setActive(i)}
              className={
                "relative h-10 w-16 shrink-0 overflow-hidden rounded border transition-colors " +
                (active === i
                  ? "border-[#855bc7] ring-2 ring-[#855bc7]/30"
                  : "border-ink/15 opacity-70 hover:opacity-100")
              }
            >
              <Image
                unoptimized
                src={src}
                alt=""
                width={128}
                height={72}
                referrerPolicy="no-referrer"
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
      <figcaption className="flex flex-wrap items-center justify-center gap-x-2 text-center text-xs text-ink/65">
        <span>
          {project.name} ·{" "}
          {images.length > 1
            ? `Screenshot ${active + 1} of ${images.length}`
            : "Final product showcase"}
        </span>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-medium text-[#75469b] underline-offset-2 hover:underline dark:text-violet-300"
          >
            Open live app <ArrowUpRight className="size-3.5" />
          </a>
        )}
      </figcaption>
    </figure>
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

  const study: CaseStudy = studies[project.repo];
  const url = project.owner + "/" + project.repo;
  const sameCategory = catalog.filter(
    (item) => item.category === project.category && item.repo !== project.repo,
  );
  const related = [
    ...sameCategory,
    ...catalog.filter(
      (item) =>
        item.repo !== project.repo &&
        !sameCategory.some((match) => match.repo === item.repo),
    ),
  ].slice(0, 2);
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
      <a
        href={project.privateRepo ? (project.live ?? url) : url + "#readme"}
        className={inline}
      >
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
      {study.engineering.stackDetails.length > 0 && (
        <div className="grid gap-2 rounded-lg border border-ink/10 bg-(--color-surface) p-3 text-xs/relaxed @min-[31rem]:grid-cols-2">
          {study.engineering.stackDetails.map(([label, detail]) => (
            <div key={label} className="min-w-0">
              <span className="font-semibold text-ink">{label}: </span>
              <span className="text-ink/75">{detail}</span>
            </div>
          ))}
        </div>
      )}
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
      <a
        className={inline}
        href={
          study.commit ? url + "/commit/" + study.commit : (project.live ?? url)
        }
      >
        <GitCommitHorizontal />
        <span>{study.change}</span>
        <ArrowUpRight />
      </a>
    </div>,
    <div key="product" className="grid gap-4">
      <Prose paragraphs={study.product} />
      <ProductShowcase project={project} />
    </div>,
    <div key="results" className="grid justify-items-start gap-3">
      <Prose paragraphs={study.results} />
      {study.evidence && (
        <a
          className={inline}
          href={study.evidence}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Evidence &amp; project benchmarks</span>
          <ArrowUpRight />
        </a>
      )}
    </div>,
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
