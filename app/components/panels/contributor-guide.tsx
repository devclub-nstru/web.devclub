import { Accordion } from "@base-ui/react/accordion";
import {
  ArrowUpRight,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  CircleDot,
  FlaskConical,
  GitPullRequest,
  Rocket,
  Target,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "@/app/components/ui/icons";
import {
  communityGuide,
  discord,
  newcomerQuestions,
  organization,
  sprintSteps,
} from "@/app/data/club";

const section = "space-y-5 border-t border-ink/12 pt-8 @min-[42rem]:pt-10";
const heading = "text-2xl font-medium tracking-tight text-balance";
const stages = [
  {
    symbol: CircleDot,
    resultIcon: Target,
    color: "bg-orange-100 text-orange-800",
  },
  {
    symbol: GitPullRequest,
    resultIcon: FlaskConical,
    color: "bg-violet-100 text-violet-800",
  },
  {
    symbol: Rocket,
    resultIcon: CheckCheck,
    color: "bg-teal-100 text-teal-800",
  },
] as const;
const links = [
  {
    icon: "Resources",
    title: "Read the guide",
    detail:
      "Check the code of conduct and contribution guidelines before you start.",
    label: "Community guide",
    href: communityGuide,
  },
  {
    icon: "Community",
    title: "Find a first issue",
    detail:
      "Tell the team what you’d like to learn and ask for a small task to try.",
    label: "Ask on Discord",
    href: discord,
  },
  {
    icon: "Projects",
    title: "Propose your change",
    detail:
      "Choose a repository and describe your change and how you tested it.",
    label: "Browse GitHub",
    href: organization + "?tab=repositories",
  },
] as const;

function Sprint() {
  const [active, setActive] = useState(0);
  const [keyboard, setKeyboard] = useState(false);
  return (
    <section className={section} aria-label="Build sprint">
      <div className="space-y-2">
        <h3 className={heading}>
          How a{" "}
          <span className="whitespace-nowrap text-orange-700">
            build sprint
          </span>{" "}
          works
        </h3>
        <p className="leading-relaxed text-ink/75">
          Select a step to follow a campus check-in bug from report to release.
        </p>
      </div>
      <div className="grid gap-4 @min-[42rem]:grid-cols-2 @min-[42rem]:gap-7">
        <ol className="grid gap-1">
          {sprintSteps.map(({ title, description }, index) => (
            <li key={title}>
              <button
                type="button"
                aria-pressed={active === index}
                onClick={(event) => {
                  setKeyboard(event.detail === 0);
                  setActive(index);
                }}
                className="group flex w-full items-center gap-3 rounded-md border border-transparent px-3 py-2 text-left transition-colors duration-150 hover:bg-ink/5 focus-visible:transition-none aria-pressed:border-orange-200 aria-pressed:bg-orange-50 @min-[42rem]:py-3"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-ink/15 bg-white text-sm font-medium tabular-nums group-aria-pressed:border-orange-400 group-aria-pressed:bg-tangerine">
                  {index + 1}
                </span>
                <span className="flex-1">
                  <strong className="font-medium">{title}</strong>
                  <span className="mt-1 hidden text-sm leading-snug text-ink/75 @min-[42rem]:block">
                    {description}
                  </span>
                </span>
                <ChevronRight className="size-4 shrink-0 text-ink/40 group-aria-pressed:text-orange-800 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 @max-[42rem]:rotate-90" />
              </button>
            </li>
          ))}
        </ol>
        <div className="grid text-sm leading-snug text-ink/75 @min-[42rem]:hidden">
          {sprintSteps.map(({ description }, index) => (
            <p
              key={description}
              aria-hidden={active !== index}
              className="col-start-1 row-start-1 aria-hidden:invisible"
            >
              {description}
            </p>
          ))}
        </div>
        <div className="grid items-center rounded-md border border-ink/15 bg-[radial-gradient(#20211918_1px,transparent_1px)] bg-size-[14px_14px] p-3 @min-[52rem]:p-6">
          <div className="overflow-hidden rounded-md border border-ink/15 bg-white shadow-menu">
            <div className="flex items-center justify-between gap-2 border-b border-ink/10 bg-paper px-4 py-2 text-xs font-medium text-ink/70">
              Campus check-in example
              <span className="shrink-0 tabular-nums">
                {active + 1} / {sprintSteps.length}
              </span>
            </div>
            <div className="grid" aria-live="polite" aria-atomic="true">
              {sprintSteps.map(({ stage, example, detail, result }, index) => {
                const {
                  symbol: Symbol,
                  resultIcon: Result,
                  color,
                } = stages[index];
                return (
                  <div
                    key={stage}
                    aria-hidden={active !== index}
                    className={
                      "col-start-1 row-start-1 flex flex-col items-start p-4 aria-hidden:pointer-events-none aria-hidden:opacity-0 aria-hidden:select-none " +
                      (keyboard
                        ? ""
                        : "transition-opacity duration-150 ease-out")
                    }
                  >
                    <span
                      className={
                        "inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium " +
                        color
                      }
                    >
                      <Symbol className="size-3.5" />
                      {stage}
                    </span>
                    <h4 className="mt-3 text-lg leading-tight font-medium">
                      {example}
                    </h4>
                    <p className="mt-1.5 mb-4 text-sm leading-relaxed text-ink/75">
                      {detail}
                    </p>
                    <span className="mt-auto flex w-full items-center gap-2 border-t border-ink/10 pt-3 text-sm font-medium">
                      <Result className="size-4 shrink-0 text-teal-700" />
                      {result}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  const [keyboard, setKeyboard] = useState(false);
  return (
    <section id="about-questions" tabIndex={-1} className={section}>
      <div className="grid gap-5 @min-[42rem]:grid-cols-[1fr_2fr] @min-[42rem]:gap-7">
        <div className="space-y-2">
          <h3 className={heading}>
            Good to <span className="text-[#7553bb]">know</span>
          </h3>
          <a
            href={discord}
            className="inline-flex items-center gap-1 text-sm text-ink/75 underline underline-offset-4 hover:text-violet-800"
          >
            Ask another question <ArrowUpRight className="size-4" />
          </a>
        </div>
        <Accordion.Root
          multiple
          onKeyDownCapture={() => setKeyboard(true)}
          onPointerDownCapture={() => setKeyboard(false)}
          className="divide-y divide-ink/10 rounded-md border border-ink/15 bg-white shadow-sm"
        >
          {newcomerQuestions.map(({ question, answer }) => (
            <Accordion.Item key={question}>
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-3 px-4 py-4 text-left font-medium hover:bg-violet-50/60 focus-visible:-outline-offset-2 aria-expanded:text-[#6842a8]">
                  {question}
                  <ChevronDown
                    className={
                      "size-4 shrink-0 group-aria-expanded:rotate-180 " +
                      (keyboard
                        ? ""
                        : "motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out")
                    }
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel
                className={
                  "h-(--accordion-panel-height) overflow-hidden data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 " +
                  (keyboard
                    ? ""
                    : "transition-opacity duration-200 ease-out motion-safe:transition-[height,opacity]")
                }
              >
                <p className="px-4 pb-4 text-sm leading-relaxed text-ink/75">
                  {answer}
                </p>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}

export function ContributorGuide() {
  return (
    <>
      <Sprint />
      <section id="about-contribute" tabIndex={-1} className={section}>
        <h3 className={heading}>
          Your first <span className="text-teal-700">contribution</span>
        </h3>
        <ul className="grid gap-4 @min-[42rem]:grid-cols-3">
          {links.map(({ icon, title, href, detail, label }) => (
            <li key={title}>
              <a
                href={href}
                className="group flex h-full flex-col items-start rounded-md border border-ink/15 bg-white p-4 shadow-sm transition-colors duration-150 hover:border-teal-600/60 motion-safe:transition-[border-color,scale] motion-safe:active:not-focus-visible:scale-[.99]"
              >
                <div className="flex w-full items-start justify-between">
                  <Icon name={icon} />
                  <ArrowUpRight className="size-5 text-ink/50 group-hover:text-teal-700 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </div>
                <h4 className="mt-3 text-lg leading-tight font-medium">
                  {title}
                </h4>
                <p className="mt-2 mb-4 text-sm leading-relaxed text-ink/75">
                  {detail}
                </p>
                <span className="mt-auto text-sm font-medium text-teal-800 underline-offset-4 group-hover:underline">
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
