"use client";

import { useSite } from "@/app/context/site";
import { MotionConfig, motion } from "motion/react";
import { useEffect, useRef, useState, type Ref } from "react";
import {
  Mail,
  Pencil,
  ArrowUpRight,
  Github,
} from "@/app/components/ui/doodles";
import { FoxStamp, type StampOffset } from "./fox-stamp";

const field =
  "mt-1.5 block w-full rounded-tool border border-ink/20 bg-paper/60 px-3 py-2 text-base font-normal shadow-xs placeholder:text-ink/50 transition-[border-color,background-color,box-shadow] duration-150 ease-out hover:border-ink/35 focus:border-violet-600 focus:bg-(--color-surface) focus:outline-2 focus:outline-violet-200 dark:border-black/40 dark:hover:border-black/55 dark:focus:border-violet-400 dark:focus:outline-violet-500/35";
const subject = "Joining DevClub NST × RU";

const easeOut = [0.22, 1, 0.36, 1] as const;

const foldSpring = {
  type: "spring",
  stiffness: 320,
  damping: 28,
  mass: 0.85,
} as const;

const flapSpring = {
  type: "spring",
  stiffness: 270,
  damping: 24,
  mass: 0.85,
} as const;

function measureOffset(
  from: HTMLElement | null,
  to: HTMLElement | null,
  root: HTMLElement | null,
): StampOffset {
  if (!from || !to || !root) return { x: 0, y: 0 };
  const locate = (target: HTMLElement) => {
    let x = 0;
    let y = 0;
    let node: HTMLElement | null = target;
    while (node && node !== root) {
      x += node.offsetLeft + node.clientLeft;
      y += node.offsetTop + node.clientTop;
      node =
        node.offsetParent instanceof HTMLElement ? node.offsetParent : null;
    }
    return { x, y };
  };
  const a = locate(from);
  const b = locate(to);
  return {
    x: b.x - a.x + (to.clientWidth - from.clientWidth) / 2,
    y: b.y - a.y + (to.clientHeight - from.clientHeight) / 2,
  };
}

function normalizeGithubHandle(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const stripped = trimmed
    .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
    .replace(/^@+/, "");
  const handle = stripped.split(/[/?#\s]/)[0] ?? "";
  if (!handle) return "";
  return `@${handle} (https://github.com/${handle})`;
}

export function JoinLetter({ ref }: { ref: Ref<HTMLElement> }) {
  const { contact, copy } = useSite();

  const [name, setName] = useState("");
  const [year, setYear] = useState("");
  const [github, setGithub] = useState("");
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [landingOffset, setLandingOffset] = useState<StampOffset>({
    x: 0,
    y: 0,
  });

  const cardRef = useRef<HTMLDivElement>(null);
  const headerSlotRef = useRef<HTMLDivElement>(null);
  const envelopeSlotRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const yearRef = useRef<HTMLInputElement>(null);
  const githubRef = useRef<HTMLInputElement>(null);
  const noteRef = useRef<HTMLTextAreaElement>(null);

  const githubIntro = normalizeGithubHandle(github);
  const nameValid = Boolean(name.trim());
  const yearValid = Boolean(year.trim());
  const githubValid = Boolean(githubIntro);
  const noteValid = Boolean(note.trim());
  const allValid = nameValid && yearValid && githubValid && noteValid;

  useEffect(() => {
    if (!preview || !cardRef.current) return;
    const observer = new ResizeObserver(() => {
      setLandingOffset(
        measureOffset(
          headerSlotRef.current,
          envelopeSlotRef.current,
          cardRef.current,
        ),
      );
    });
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [preview]);
  const intro = [
    name.trim() && "I’m " + name.trim(),
    year.trim(),
    githubIntro && "GitHub: " + githubIntro,
  ]
    .filter(Boolean)
    .join(" · ");

  const message = [
    "Hi DevClub!",
    intro,
    note.trim(),
    "Could you tell me when I can apply to join and what I should prepare?",
    "Thanks!",
  ]
    .filter(Boolean)
    .join("\n\n");

  const href =
    "mailto:" +
    contact +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(message.toWellFormed().replaceAll("\n", "\r\n"));

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        ref={ref}
        tabIndex={-1}
        aria-label="Membership email"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: easeOut }}
        className="relative min-w-0 scroll-mt-4 self-start overflow-hidden rounded-xl border border-ink/20 bg-(--color-surface) shadow-menu dark:border-black/40"
      >
        <div className="h-1.5 bg-[repeating-linear-gradient(-50deg,#d97558_0_10px,transparent_10px_20px,#638fb9_20px_30px,transparent_30px_40px)]" />
        <div ref={cardRef} className="relative space-y-4 p-4 @xl:p-6">
          <div className="relative z-30 flex items-center justify-between gap-3 border-b border-dashed border-ink/20 pb-4">
            <div className="min-w-0">
              <h3 className="text-xl font-semibold tracking-tight">
                {copy["join-letter"]["Your introduction"]}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-ink/75 select-text">
                <span>
                  {copy["join-letter"]["To"]}{" "}
                  <span className="font-medium text-ink">{contact}</span>
                </span>
              </div>
            </div>
            <div
              ref={headerSlotRef}
              className="relative z-30 h-20 w-18 shrink-0 @xl:h-24 @xl:w-21"
            >
              <FoxStamp
                preview={preview}
                keyboard={keyboard}
                landingOffset={landingOffset}
              />
            </div>
          </div>

          <div className="grid perspective-midrange">
            <motion.div
              inert={preview}
              initial={false}
              style={{ transformOrigin: "top center" }}
              animate={{
                opacity: preview ? 0 : 1,
                scale: preview ? 0.97 : 1,
                y: preview ? 8 : 0,
              }}
              transition={
                keyboard
                  ? { duration: 0 }
                  : {
                      ...foldSpring,
                      opacity: {
                        duration: preview ? 0.14 : 0.22,
                        delay: preview ? 0 : 0.08,
                        ease: easeOut,
                      },
                    }
              }
              className="col-start-1 row-start-1 grid content-start gap-3.5 text-sm font-medium"
            >
              <div className="grid items-end gap-3 @sm:grid-cols-[1.35fr_0.65fr]">
                <label className="min-w-0">
                  {copy["join-letter"]["Your name"]}{" "}
                  <span
                    aria-hidden="true"
                    className="text-red-600 dark:text-red-400"
                  >
                    *
                  </span>
                  <input
                    ref={nameRef}
                    required
                    aria-invalid={submitted && !nameValid}
                    className={
                      field +
                      (submitted && !nameValid
                        ? " border-red-600/65 dark:border-red-400/70"
                        : "")
                    }
                    autoComplete="given-name"
                    placeholder={copy["join-letter"]["First name"]}
                    value={name}
                    maxLength={48}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className="min-w-0">
                  {copy["join-letter"]["Year"]}{" "}
                  <span
                    aria-hidden="true"
                    className="text-red-600 dark:text-red-400"
                  >
                    *
                  </span>
                  <input
                    ref={yearRef}
                    required
                    aria-invalid={submitted && !yearValid}
                    className={
                      field +
                      (submitted && !yearValid
                        ? " border-red-600/65 dark:border-red-400/70"
                        : "")
                    }
                    placeholder={copy["join-letter"]["Year 1"]}
                    value={year}
                    maxLength={24}
                    onChange={(e) => setYear(e.target.value)}
                  />
                </label>
              </div>
              <label className="min-w-0">
                {copy["join-letter"]["GitHub ID"]}{" "}
                <span
                  aria-hidden="true"
                  className="text-red-600 dark:text-red-400"
                >
                  *
                </span>
                <div
                  className={
                    "relative mt-1.5 flex items-center rounded-tool border bg-paper/60 shadow-xs transition-[border-color,background-color,box-shadow] duration-150 ease-out focus-within:border-violet-600 focus-within:bg-(--color-surface) focus-within:outline-2 focus-within:outline-violet-200 hover:border-ink/35 dark:focus-within:border-violet-400 dark:focus-within:outline-violet-500/35 dark:hover:border-black/55 " +
                    (submitted && !githubValid
                      ? "border-red-600/65 dark:border-red-400/70"
                      : "border-ink/20 dark:border-black/40")
                  }
                >
                  <span
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-1.5 pl-3 text-ink/55 select-none"
                  >
                    <Github className="size-4" />
                    <span className="font-mono text-sm">@</span>
                  </span>
                  <input
                    ref={githubRef}
                    required
                    aria-invalid={submitted && !githubValid}
                    className="min-w-0 flex-1 bg-transparent px-2 py-2 pr-3 text-base font-normal placeholder:text-ink/50 focus:outline-none"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder={copy["join-letter"]["octocat"]}
                    value={github}
                    maxLength={64}
                    onChange={(e) => setGithub(e.target.value)}
                  />
                </div>
              </label>
              <label className="min-w-0">
                {copy["join-letter"]["What are you learning"]}{" "}
                <span
                  aria-hidden="true"
                  className="text-red-600 dark:text-red-400"
                >
                  *
                </span>
                <textarea
                  ref={noteRef}
                  required
                  aria-invalid={submitted && !noteValid}
                  aria-label="What are you learning?"
                  className={
                    field +
                    " resize-none" +
                    (submitted && !noteValid
                      ? " border-red-600/65 dark:border-red-400/70"
                      : "")
                  }
                  rows={4}
                  placeholder={
                    copy["join-letter"]["I m learning Git and would"]
                  }
                  maxLength={300}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
                <span className="mt-1.5 flex items-center justify-between gap-2 text-xs font-normal text-ink/65">
                  <span>{copy["join-letter"]["All fields are required"]}</span>
                  <span className="tabular-nums">{note.length} / 300</span>
                </span>
              </label>
            </motion.div>

            <motion.div
              inert={!preview}
              tabIndex={preview ? 0 : -1}
              role="region"
              aria-label="Email preview"
              initial={false}
              style={{ transformOrigin: "top center" }}
              animate={{
                opacity: preview ? 1 : 0,
                scale: preview ? 1 : 0.97,
                y: preview ? 0 : -6,
              }}
              transition={
                keyboard
                  ? { duration: 0 }
                  : {
                      ...foldSpring,
                      delay: preview ? 0.06 : 0,
                      opacity: {
                        duration: preview ? 0.2 : 0.14,
                        delay: preview ? 0.06 : 0,
                        ease: easeOut,
                      },
                    }
              }
              className="relative col-start-1 row-start-1 flex h-0 min-h-full flex-col overflow-hidden rounded-tool border border-ink/18 bg-[#fcf9ee] shadow-sm select-text dark:border-black/40 dark:bg-[#2a292f]"
            >
              <motion.div
                aria-hidden="true"
                initial={false}
                style={{ transformOrigin: "top center" }}
                animate={{
                  rotateX: preview ? 0 : -88,
                  opacity: preview ? 1 : 0,
                }}
                transition={
                  keyboard
                    ? { duration: 0 }
                    : {
                        ...flapSpring,
                        delay: preview ? 0.08 : 0,
                        opacity: {
                          duration: preview ? 0.18 : 0.12,
                          delay: preview ? 0.06 : 0,
                          ease: easeOut,
                        },
                      }
                }
                className="pointer-events-none relative shrink-0 backface-hidden"
              >
                <svg
                  viewBox="0 0 400 44"
                  preserveAspectRatio="none"
                  className="block h-9 w-full drop-shadow-[0_2px_3px_rgba(27,33,25,0.08)]"
                >
                  <path
                    d="M0 0H400L200 42Z"
                    fill="#f4efe0"
                    stroke="#d7cfbb"
                    strokeWidth="1.5"
                    className="dark:fill-[#333238] dark:stroke-ink/15"
                  />
                </svg>
              </motion.div>
              <div className="mx-4 mt-1 flex shrink-0 items-end justify-between gap-3 border-b border-dashed border-ink/15 pb-3">
                <div className="min-w-0 space-y-1">
                  <span className="block text-[11px] font-medium tracking-wider text-ink/55 uppercase">
                    {copy["join-letter"]["Airmail NST RU"]}
                  </span>
                  <p className="font-semibold">{subject}</p>
                </div>
                <div
                  ref={envelopeSlotRef}
                  data-stamp-slot=""
                  aria-hidden="true"
                  className="h-20 w-18 shrink-0 rounded border border-dashed border-ink/15 bg-paper/45 @xl:h-24 @xl:w-21"
                />
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 text-sm/relaxed whitespace-pre-wrap">
                {message}
              </div>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <a
              href={href}
              onClick={(event) => {
                if (allValid) return;
                event.preventDefault();
                setSubmitted(true);
                setKeyboard(!event.detail);
                setPreview(false);
                const firstMissing = !nameValid
                  ? nameRef.current
                  : !yearValid
                    ? yearRef.current
                    : !githubValid
                      ? githubRef.current
                      : noteRef.current;
                firstMissing?.focus({ preventScroll: true });
              }}
              className="inline-flex min-h-11 grow items-center justify-center gap-2 rounded-tool border border-ink/20 bg-tangerine px-3 text-sm font-semibold text-ink shadow-[0_3px_0_#37270830] transition-[background-color,scale] duration-150 ease-out hover:bg-orange-300 motion-safe:active:not-focus-visible:scale-97 dark:border-black/40 dark:text-paper"
            >
              {copy["join-letter"]["Ask to join DevClub"]}{" "}
              <ArrowUpRight className="size-4" />
            </a>
            <button
              type="button"
              aria-label={preview ? "Edit draft" : "Preview email"}
              aria-pressed={preview}
              onClick={(e) => {
                const next = !preview;
                if (next) {
                  setLandingOffset(
                    measureOffset(
                      headerSlotRef.current,
                      envelopeSlotRef.current,
                      cardRef.current,
                    ),
                  );
                }
                setKeyboard(!e.detail);
                setPreview(next);
              }}
              className="inline-grid min-h-11 min-w-28 place-items-center rounded-tool border border-ink/20 bg-paper px-3.5 text-sm font-medium text-ink shadow-xs transition-[background-color,border-color,scale] duration-150 ease-out hover:border-ink/30 hover:bg-ink/5 motion-safe:active:not-focus-visible:scale-97 dark:border-black/40 dark:hover:border-black/55"
            >
              <motion.span
                aria-hidden={preview}
                initial={false}
                animate={{ opacity: preview ? 0 : 1, y: preview ? -4 : 0 }}
                transition={
                  keyboard
                    ? { duration: 0 }
                    : {
                        duration: preview ? 0.14 : 0.2,
                        delay: preview ? 0 : 0.04,
                        ease: easeOut,
                      }
                }
                className="col-start-1 row-start-1 inline-flex items-center gap-1.5 [&>svg]:size-4"
              >
                <Mail />
                <span>{copy["join-letter"]["Preview"]}</span>
              </motion.span>
              <motion.span
                aria-hidden={!preview}
                initial={false}
                animate={{ opacity: preview ? 1 : 0, y: preview ? 0 : 4 }}
                transition={
                  keyboard
                    ? { duration: 0 }
                    : {
                        duration: preview ? 0.2 : 0.14,
                        delay: preview ? 0.04 : 0,
                        ease: easeOut,
                      }
                }
                className="col-start-1 row-start-1 inline-flex items-center gap-1.5 [&>svg]:size-4"
              >
                <Pencil />
                <span>{copy["join-letter"]["Draft"]}</span>
              </motion.span>
            </button>
          </div>
          {submitted && !allValid && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {copy["join-letter"]["Please fill out all required fields"]}
            </p>
          )}
        </div>
      </motion.section>
    </MotionConfig>
  );
}
