import { ProjectArt } from "../project-art";
import { Collapsible } from "@base-ui/react/collapsible";
import {
  ArrowUpRight,
  Bookmark,
  AnswerToggle,
  Check,
  Copy,
  Link2,
  ThumbsDown,
  ThumbsUp,
  ArrowRight,
} from "@/app/components/ui/doodles";
import { useState, useEffect, useRef } from "react";
import { byId, type Question } from "@/app/data/faq";
import {
  contact,
  discord,
  organization,
  communityGuide,
} from "@/app/data/club";
import { answerFragment, terms } from "@/app/lib/help";
import { toolLink } from "../../window/window-tools";
import type { Panel } from "../contents";

const code: Record<string, string> = {
  branch: "git status\ngit switch -c docs/readme-fix",
  fork: "git clone https://github.com/YOUR-USERNAME/component_library.git\ncd component_library\ngit remote -v",
  conflict: "git status\ngit diff --name-only --diff-filter=U",
  pr: "git status\ngit diff --stat",
  first: "git diff\ngit status",
  language: 'console.log("Hello, DevClub!")',
};
const steps: Record<string, string[]> = {
  first: [
    "Fork the project and clone your copy.",
    "Create a branch and make one focused edit.",
    "Run the project checks and inspect the diff.",
    "Open a pull request linking the issue. Wait for review before merging.",
  ],
  join: [
    "Introduce yourself and share your year.",
    "Mention one project or skill you’re interested in.",
    "Ask about current openings and the next meeting.",
  ],
  report: [
    "Give the issue a searchable title.",
    "List the steps and the smallest example that fails.",
    "Include the expected result and a screenshot with personal details removed.",
  ],
  sprint: [
    "Reproduce the duplicate scan.",
    "Make repeat scans show “Already checked in”.",
    "Check the attendee count stays at one.",
    "Explain the new behaviour to the organisers.",
  ],
};
const small =
  "inline-grid size-8 shrink-0 place-items-center rounded-md text-ink/65 hover:bg-sky-100 hover:text-sky-900 aria-pressed:bg-sky-100 aria-pressed:text-sky-800 dark:hover:bg-sky-500/20 dark:hover:text-sky-200 dark:aria-pressed:bg-sky-500/25 dark:aria-pressed:text-sky-200 motion-safe:transition-[color,background-color,scale] motion-safe:duration-150 motion-safe:active:not-focus-visible:scale-95 [&>svg]:size-4";
const diagram = [
  ["Fork", "branch"],
  ["Code", "code"],
  ["PR", "flow"],
  ["Merge", "layers"],
] as const;
function ContributionFlow() {
  return (
    <div
      aria-label="Contribution workflow"
      role="img"
      className="grid grid-cols-4 gap-2 py-1"
    >
      {diagram.map(([label, art], i) => (
        <div
          key={art}
          className="relative grid justify-items-center gap-1 text-xs font-medium"
        >
          <ProjectArt project={{ art }} compact followPointer={false} />
          {label}
          {i < diagram.length - 1 && (
            <ArrowRight
              aria-hidden="true"
              className="absolute top-4 -right-3 size-4 text-ink/50"
            />
          )}
        </div>
      ))}
    </div>
  );
}
function CopyButton({ snippet, id }: { snippet?: string; id: string }) {
  const [status, setStatus] = useState<"idle" | "done" | "failed">("idle");
  const text =
    snippet ??
    window.location.origin + window.location.pathname + answerFragment(id);
  useEffect(() => {
    if (status !== "done") return;
    const timer = setTimeout(() => setStatus("idle"), 1900);
    return () => clearTimeout(timer);
  }, [status]);
  const Icon = status === "done" ? Check : snippet ? Copy : Link2;
  const label = snippet ? "Copy code" : "Copy answer link";
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1">
      <button
        className={small}
        title={label}
        aria-label={label}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setStatus("done");
          } catch {
            setStatus("failed");
          }
        }}
      >
        <Icon />
      </button>
      {status !== "idle" && (
        <span role="status" className="text-xs">
          {status === "done" ? "Copied" : "Copy manually"}
        </span>
      )}
      {status === "failed" && (
        <input
          aria-label="Text to copy"
          className="min-w-0 rounded border bg-(--color-surface) p-1 text-base text-ink"
          readOnly
          value={text}
          onFocus={(e) => e.target.select()}
        />
      )}
    </div>
  );
}
function Highlight({ text, query }: { text: string; query: string }) {
  const matches = terms(query).slice(0, 16);
  if (!matches.length) return text;
  return text
    .split(new RegExp("(" + matches.join("|") + ")", "ig"))
    .map((part, i) =>
      i % 2 ? (
        <mark
          key={i}
          className="rounded-sm bg-amber-200 dark:bg-amber-500/35 dark:text-amber-100"
        >
          {part}
        </mark>
      ) : (
        part
      ),
    );
}
export function Answer({
  question: q,
  number,
  query,
  expanded,
  saved,
  vote,
  keyboard,
  onToggle,
  onSave,
  onVote,
  open,
  jump,
}: {
  question: Question;
  number: number;
  query: string;
  expanded: boolean;
  saved: boolean;
  vote: number;
  keyboard: boolean;
  onToggle: (value: boolean) => void;
  onSave: () => void;
  onVote: (vote: number) => void;
  open: (app: Panel) => void;
  jump: (id: string) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const related = byId.get(q.related);
  const snippet = code[q.id];
  const source =
    q.id === "discord" || q.id === "next" || q.id === "team"
      ? ["Discord", discord]
      : q.id === "rules" || q.id === "credit"
        ? ["Club guide", communityGuide]
        : q.topic === "Open source" || q.topic === "Projects"
          ? ["GitHub", organization]
          : null;
  return (
    <li className="border-b border-ink/10">
      <Collapsible.Root open={expanded} onOpenChange={onToggle}>
        <div className="flex items-center gap-1">
          <h4 className="min-w-0 flex-1">
            <Collapsible.Trigger
              ref={ref}
              aria-label={q.title}
              className="group flex w-full items-center gap-2 rounded-md py-3.5 text-left text-sm font-medium hover:text-sky-800 aria-expanded:text-sky-800 @sm:gap-4 @sm:py-4 @sm:text-base dark:hover:text-sky-300 dark:aria-expanded:text-sky-300"
              onKeyDown={(e) => {
                if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key))
                  return;
                const nodes = Array.from(
                  ref.current
                    ?.closest("ul")
                    ?.querySelectorAll<HTMLButtonElement>("h4 button") ?? [],
                );
                e.preventDefault();
                const idx = nodes.indexOf(e.currentTarget);
                nodes[
                  e.key === "Home"
                    ? 0
                    : e.key === "End"
                      ? nodes.length - 1
                      : (idx + (e.key === "ArrowUp" ? -1 : 1) + nodes.length) %
                        nodes.length
                ]?.focus();
              }}
            >
              <span
                aria-hidden="true"
                className="grid w-5 shrink-0 place-items-center text-xs text-ink/60 tabular-nums"
              >
                {String(number).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <Highlight text={q.title} query={query} />
              </span>
              <span className="relative grid size-6 shrink-0 place-items-center rounded-md group-hover:bg-sky-100 dark:group-hover:bg-sky-500/20">
                <AnswerToggle keyboard={keyboard} />
              </span>
            </Collapsible.Trigger>
          </h4>
          <button
            className={small}
            aria-pressed={saved}
            aria-label={"Save " + q.title}
            title={saved ? "Remove bookmark" : "Save answer"}
            onClick={onSave}
          >
            <Bookmark
              className={
                (saved ? "scale-110 " : "") +
                (keyboard
                  ? ""
                  : "motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle")
              }
              saved={saved}
            />
          </button>
        </div>
        <Collapsible.Panel
          className={
            "h-(--collapsible-panel-height) overflow-hidden data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 " +
            (keyboard
              ? ""
              : "motion-safe:transition-[height,opacity] motion-safe:duration-[290ms,205ms] motion-safe:ease-settle motion-safe:data-ending-style:duration-[255ms,175ms]")
          }
        >
          <div className="space-y-3 pb-5 text-sm/relaxed text-ink/80 @sm:pr-9 @sm:pl-9 @3xl:text-[0.95rem]">
            <p>
              <Highlight text={q.body} query={query} />
            </p>
            {q.id === "first" && <ContributionFlow />}
            {steps[q.id] && (
              <ol className="list-decimal space-y-1 pl-5 marker:text-sky-700 dark:marker:text-sky-400">
                {steps[q.id].map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}
            {snippet && (
              <div className="flex items-start justify-between gap-2 rounded-lg border border-ink/15 bg-(--color-surface) p-2">
                <pre className="min-w-0 p-1 text-xs/5 wrap-anywhere whitespace-pre-wrap">
                  <code>{snippet}</code>
                </pre>
                <CopyButton snippet={snippet} id={q.id} />
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2">
              {(q.topic !== "DevClub OS" || q.panel === "Trash") && (
                <button className={toolLink} onClick={() => open(q.panel)}>
                  Open {q.panel}
                  <ArrowUpRight />
                </button>
              )}
              {source && (
                <a
                  className={toolLink}
                  href={source[1]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {source[0]}
                  <ArrowUpRight />
                </a>
              )}
            </div>
            {related && (
              <button
                className="flex items-center gap-1 text-left text-sm font-medium text-sky-800 hover:underline dark:text-sky-300"
                onClick={() => jump(related.id)}
              >
                Related · {related.title}
                <ArrowRight className="size-4 shrink-0" />
              </button>
            )}
            <div className="flex flex-wrap items-center gap-1 text-xs">
              <span>{vote ? "Feedback saved here" : "Was this helpful?"}</span>
              <button
                className={small}
                aria-label="Helpful"
                aria-pressed={vote === 1}
                onClick={() => onVote(1)}
              >
                <ThumbsUp />
              </button>
              <button
                className={small}
                aria-label="Not helpful"
                aria-pressed={vote === -1}
                onClick={() => onVote(-1)}
              >
                <ThumbsDown />
              </button>
              <CopyButton id={q.id} />
            </div>
            {vote === -1 && (
              <a
                href={
                  "mailto:" +
                  contact +
                  "?subject=" +
                  encodeURIComponent("FAQ feedback · " + q.title)
                }
                className="text-sky-800 underline dark:text-sky-300"
              >
                Tell the team what’s missing
              </a>
            )}
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
    </li>
  );
}
