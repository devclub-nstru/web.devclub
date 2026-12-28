import {
  ArrowUpRight,
  BookOpen,
  Bug,
  CodeXml,
  FileText,
  Lightbulb,
  MessagesSquare,
  Paintbrush,
  PenLine,
  SearchCheck,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { discord, organization, projects } from "@/app/data/club";
import { CopyButton } from "./about-actions";
import { brandLogos } from "./brand-logos";

const paths = [
  {
    title: "Bug reports",
    icon: Bug,
    task: "reproduce a bug and write down the steps, expected result and actual result",
  },
  {
    title: "Design",
    icon: Paintbrush,
    task: "review the layout of an example on mobile and propose a design fix",
  },
  {
    title: "Code",
    icon: CodeXml,
    task: "pair on a small fix and add a regression test",
  },
  {
    title: "Docs",
    icon: BookOpen,
    task: "follow the setup guide on a clean machine and clarify a confusing step",
  },
  {
    title: "Examples",
    icon: FileText,
    task: "write a minimal working example for the README",
  },
  {
    title: "Ideas",
    icon: Lightbulb,
    task: "sketch a feature proposal with a use case and a way to test it",
  },
  {
    title: "Review",
    icon: SearchCheck,
    task: "test an open pull request and share feedback with its author",
  },
  {
    title: "Maintenance",
    icon: Wrench,
    task: "check for broken links and outdated setup instructions",
  },
  {
    title: "Questions",
    icon: MessagesSquare,
    task: "answer a newcomer’s question with a reproducible example",
  },
  {
    title: "Writing",
    icon: PenLine,
    task: "write a short post about getting started with the project",
  },
] as const;

export function ContributionPicker({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (index: number) => void;
}) {
  const [path, setPath] = useState(0);
  const project = projects[selected];
  const draft =
    "Hi DevClub! I’m interested in " +
    project.name +
    ". I’d like to " +
    paths[path].task +
    ". Is there an issue I could start with?";
  return (
    <section
      id="about-contribute"
      tabIndex={-1}
      aria-label="Contribution planner"
      className="space-y-5 border-t border-ink/12 pt-8 @min-[42rem]:pt-10"
    >
      <div className="space-y-2">
        <h3 className="text-2xl font-medium tracking-tight">
          Find your <span className="text-[#7553bb]">way in</span>
        </h3>
        <p className="leading-relaxed text-ink/75">
          Choose a project and a way to help. Copy the introduction and
          personalize it before sharing it on Discord.
        </p>
      </div>
      <div className="grid items-stretch gap-5 @min-[48rem]:grid-cols-2 @min-[48rem]:gap-8">
        <div className="space-y-5">
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Project</legend>
            <div className="grid grid-cols-3 gap-1 @min-[25rem]:gap-2">
              {projects.map(({ name }, i) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={selected === i}
                  className="inline-flex min-h-9 flex-col items-center justify-center gap-1.5 rounded-md border border-ink/15 bg-white px-0.5 py-2 text-xs transition-colors duration-150 hover:border-violet-400 focus-visible:transition-none aria-pressed:border-violet-500 aria-pressed:bg-violet-50 @min-[25rem]:flex-row @min-[25rem]:text-sm [&>svg]:size-4"
                  onClick={() => onSelect(i)}
                >
                  {brandLogos[name]}
                  {name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">
              I can help with
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {paths.map(({ title, icon: Symbol }, i) => (
                <button
                  key={title}
                  type="button"
                  aria-pressed={path === i}
                  onClick={() => setPath(i)}
                  className="group flex min-h-9 items-center gap-2 rounded-md border border-ink/10 bg-white px-2 py-1.5 text-left text-xs transition-colors duration-150 hover:border-violet-400 focus-visible:transition-none aria-pressed:border-violet-500 aria-pressed:bg-violet-50 aria-pressed:text-violet-900 @min-[28rem]:text-sm"
                >
                  <Symbol className="size-4 shrink-0 text-ink/60 group-aria-pressed:text-violet-700" />
                  {title}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="flex flex-col rounded-md border border-ink/15 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-md border-b border-ink/10 bg-violet-50 px-4 py-3 text-sm font-medium">
            <span className="flex items-center gap-2">
              {brandLogos[project.name]}
              {project.name}
            </span>
            <a
              className="inline-flex items-center gap-1 text-xs underline-offset-4 hover:underline"
              href={organization + "/" + project.repo + "/issues"}
            >
              Explore issues
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <div className="flex flex-1 flex-col gap-3 p-4">
            <h4 className="text-lg font-medium">Your introduction</h4>
            <p
              aria-live="polite"
              className="text-sm leading-relaxed text-ink/80 select-text @min-[52rem]:text-base"
            >
              {draft}
            </p>
            <div className="mt-auto grid items-center justify-between gap-2 border-t border-ink/10 pt-3 @min-[26rem]:flex @min-[26rem]:flex-wrap">
              <CopyButton key={draft} value={draft} label="Copy message" />
              <a
                href={discord}
                className="inline-flex min-h-9 items-center justify-center gap-1 rounded-md border border-ink/15 bg-tangerine px-3 text-sm font-medium shadow-sm transition-colors hover:bg-orange-300"
              >
                Open Discord
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
