import { Bookmark, Search } from "lucide-react";
import Image from "next/image";
import { type MouseEvent, useLayoutEffect, useRef, useState } from "react";
import { useWindowHistory } from "@/app/context/window-history";
import {
  levels,
  matchesSearch,
  resources,
  topics,
  type Resource,
} from "@/app/data/resources";
import { useResourceProgress } from "@/app/hooks/resource-progress";
import fox from "@/app/icon.svg";
import { IllustrationPlayback } from "./illustration-motion";
import { ResourceGuide } from "./resource-guide";
import {
  completedSteps,
  PathProgress,
  ResourcePath,
  UpNext,
} from "./resource-path";

const chip =
  "min-h-8 rounded-md border border-ink/15 bg-white px-2 text-xs font-medium text-ink/75 transition-colors hover:border-ink/35 focus-visible:transition-none aria-pressed:border-violet-300 aria-pressed:bg-violet-100 aria-pressed:text-violet-950 @min-[30rem]:px-3 @min-[30rem]:text-sm";
const stages = ["In progress", "Completed"] as const;

export function Resources() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(0);
  const [level, setLevel] = useState<Resource["level"]>();
  const [stage, setStage] = useState<(typeof stages)[number]>();
  const [saved, setSaved] = useState(false);
  const { marks, toggle, warning } = useResourceProgress();
  const {
    value: current,
    visit,
    pointer,
  } = useWindowHistory<Resource | undefined>(undefined);
  const area = useRef<HTMLElement>(null);
  const last = useRef<HTMLButtonElement | null>(null);
  const scroll = useRef(0);
  useLayoutEffect(() => {
    const viewport = area.current?.closest<HTMLElement>("[data-window-scroll]");
    if (!viewport) return;
    if (current) {
      viewport.scrollTop = 0;
      area.current?.querySelector("h3")?.focus({ preventScroll: true });
    } else if (last.current) {
      viewport.scrollTop = scroll.current;
      const target = last.current.isConnected
        ? last.current
        : area.current?.querySelector("input");
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "nearest" });
    }
  }, [current]);

  const terms = query.toLowerCase().trim().split(/\s+/);
  const savedCount = resources.filter((item) => marks.has(item.id)).length;
  const matches = resources.filter((item) => {
    const count = completedSteps(item, marks);
    return (
      (!topic || item.category === topics[topic]) &&
      (!level || item.level === level) &&
      (!saved || marks.has(item.id)) &&
      (!stage ||
        (stage === "Completed"
          ? count === item.steps.length
          : count > 0 && count < item.steps.length)) &&
      matchesSearch(item, terms)
    );
  });
  function open(item: Resource, event: MouseEvent<HTMLButtonElement>) {
    last.current = event.currentTarget;
    scroll.current =
      area.current?.closest<HTMLElement>("[data-window-scroll]")?.scrollTop ??
      0;
    visit(item, event.detail > 0);
  }
  function clear() {
    setTopic(0);
    setQuery("");
    setLevel(undefined);
    setStage(undefined);
    setSaved(false);
  }
  return (
    <IllustrationPlayback>
      <article
        ref={area}
        className="mx-auto max-w-6xl px-3 py-4 @min-[21rem]:px-4 @min-[36rem]:p-7 @min-[52rem]:px-[6.5%] @min-[52rem]:py-9"
      >
        {warning && (
          <p role="alert" className="mb-3 rounded-md bg-amber-100 p-2 text-sm">
            Browser storage unavailable. Changes may be lost when you close
            Resources.
          </p>
        )}
        {current && (
          <div
            className={
              pointer
                ? "motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0"
                : undefined
            }
          >
            <ResourceGuide
              key={current.id}
              next={resources[resources.indexOf(current) + 1]}
              visit={visit}
              item={current}
              marks={marks}
              toggle={toggle}
              finish={(fromPointer) => visit(undefined, fromPointer)}
            />
          </div>
        )}
        <div hidden={!!current}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xl font-semibold tracking-tight @min-[24rem]:text-2xl">
              <Image src={fox} width={37} height={35} alt="" />
              DevClub
              <span className="ml-1 hidden border-l border-ink/20 pl-3 text-sm font-medium tracking-normal text-ink/65 @min-[27rem]:inline">
                NST × RU
              </span>
            </div>
            <button
              aria-label="Saved resources"
              aria-pressed={saved}
              onClick={() => setSaved(!saved)}
              className="inline-flex min-h-9 items-center gap-2 rounded-md border border-ink/15 bg-white px-3 text-sm font-medium shadow-sm hover:border-ink/35 aria-pressed:border-violet-300 aria-pressed:bg-violet-100 aria-pressed:text-violet-950"
            >
              <Bookmark size={15} className={saved ? "fill-current" : ""} />
              Saved <span className="tabular-nums">{savedCount}</span>
            </button>
          </div>
          <div className="my-5 flex flex-col gap-3 @min-[42rem]:flex-row @min-[42rem]:items-center @min-[42rem]:justify-between">
            <h3 className="text-3xl font-semibold tracking-tight @min-[52rem]:text-[2.4rem]">
              Learning <span className="text-[#75469b]">paths.</span>
            </h3>
            <label className="flex h-11 min-w-0 items-center gap-2 rounded-lg border border-ink/15 bg-white px-3 shadow-sm focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100 @min-[42rem]:w-80">
              <Search className="size-4 shrink-0 text-ink/60" />
              <input
                type="search"
                aria-label="Search resources"
                placeholder="Search resources…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="min-w-0 flex-1 outline-none"
              />
            </label>
          </div>
          <div className="grid min-w-0 items-start gap-5 border-t border-ink/15 pt-5 @min-[48rem]:grid-cols-[13.5rem_minmax(0,1fr)] @min-[48rem]:gap-7">
            <PathProgress marks={marks} topic={topic} choose={setTopic} />
            <div className="min-w-0">
              {matches.length > 0 && (
                <UpNext items={matches} marks={marks} open={open} />
              )}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Skill level"
                  className="flex gap-1.5"
                >
                  {levels.map((name) => (
                    <button
                      key={name}
                      aria-pressed={level === name}
                      className={chip}
                      onClick={() =>
                        setLevel(level === name ? undefined : name)
                      }
                    >
                      {name}
                    </button>
                  ))}
                </div>
                <span
                  aria-hidden="true"
                  className="mx-1 hidden h-5 w-px bg-ink/15 @min-[31rem]:block"
                />
                <div
                  role="group"
                  aria-label="Progress"
                  className="flex gap-1.5"
                >
                  {stages.map((name) => (
                    <button
                      key={name}
                      aria-pressed={stage === name}
                      className={chip}
                      onClick={() =>
                        setStage(stage === name ? undefined : name)
                      }
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="my-4 flex min-h-6 items-center justify-between text-sm">
                <p role="status" className="font-medium tabular-nums">
                  {matches.length}{" "}
                  {matches.length === 1 ? "resource" : "resources"}
                </p>
                {Boolean(query || topic || level || saved || stage) && (
                  <button
                    className="font-medium text-violet-800 hover:underline"
                    onClick={clear}
                  >
                    Reset filters
                  </button>
                )}
              </div>
              {matches.length ? (
                <ResourcePath
                  matches={matches}
                  marks={marks}
                  toggle={toggle}
                  open={open}
                />
              ) : (
                <div className="grid justify-items-center gap-3 rounded-xl border border-dashed border-ink/20 px-4 py-9 text-center">
                  {saved && !savedCount ? (
                    <>
                      <Bookmark size={24} />
                      <h4 className="font-semibold">No saved resources yet</h4>
                      <p className="text-sm text-ink/70">
                        Use the bookmark on a guide to save it here.
                      </p>
                    </>
                  ) : (
                    <>
                      <Search size={24} />
                      <h4 className="font-semibold">No matching resources</h4>
                      <p className="text-sm text-ink/70">
                        Try another topic or remove a filter.
                      </p>
                    </>
                  )}
                  <button className={chip} onClick={clear}>
                    Browse all resources
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </IllustrationPlayback>
  );
}
