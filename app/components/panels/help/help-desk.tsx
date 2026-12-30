import { useEffect, useEffectEvent, useRef, useState } from "react";
import {
  Bookmark,
  CheckCheck,
  Dices,
  ListFilter,
  Mail,
} from "@/app/components/ui/doodles";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useIsPresent,
  useReducedMotion,
} from "motion/react";
import { contact } from "@/app/data/club";
import { byId, highlights, questions, type Question } from "@/app/data/faq";
import {
  isTopic,
  linkedQuestion,
  lookup,
  searchHelp,
  type Section,
} from "@/app/lib/help";
import { toggle, useHelpStorage } from "@/app/hooks/help-storage";
import { useWindowHistory } from "@/app/context/window-history";
import { WindowTools, toolLink } from "../../window/window-tools";
import { ToolFilter } from "../../window/tool-filter";
import { IllustrationPlayback } from "../illustration-motion";
import type { Panel } from "../contents";
import { Answer } from "./answer";
import { Sidebar, MobileSections, sectionSpring } from "./navigation";
import { Dictionary, Guide, Secret } from "./guide";
import { HelpHeader } from "./help-header";

type Page = { section: Section; focus?: string };
type Props = { open: (panel: Panel) => void };
const filters = [
  { name: "All answers", icon: ListFilter },
  { name: "Helpful", icon: CheckCheck },
] as const;
const textAction =
  "inline-flex min-h-8 items-center gap-1.5 rounded-md text-sm font-medium text-sky-800 hover:underline motion-safe:active:not-focus-visible:scale-97";

function sectionQuestions(section: Section, saved: string[]) {
  if (section === "Overview") return lookup(highlights);
  if (section === "Saved") return lookup(saved);
  return questions.filter((q) => q.topic === section);
}

export function HelpDesk({ open }: Props) {
  const storage = useHelpStorage();
  const { data, setData } = storage;
  const [initial] = useState<Page>(() => {
    const link = linkedQuestion();
    return link
      ? { section: link.topic, focus: link.id }
      : { section: data.topic };
  });
  const { value, visit, index, pointer } = useWindowHistory(initial);
  const [unlocked, setUnlocked] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  function jump(id: string) {
    const question = byId.get(id);
    if (question) visit({ section: question.topic, focus: id }, !keyboard);
  }
  const follow = useEffectEvent(() => {
    const question = linkedQuestion();
    if (question) jump(question.id);
  });
  useEffect(() => {
    function change() {
      follow();
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    const { section } = value;
    setData((old) => ({
      ...old,
      topic: isTopic(section) || section === "Overview" ? section : old.topic,
    }));
  }, [value, setData]);
  function choose(section: Section, fromPointer = !keyboard) {
    if (section === "Dictionary") setUnlocked(true);
    visit({ section }, fromPointer);
  }
  const reduced = useReducedMotion();
  const animate = pointer && !reduced;
  const nav = { section: value.section, choose, unlocked };
  return (
    <MotionConfig reducedMotion="user">
      <IllustrationPlayback>
        <div
          className="flex h-full min-h-0"
          onPointerDownCapture={() => setKeyboard(false)}
          onKeyDownCapture={(event) => {
            setKeyboard(true);
            if (
              event.target instanceof HTMLInputElement &&
              event.target.type === "search" &&
              ["ArrowDown", "Enter"].includes(event.key)
            ) {
              const first =
                event.currentTarget.querySelector<HTMLButtonElement>(
                  "article:not([inert]) h4 button",
                );
              if (first) {
                event.preventDefault();
                first.focus();
                if (
                  event.key === "Enter" &&
                  first.getAttribute("aria-expanded") !== "true"
                )
                  first.click();
              }
            }
          }}
        >
          <Sidebar {...nav} saved={data.saved.length} animate={animate} />
          <div className="relative min-w-0 flex-1 overflow-hidden">
            <AnimatePresence initial={false} custom={animate}>
              <Reader
                key={[index, value.section, value.focus].join("-")}
                {...nav}
                page={value}
                jump={jump}
                open={open}
                storage={storage}
                keyboard={keyboard}
                pointer={animate}
              />
            </AnimatePresence>
          </div>
        </div>
      </IllustrationPlayback>
    </MotionConfig>
  );
}

function Reader({
  page,
  jump,
  open,
  storage,
  keyboard,
  pointer,
  choose,
  unlocked,
}: Props & {
  page: Page;
  jump: (id: string) => void;
  storage: ReturnType<typeof useHelpStorage>;
  keyboard: boolean;
  pointer: boolean;
  choose: (value: Section) => void;
  unlocked: boolean;
}) {
  const present = useIsPresent();
  const { section, focus } = page;
  const { data, setData, warning } = storage;
  const [query, setQuery] = useState("");
  const [filter, setFilter] =
    useState<(typeof filters)[number]["name"]>("All answers");
  const [expanded, setExpanded] = useState<string[]>(focus ? [focus] : []);
  const [thanks, setThanks] = useState(false);
  const viewport = useRef<HTMLElement>(null);
  const search = query.trim().toLowerCase();
  const secret = ["404", "42", "hello world", "dictionary"].includes(search);
  const guided =
    !search && (section === "Find my answer" || section === "Dictionary");
  const base = search
    ? searchHelp(search)
    : sectionQuestions(section, data.saved);
  const results = base.filter(
    (q) => filter === "All answers" || data.positive.includes(q.id),
  );
  if (focus && !search)
    results.sort((a, b) => Number(b.id === focus) - Number(a.id === focus));
  const all =
    results.length > 0 && results.every((q) => expanded.includes(q.id));

  function change(text: string) {
    setQuery(text.slice(0, 120));
    setExpanded([]);
    setThanks(false);

    viewport.current?.scrollTo(0, 0);
  }
  function toggleQuestions(ids: string[], show: boolean) {
    setThanks(false);
    setExpanded((old) =>
      show
        ? [...new Set([...old, ...ids])]
        : old.filter((id) => !ids.includes(id)),
    );
  }
  function vote(id: string, value: number) {
    setThanks(value === 1 && !data.positive.includes(id));
    setData((old) => ({
      ...old,
      positive:
        value === 1
          ? toggle(old.positive, id)
          : old.positive.filter((x) => x !== id),
      negative:
        value === -1
          ? toggle(old.negative, id)
          : old.negative.filter((x) => x !== id),
    }));
  }
  function random() {
    const pool = questions.filter((q) => !expanded.includes(q.id));
    jump(pool[Math.floor(Math.random() * pool.length)]?.id ?? questions[0].id);
  }
  return (
    <>
      {present && (
        <WindowTools label="Search help" value={query} change={change}>
          <MobileSections
            section={section}
            choose={choose}
            unlocked={unlocked}
          />
          <button
            className={toolLink}
            title="Surprise me"
            aria-label="Surprise me"
            onClick={random}
          >
            <Dices />
            <span className="hidden @5xl:inline">Surprise me</span>
          </button>
          <button
            className={toolLink}
            title="Saved answers"
            aria-label="Saved answers"
            onClick={() => choose("Saved")}
          >
            <Bookmark saved={section === "Saved"} />
          </button>
          {!guided && (
            <ToolFilter
              label="Filter answers"
              options={filters}
              value={filter}
              onChange={(value) => {
                setFilter(value);
                setExpanded([]);
                viewport.current?.scrollTo(0, 0);
              }}
            />
          )}
        </WindowTools>
      )}
      <motion.article
        ref={viewport}
        aria-label="Help Desk"
        inert={!present}
        aria-hidden={!present}
        initial={pointer ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={pointer ? sectionSpring : { duration: 0 }}
        variants={{
          leave: (animate: boolean) => ({
            opacity: 0,
            y: animate ? -6 : 0,
            transition: animate ? sectionSpring : { duration: 0 },
          }),
        }}
        exit="leave"
        className="absolute inset-0 min-w-0 [scrollbar-gutter:stable] overflow-y-auto overscroll-contain [overflow-anchor:none] inert:pointer-events-none"
      >
        <div className="mx-auto max-w-4xl px-4 pt-4 pb-6 @sm:px-7 @3xl:px-10 @3xl:pt-6">
          {warning && (
            <p role="status" className="text-sm text-orange-900">
              Browser storage unavailable or unreadable. Changes may only last
              in this window.
            </p>
          )}
          <HelpHeader
            section={section}
            search={search}
            count={results.length}
            thanks={thanks}
            reading={expanded.length > 0}
            choose={choose}
          />
          {guided ? (
            section === "Dictionary" ? (
              <Dictionary jump={jump} />
            ) : (
              <Guide jump={jump} open={open} />
            )
          ) : secret ? (
            <Secret query={search} unlock={() => choose("Dictionary")} />
          ) : (
            <>
              <div className="mt-4 flex min-h-11 items-center justify-between gap-2 border-b border-ink/20 text-sm @sm:mt-6">
                <span className="font-semibold">
                  {filter !== "All answers"
                    ? filter
                    : section === "Overview" && !search
                      ? "Popular questions"
                      : "Questions"}{" "}
                  <span className="ml-1 text-xs font-normal text-ink/60 tabular-nums">
                    {results.length}
                  </span>
                </span>
                {results.length > 0 && (
                  <button
                    className={textAction}
                    onClick={() =>
                      toggleQuestions(
                        results.map((q) => q.id),
                        !all,
                      )
                    }
                  >
                    {all ? "Collapse all" : "Expand all"}
                  </button>
                )}
              </div>
              {results.length ? (
                <ul>
                  {results.map((q: Question, i) => (
                    <Answer
                      key={q.id}
                      question={q}
                      number={i + 1}
                      query={search}
                      expanded={expanded.includes(q.id)}
                      saved={data.saved.includes(q.id)}
                      vote={
                        data.positive.includes(q.id)
                          ? 1
                          : data.negative.includes(q.id)
                            ? -1
                            : 0
                      }
                      keyboard={keyboard}
                      onToggle={(show) => toggleQuestions([q.id], show)}
                      onSave={() =>
                        setData((old) => ({
                          ...old,
                          saved: toggle(old.saved, q.id),
                        }))
                      }
                      onVote={(value) => vote(q.id, value)}
                      open={open}
                      jump={jump}
                    />
                  ))}
                </ul>
              ) : (
                <div className="py-8 text-center text-sm">
                  <p>
                    {filter !== "All answers"
                      ? "No answers match this filter."
                      : search
                        ? "No match yet. Try “join”, “Git” or “workshop”."
                        : section === "Saved"
                          ? "Use the bookmark beside a question to save it."
                          : "No questions in this section."}
                  </p>
                  <button
                    className={textAction}
                    onClick={() => {
                      if (filter !== "All answers") setFilter("All answers");
                      else if (search) change("");
                      else choose("Overview");
                    }}
                  >
                    {filter !== "All answers"
                      ? "Clear filter"
                      : search
                        ? "Clear search"
                        : "View popular questions"}
                  </button>
                </div>
              )}
            </>
          )}
          <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-ink/65">
            <span>Still stuck?</span>
            <a
              href={"mailto:" + contact + "?subject=DevClub%20Help%20Desk"}
              className={textAction}
            >
              <Mail size={15} />
              Ask the team
            </a>
          </footer>
        </div>
      </motion.article>
    </>
  );
}
