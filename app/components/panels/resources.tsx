import { useSite } from "@/app/context/site";
import { WindowTools } from "../window/window-tools";
import { Search } from "@/app/components/ui/doodles";
import { type MouseEvent, useLayoutEffect, useRef, useState } from "react";
import { useWindowHistory } from "@/app/context/window-history";
import { matchesSearch, topics, type Resource } from "@/app/data/resources";
import { useResourceProgress } from "@/app/hooks/resource-progress";
import { IllustrationPlayback } from "./illustration-motion";
import { ResourceGuide } from "./resource-guide";
import { PathProgress, ResourcePath, UpNext } from "./resource-path";

const chip =
  "min-h-8 rounded-md border border-ink/15 bg-(--color-surface) px-2 text-xs font-medium text-ink/75 transition-colors hover:border-ink/35 focus-visible:transition-none aria-pressed:border-violet-300 aria-pressed:bg-violet-100 aria-pressed:text-violet-950 dark:aria-pressed:border-violet-400/50 dark:aria-pressed:bg-violet-500/22 dark:aria-pressed:text-violet-100 @min-[30rem]:px-3 @min-[30rem]:text-sm";

export function Resources() {
  const { resources, copy } = useSite();

  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(0);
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
        : area.current?.closest("[role=dialog]")?.querySelector("input");
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "nearest" });
    }
  }, [current]);

  useLayoutEffect(() => {
    const viewport = area.current?.closest("[data-window-scroll]");
    if (viewport) viewport.scrollTop = 0;
  }, [query, topic]);
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = resources.filter(
    (item) =>
      (!topic || item.category === topics[topic]) && matchesSearch(item, terms),
  );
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
  }
  return (
    <IllustrationPlayback>
      <article
        ref={area}
        className="mx-auto max-w-6xl px-3 py-4 @min-[21rem]:px-4 @xl:p-7 @min-[52rem]:px-[6.5%] @min-[52rem]:py-9"
      >
        {warning && (
          <p
            role="alert"
            className="mb-3 rounded-md bg-amber-100 p-2 text-sm dark:bg-amber-500/20 dark:text-amber-100"
          >
            {copy["resources"]["Browser storage unavailable Changes may be"]}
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
          {!current && (
            <WindowTools
              label="Search resources"

              value={query}
              change={setQuery}
            >
              <span
                role="status"
                className="shrink-0 px-2 text-xs text-ink/65 tabular-nums"
              >
                {matches.length} {matches.length === 1 ? "guide" : "guides"}
              </span>
            </WindowTools>
          )}
          <div className="grid min-w-0 items-start gap-5 @3xl:grid-cols-[13.5rem_minmax(0,1fr)] @3xl:gap-7">
            <PathProgress marks={marks} topic={topic} choose={setTopic} />
            <div className="min-w-0">
              {matches.length > 0 && <UpNext items={matches} marks={marks} />}
              {matches.length ? (
                <ResourcePath matches={matches} marks={marks} open={open} />
              ) : (
                <div className="grid justify-items-center gap-3 rounded-xl border border-dashed border-ink/20 px-4 py-9 text-center">
                  <Search size={24} />
                  <h4 className="font-semibold">
                    {copy["resources"]["No matching resources"]}
                  </h4>
                  <p className="text-sm text-ink/70">
                    {copy["resources"]["Try another topic or search term"]}
                  </p>
                  <button className={chip} onClick={clear}>
                    {copy["resources"]["Browse all resources"]}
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
