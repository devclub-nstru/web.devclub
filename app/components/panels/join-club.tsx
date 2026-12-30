import { Accordion } from "@base-ui/react/accordion";
import { MotionConfig, motion } from "motion/react";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Braces,
  ChevronDown,
  Flame,
  GitPullRequest,
  MessagesSquare,
  Users,
  Zap,
} from "@/app/components/ui/doodles";
import type { Shortcut } from "@/app/components/ui/icons";
import { WindowTools, toolLink } from "../window/window-tools";
import { communityGuide, discord } from "@/app/data/club";
import { questions } from "@/app/data/faq";
import { JoinLetter } from "./join-letter";

const perks = [
  {
    id: "ship-prod",
    title: "Ship beyond localhost",
    subtitle: "Push real code that campus actually runs — zero toy to-do apps.",
    Icon: Flame,
  },
  {
    id: "pr-reviews",
    title: "Upgrade via pull requests",
    subtitle:
      "Catch edge cases in review instead of shipping bugs to main at 2 AM.",
    Icon: GitPullRequest,
  },
  {
    id: "debug-crew",
    title: "Bypass Stack Overflow spirals",
    subtitle:
      "Pair-debug race conditions and tooling quirks with fast teammates.",
    Icon: Zap,
  },
  {
    id: "systems-thinking",
    title: "Think in systems, not just syntax",
    subtitle:
      "Design clean APIs, schemas, and UI motion from first principles.",
    Icon: Braces,
  },
] as const;

const membership = questions.filter((q) =>
  ["eligible", "intake", "year", "time", "outside"].includes(q.id),
);

const easeOut = [0.22, 1, 0.36, 1] as const;

function Membership() {
  const [keyboard, setKeyboard] = useState(false);
  return (
    <section className="grid gap-5 border-t border-ink/15 pt-7 @2xl:grid-cols-[1fr_2fr] @2xl:gap-8">
      <div>
        <h3 className="text-2xl font-semibold tracking-tight">
          Before you join
        </h3>
        <p className="mt-2 text-sm/relaxed text-ink/75">
          Check Discord for intake dates. The team can confirm eligibility and
          next steps by email.
        </p>
        <a
          href={communityGuide}
          className="mt-2 inline-flex min-h-10 items-center gap-1 text-sm font-medium underline underline-offset-4 hover:text-violet-800 dark:hover:text-violet-300"
        >
          Community guide
          <ArrowUpRight className="size-4" />
        </a>
      </div>
      <Accordion.Root
        multiple
        className="divide-y divide-ink/10"
        onKeyDownCapture={() => setKeyboard(true)}
        onPointerDownCapture={() => setKeyboard(false)}
      >
        {membership.map((q) => (
          <Accordion.Item key={q.id}>
            <Accordion.Header>
              <Accordion.Trigger className="group flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left font-medium hover:text-violet-800 aria-expanded:text-violet-800 dark:hover:text-violet-300 dark:aria-expanded:text-violet-300">
                {q.title}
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
              <p className="pb-4 text-sm/relaxed text-ink/75">{q.body}</p>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}

export function JoinClub({ open }: { open: (item: Shortcut) => void }) {
  const letter = useRef<HTMLElement>(null);

  return (
    <MotionConfig reducedMotion="user">
      <WindowTools>
        <button className={toolLink} onClick={() => open("Community")}>
          <Users />
          Meet the team
        </button>
        <a className={toolLink} href={discord}>
          <MessagesSquare />
          Join Discord
          <ArrowUpRight />
        </a>
      </WindowTools>
      <article className="mx-auto max-w-6xl space-y-9 p-4 @xl:p-7 @4xl:px-[5%] @4xl:py-9">
        <div className="grid items-start gap-7 @3xl:grid-cols-[1fr_1.15fr] @4xl:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: easeOut }}
            className="min-w-0 space-y-5"
          >
            <h3 className="text-3xl leading-[1.06] font-semibold tracking-tight text-balance @sm:text-4xl @4xl:text-5xl">
              Come build{" "}
              <span className="text-[#7553bb] dark:text-violet-300">
                with us.
              </span>
            </h3>
            <p className="leading-relaxed text-ink/80">
              Tell us what you’re learning and open a pull request on your first
              campus sprint. We’ll help you draft a clean intro.{" "}
              <button
                type="button"
                className="font-medium text-teal-800 underline underline-offset-4 hover:text-teal-950 @3xl:hidden dark:text-teal-300 dark:hover:text-teal-200"
                onClick={(event) => {
                  letter.current?.focus({ preventScroll: true });
                  letter.current?.scrollIntoView({
                    block: "start",
                    behavior:
                      event.detail &&
                      !window.matchMedia("(prefers-reduced-motion: reduce)")
                        .matches
                        ? "smooth"
                        : "instant",
                  });
                }}
              >
                Go to draft
              </button>
            </p>
            <div className="space-y-3">
              <div>
                <h4 className="text-lg font-semibold tracking-tight">
                  What you unlock in runtime
                </h4>
              </div>
              <ul className="space-y-2">
                {perks.map(({ id, title, subtitle, Icon }, idx) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: idx * 0.04,
                      ease: easeOut,
                    }}
                    className="group flex items-center gap-3 rounded-tool border border-ink/10 bg-(--color-surface)/70 px-3 py-2.5 transition-[border-color,background-color] duration-150 ease-out hover:border-ink/20 hover:bg-(--color-surface)"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-tool border border-ink/12 bg-paper transition-transform duration-150 ease-out group-hover:scale-105 [&>svg]:size-5"
                    >
                      <Icon />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-ink">{title}</p>
                      <p className="mt-0.5 text-sm/snug text-ink/70">
                        {subtitle}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
          <JoinLetter ref={letter} />
        </div>
        <Membership />
      </article>
    </MotionConfig>
  );
}
