import { useSite } from "@/app/context/site";
import { Accordion } from "@base-ui/react/accordion";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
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
} from "@/app/components/ui/doodles";
import { useState } from "react";
import { Icon, type Shortcut } from "@/app/components/ui/icons";

const section = "space-y-5 border-t border-ink/12 pt-7 scroll-mt-5";
const heading = "text-2xl font-semibold tracking-tight text-balance";
const stages = [
  {
    symbol: CircleDot,
    resultIcon: Target,
    color:
      "bg-orange-100 text-orange-800 dark:bg-orange-500/18 dark:text-orange-200",
  },
  {
    symbol: GitPullRequest,
    resultIcon: FlaskConical,
    color:
      "bg-violet-100 text-violet-800 dark:bg-violet-500/18 dark:text-violet-200",
  },
  {
    symbol: Rocket,
    resultIcon: CheckCheck,
    color: "bg-teal-100 text-teal-800 dark:bg-teal-500/18 dark:text-teal-200",
  },
] as const;
const sprintSpring = {
  type: "spring",
  stiffness: 340,
  damping: 30,
  mass: 0.85,
} as const;

const sprintEase = [0.22, 1, 0.36, 1] as const;

function Sprint() {
  const { sprintSteps, copy } = useSite();

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [keyboard, setKeyboard] = useState(false);

  const step = sprintSteps[active];
  const {
    symbol: ActiveSymbol,
    resultIcon: ActiveResult,
    color,
  } = stages[active];

  function selectStep(nextIndex: number, isKeyboard: boolean) {
    if (nextIndex === active) return;
    setKeyboard(isKeyboard);
    setDirection(nextIndex > active ? 1 : -1);
    setActive(nextIndex);
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className={section} aria-label="Build sprint">
        <div className="space-y-2">
          <h3 className={heading}>
            {copy["contributor-guide"]["How DevClub helps you build better"]}
          </h3>
          <h4 className="pt-2 text-lg font-medium">
            {copy["contributor-guide"]["How a build sprint works"]}
          </h4>
          <p className="text-sm/relaxed text-ink/75">
            {copy["contributor-guide"]["What happens if a volunteer scans"]}
          </p>
        </div>
        <div className="grid items-stretch gap-5 @2xl:grid-cols-2 @2xl:gap-7">
          <div className="flex flex-col justify-center gap-3">
            <ol className="grid gap-1.5">
              {sprintSteps.map(({ title, description }, index) => {
                const isSelected = active === index;
                return (
                  <li key={title}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={(event) => selectStep(index, event.detail === 0)}
                      className="group relative flex w-full items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-left transition-colors duration-150 hover:bg-ink/5 focus-visible:transition-none motion-safe:active:not-focus-visible:scale-[0.99] @2xl:py-3"
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="sprint-step-highlight"
                          transition={keyboard ? { duration: 0 } : sprintSpring}
                          className="absolute inset-0 rounded-lg border border-orange-200 bg-orange-50 shadow-xs dark:border-orange-400/35 dark:bg-orange-500/15"
                        />
                      )}
                      <span className="relative z-10 flex w-full items-center gap-3">
                        <motion.span
                          animate={{ scale: isSelected ? 1.06 : 1 }}
                          transition={keyboard ? { duration: 0 } : sprintSpring}
                          className={
                            "grid size-7 shrink-0 place-items-center rounded-full border text-sm font-medium tabular-nums transition-colors duration-200 " +
                            (isSelected
                              ? "border-orange-400 bg-tangerine text-ink dark:text-paper"
                              : "border-ink/15 bg-(--color-surface) text-ink/75")
                          }
                        >
                          {index + 1}
                        </motion.span>
                        <span className="min-w-0 flex-1">
                          <strong className="block font-medium">{title}</strong>
                          <span className="mt-1 hidden text-sm/snug text-ink/75 @2xl:block">
                            {description}
                          </span>
                        </span>
                        <motion.span
                          animate={{ x: isSelected ? 2 : 0 }}
                          transition={keyboard ? { duration: 0 } : sprintSpring}
                          className="shrink-0"
                        >
                          <ChevronRight
                            className={
                              "size-4 transition-colors duration-150 @max-2xl:rotate-90 " +
                              (isSelected
                                ? "text-orange-800 dark:text-orange-300"
                                : "text-ink/40")
                            }
                          />
                        </motion.span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="min-h-10 text-sm/snug text-ink/75 @2xl:hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={step.description}
                  initial={keyboard ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={keyboard ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: sprintEase }}
                >
                  {step.description}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
          <div className="grid items-center rounded-md border border-ink/15 bg-[radial-gradient(#20211918_1px,transparent_1px)] bg-size-[14px_14px] p-3 @min-[52rem]:p-6 dark:bg-[radial-gradient(#f7f6f218_1px,transparent_1px)]">
            <div className="overflow-hidden rounded-md border border-ink/15 bg-(--color-surface) shadow-menu">
              <div className="border-b border-ink/10 bg-paper">
                <div className="flex items-center justify-between gap-2 px-4 py-2 text-xs font-medium text-ink/70">
                  <span>
                    {copy["contributor-guide"]["Campus check in example"]}
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {active + 1} / {sprintSteps.length}
                  </span>
                </div>
                <div className="h-0.5 w-full bg-ink/8">
                  <motion.div
                    initial={false}
                    animate={{
                      scaleX: (active + 1) / sprintSteps.length,
                    }}
                    transition={keyboard ? { duration: 0 } : sprintSpring}
                    style={{ originX: 0 }}
                    className="h-full bg-tangerine"
                  />
                </div>
              </div>
              <div className="grid" aria-live="polite" aria-atomic="true">
                {sprintSteps.map(
                  ({ stage, example, detail, result }, index) => {
                    const {
                      symbol: SizerSymbol,
                      resultIcon: SizerResult,
                      color: sizerColor,
                    } = stages[index];
                    return (
                      <div
                        key={stage}
                        aria-hidden="true"
                        className="invisible col-start-1 row-start-1 flex flex-col items-start p-4 select-none"
                      >
                        <span
                          className={
                            "inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium " +
                            sizerColor
                          }
                        >
                          <SizerSymbol className="size-3.5" />
                          {stage}
                        </span>
                        <h4 className="mt-3 text-lg/tight font-medium">
                          {example}
                        </h4>
                        <p className="mt-1.5 mb-4 text-sm/relaxed">{detail}</p>
                        <span className="mt-auto flex w-full items-center gap-2 border-t pt-3 text-sm font-medium">
                          <SizerResult className="size-4 shrink-0" />
                          {result}
                        </span>
                      </div>
                    );
                  },
                )}
                <div className="col-start-1 row-start-1 flex overflow-hidden">
                  <AnimatePresence
                    mode="wait"
                    initial={false}
                    custom={direction}
                  >
                    <motion.div
                      key={step.stage}
                      custom={direction}
                      initial={
                        keyboard
                          ? false
                          : { opacity: 0, y: direction * 10, scale: 0.99 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        keyboard
                          ? undefined
                          : { opacity: 0, y: direction * -10, scale: 0.99 }
                      }
                      transition={keyboard ? { duration: 0 } : sprintSpring}
                      className="flex w-full flex-col items-start p-4"
                    >
                      <span
                        className={
                          "inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium " +
                          color
                        }
                      >
                        <ActiveSymbol className="size-3.5" />
                        {step.stage}
                      </span>
                      <h4 className="mt-3 text-lg/tight font-medium">
                        {step.example}
                      </h4>
                      <p className="mt-1.5 mb-4 text-sm/relaxed text-ink/75">
                        {step.detail}
                      </p>
                      <span className="mt-auto flex w-full items-center gap-2 border-t border-ink/10 pt-3 text-sm font-medium">
                        <ActiveResult className="size-4 shrink-0 text-teal-700 dark:text-teal-300" />
                        {step.result}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export function Questions({ open }: { open: (name: Shortcut) => void }) {
  const { copy, discord, newcomerQuestions } = useSite();

  const [keyboard, setKeyboard] = useState(false);
  return (
    <section id="about-questions" tabIndex={-1} className={section}>
      <div className="grid gap-5 @2xl:grid-cols-[1fr_2fr] @2xl:gap-7">
        <div className="space-y-2">
          <h3 className={heading}>
            {copy["contributor-guide"]["Good to know"]}
          </h3>
          <button
            onClick={() => open("FAQ")}
            className="flex min-h-10 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            {copy["contributor-guide"]["Browse all FAQs"]}{" "}
            <ChevronRight className="size-4" />
          </button>
          <a
            href={discord}
            className="inline-flex items-center gap-1 text-sm text-ink/75 underline underline-offset-4 hover:text-violet-800 dark:hover:text-violet-300"
          >
            {copy["contributor-guide"]["Ask another question"]}{" "}
            <ArrowUpRight className="size-4" />
          </a>
        </div>
        <Accordion.Root
          multiple
          onKeyDownCapture={() => setKeyboard(true)}
          onPointerDownCapture={() => setKeyboard(false)}
          className="divide-y divide-ink/10 rounded-md border border-ink/15 bg-(--color-surface) shadow-sm"
        >
          {newcomerQuestions.map(({ question, answer }) => (
            <Accordion.Item key={question}>
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-3 px-4 py-4 text-left font-medium hover:bg-violet-50/60 focus-visible:-outline-offset-2 aria-expanded:text-[#6842a8] dark:hover:bg-violet-500/12 dark:aria-expanded:text-violet-300">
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
                <p className="px-4 pb-4 text-sm/relaxed text-ink/75">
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
  const { organization, communityGuide, discord } = useSite();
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

  const { copy } = useSite();

  return (
    <>
      <Sprint />
      <section id="about-contribute" tabIndex={-1} className={section}>
        <div className="grid gap-5 @2xl:grid-cols-[1fr_2fr] @2xl:gap-7">
          <div>
            <h3 className={heading}>
              {copy["contributor-guide"]["Your first contribution"]}
            </h3>
            <p className="mt-2 text-sm/relaxed text-ink/75">
              {copy["contributor-guide"]["A missing setup step in a"]}
            </p>
          </div>
          <ol className="divide-y divide-ink/12">
            {links.map(({ icon, title, href, detail, label }) => (
              <li key={title}>
                <a
                  href={href}
                  className="group grid grid-cols-[auto_1fr] items-start gap-x-3 py-4 @lg:grid-cols-[auto_1fr_auto]"
                >
                  <Icon name={icon} />
                  <div>
                    <h4 className="font-medium">{title}</h4>
                    <p className="mt-1 text-sm/relaxed text-ink/75">{detail}</p>
                  </div>
                  <span className="col-start-2 mt-2 inline-flex items-center gap-1 text-sm font-medium text-teal-800 underline-offset-4 group-hover:underline @lg:col-start-3 @lg:mt-0.5 dark:text-teal-300">
                    {label}
                    <ArrowUpRight className="size-4" />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
