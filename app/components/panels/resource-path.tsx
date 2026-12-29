import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  CircleCheck,
  Flag,
} from "lucide-react";
import type { MouseEvent } from "react";
import { resources, topics, type Resource } from "@/app/data/resources";
import { ProjectArt } from "./project-art";

export type ResourceProps = {
  item: Resource;
  marks: ReadonlySet<string>;
  toggle: (key: string) => void;
};

export function completedSteps(item: Resource, marks: ReadonlySet<string>) {
  return item.steps.filter((_, i) => marks.has(item.id + ":" + i)).length;
}

export function SaveButton({ item, marks, toggle }: ResourceProps) {
  return (
    <button
      aria-label={"Save " + item.title}
      aria-pressed={marks.has(item.id)}
      onClick={() => toggle(item.id)}
      className="relative grid size-9 shrink-0 place-items-center rounded-md text-ink/60 transition-colors hover:bg-violet-50 hover:text-violet-800 focus-visible:transition-none aria-pressed:text-violet-800 motion-safe:active:not-focus-visible:scale-95 aria-pressed:[&>svg]:fill-current"
    >
      <Bookmark size={17} />
    </button>
  );
}

export function ProgressLine({
  value,
  total,
  label,
}: {
  value: number;
  total: number;
  label: string;
}) {
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemax={total}
      className="block h-1.5 w-full overflow-hidden rounded-full bg-ink/10"
    >
      <span
        style={{ transform: "scaleX(" + value / total + ")" }}
        className={
          "block h-full origin-left rounded-full motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle " +
          (value === total ? "bg-teal-600" : "bg-[#8050a3]")
        }
      />
    </span>
  );
}

const tracks = topics.map((name, index) => {
  const items = resources.filter(
    (item) => index === 0 || item.category === name,
  );
  return {
    name,
    items,
    total: items.reduce((sum, item) => sum + item.steps.length, 0),
  };
});

export function PathProgress({
  marks,
  topic,
  choose,
}: {
  marks: ReadonlySet<string>;
  topic: number;
  choose: (index: number) => void;
}) {
  const progress = tracks.map(({ items, total, name }) => ({
    name,
    total,
    done: items.reduce((sum, item) => sum + completedSteps(item, marks), 0),
  }));
  const { done, total } = progress[0];
  const percent = Math.round((100 * done) / total);
  const completed = resources.filter(
    (item) => completedSteps(item, marks) === item.steps.length,
  ).length;
  return (
    <aside className="min-w-0 @min-[48rem]:sticky @min-[48rem]:top-5 @min-[48rem]:border-r @min-[48rem]:border-ink/15 @min-[48rem]:pr-5">
      <div className="flex items-center gap-3">
        <div className="relative grid size-16 shrink-0 place-items-center">
          <svg
            aria-hidden="true"
            className="absolute inset-0 -rotate-90"
            viewBox="0 0 64 64"
            fill="none"
            strokeWidth={5}
          >
            <circle cx={32} cy={32} r={28} className="stroke-ink/10" />
            {done > 0 && (
              <circle
                cx={32}
                cy={32}
                r={28}
                pathLength={total}
                strokeDasharray={done + " " + total}
                strokeLinecap="round"
                className={
                  done === total ? "stroke-teal-600" : "stroke-[#8050a3]"
                }
              />
            )}
          </svg>
          <strong className="text-base font-semibold tracking-tight tabular-nums">
            {percent}%
          </strong>
        </div>
        <div>
          <h4 className="font-semibold">Your progress</h4>
          <p className="text-xs text-ink/70 tabular-nums">
            {done} of {total} steps
          </p>
          <p className="text-xs text-ink/70 tabular-nums">
            {completed} of {resources.length} guides
          </p>
        </div>
      </div>
      <div
        className="mt-4 grid grid-cols-5 gap-1 @min-[48rem]:mt-6 @min-[48rem]:grid-cols-1 @min-[48rem]:gap-2"
        role="group"
        aria-label="Resource category"
      >
        {progress.map(({ name, total, done }, i) => (
          <button
            key={name}
            aria-label={name}
            aria-pressed={i === topic}
            className="grid min-h-11 min-w-0 content-center gap-1.5 rounded-md px-0.5 py-2 text-[11px] font-medium hover:bg-ink/5 aria-pressed:bg-violet-100 aria-pressed:text-violet-950 @min-[23rem]:px-1 @min-[23rem]:text-xs @min-[32rem]:text-sm @min-[48rem]:px-3 @min-[48rem]:py-3"
            onClick={() => choose(i)}
            onKeyDown={(e) => {
              const offset = ["ArrowRight", "ArrowDown"].includes(e.key)
                ? 1
                : ["ArrowLeft", "ArrowUp"].includes(e.key)
                  ? -1
                  : 0;
              if (!offset && e.key !== "Home" && e.key !== "End") return;
              e.preventDefault();
              const next =
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? tracks.length - 1
                    : (i + tracks.length + offset) % tracks.length;
              choose(next);
              e.currentTarget.parentElement
                ?.querySelectorAll("button")
                [next]?.focus();
            }}
          >
            <span className="flex items-center justify-center gap-1 @min-[48rem]:justify-between">
              {name}
              <span className="hidden text-xs text-ink/65 tabular-nums @min-[48rem]:inline">
                {done}/{total}
              </span>
            </span>
            <ProgressLine
              value={done}
              total={total}
              label={name + " practice steps"}
            />
          </button>
        ))}
      </div>
    </aside>
  );
}

type OpenGuide = (item: Resource, event: MouseEvent<HTMLButtonElement>) => void;

export function UpNext({
  items,
  marks,
  open,
}: {
  items: Resource[];
  marks: ReadonlySet<string>;
  open: OpenGuide;
}) {
  const pending = items.filter(
    (item) => completedSteps(item, marks) < item.steps.length,
  );
  const recent = [...marks]
    .reverse()
    .find(
      (key) =>
        key.includes(":") &&
        pending.some((item) => key.startsWith(item.id + ":")),
    );
  const next =
    pending.find((item) => recent?.startsWith(item.id + ":")) ?? pending[0];
  if (!next)
    return (
      <div className="flex items-center gap-3 pb-5 text-teal-800">
        <CircleCheck />
        <p className="font-medium">
          All matching guides complete. Revisit any lesson below.
        </p>
      </div>
    );
  const count = completedSteps(next, marks);
  const task = next.steps.find((_, i) => !marks.has(next.id + ":" + i));
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-2 pb-5 @min-[36rem]:gap-5">
      <div className="grid min-w-0 justify-items-start gap-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#75469b]">
          <Flag size={14} />
          {count ? "Continue learning" : "Up next"} · {next.category}
        </span>
        <h4 className="text-xl leading-tight font-semibold tracking-tight text-balance @min-[36rem]:text-2xl">
          {next.title}
        </h4>
        <p className="max-w-lg text-sm leading-relaxed text-pretty text-ink/75">
          {task}
        </p>
        <button
          onClick={(e) => open(next, e)}
          className="mt-1 inline-flex min-h-9 items-center gap-2 rounded-md border border-ink/15 bg-tangerine px-3 text-sm font-semibold shadow-sm hover:bg-orange-300 motion-safe:active:not-focus-visible:scale-97"
        >
          {count ? "Resume guide" : "Start guide"}
          <ArrowRight size={15} />
        </button>
      </div>
      <div className="[&_svg]:w-20 @min-[24rem]:[&_svg]:w-32 @min-[36rem]:[&_svg]:w-44 [&>div]:h-auto">
        <ProjectArt project={next} />
      </div>
    </div>
  );
}

export function ResourcePath({
  matches,
  marks,
  toggle,
  open,
}: { matches: Resource[]; open: OpenGuide } & Omit<ResourceProps, "item">) {
  return (
    <div className="grid gap-6">
      {tracks.slice(1).map(({ name, items }) => {
        const visible = items.filter((item) => matches.includes(item));
        if (!visible.length) return null;
        return (
          <section key={name}>
            <h4 className="flex items-center gap-2 border-b border-ink/15 pb-2 text-lg font-semibold tracking-tight">
              {name}
              <span className="text-xs font-normal tracking-normal text-ink/65">
                {
                  items.filter(
                    (item) => completedSteps(item, marks) === item.steps.length,
                  ).length
                }{" "}
                of {items.length} complete
              </span>
            </h4>
            <ol>
              {visible.map((item) => {
                const count = completedSteps(item, marks);
                const done = count === item.steps.length;
                return (
                  <li
                    key={item.id}
                    className="group relative flex items-center gap-1 border-b border-ink/10"
                  >
                    <button
                      aria-label={item.title}
                      onClick={(e) => open(item, e)}
                      className="group/lesson flex min-w-0 flex-1 items-center gap-3 rounded-md py-4 text-left @min-[28rem]:gap-4"
                    >
                      <span
                        aria-hidden="true"
                        className={
                          "grid size-7 shrink-0 place-items-center rounded-full border text-xs font-semibold tabular-nums " +
                          (done
                            ? "border-teal-700 bg-teal-700 text-white"
                            : count
                              ? "border-violet-400 bg-violet-100 text-violet-950"
                              : "border-ink/20 bg-white text-ink/65")
                        }
                      >
                        {done ? (
                          <Check size={15} />
                        ) : (
                          String(items.indexOf(item) + 1).padStart(2, "0")
                        )}
                      </span>
                      <span className="grid min-w-0 flex-1 gap-1">
                        <span className="text-xs text-ink/65">
                          {item.source} · {item.format} · {item.level}
                        </span>
                        <strong className="leading-tight font-semibold group-hover/lesson:text-violet-800">
                          {item.title}
                        </strong>
                        <span className="text-sm leading-relaxed text-pretty text-ink/75">
                          {item.summary}
                        </span>
                        <span className="flex items-center gap-2 text-xs text-ink/70 tabular-nums @min-[34rem]:hidden">
                          {count}/{item.steps.length} steps
                        </span>
                      </span>
                      <span className="hidden w-16 gap-1.5 text-xs text-ink/65 tabular-nums @min-[34rem]:grid">
                        {count}/{item.steps.length} steps
                        <ProgressLine
                          value={count}
                          total={item.steps.length}
                          label={item.title}
                        />
                      </span>
                      <ChevronRight className="hidden size-4 text-ink/50 motion-safe:transition-transform motion-safe:group-hover/lesson:translate-x-0.5 @min-[34rem]:block" />
                    </button>
                    <SaveButton item={item} marks={marks} toggle={toggle} />
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
