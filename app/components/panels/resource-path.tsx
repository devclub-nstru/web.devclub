import { useSite } from "@/app/context/site";
import {
  Check,
  ChevronRight,
  CircleCheck,
  Flag,
} from "@/app/components/ui/doodles";
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { topics, type Resource } from "@/app/data/resources";
import { ProjectArt } from "./project-art";

export type ResourceProps = {
  item: Resource;
  marks: ReadonlySet<string>;
  toggle: (key: string) => void;
};

export function completedSteps(item: Resource, marks: ReadonlySet<string>) {
  return item.steps.filter((_, i) => marks.has(item.id + ":" + i)).length;
}

export function ProgressLine({
  value,
  total,
  label,
  decorative = false,
}: {
  value: number;
  total: number;
  label: string;
  decorative?: boolean;
}) {
  return (
    <span
      role={decorative ? undefined : "progressbar"}
      aria-label={decorative ? undefined : label}
      aria-valuenow={decorative ? undefined : value}
      aria-valuemax={decorative ? undefined : total}
      className="block h-1.5 w-full overflow-hidden rounded-full bg-ink/10"
    >
      <span
        style={{ transform: "scaleX(" + value / total + ")" }}
        className={
          "block h-full origin-left rounded-full group-has-focus-visible/checklist:transition-none motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle " +
          (value === total ? "bg-teal-600" : "bg-[#8050a3]")
        }
      />
    </span>
  );
}

const makeTracks = (resources: readonly Resource[]) =>
  topics.map((name, index) => {
    const items = resources.filter(
      (item) => index === 0 || item.category === name,
    );
    return {
      name,
      items,
      total: items.reduce((sum, item) => sum + item.steps.length, 0),
    };
  });

const categoryGrid =
  "grid grid-cols-[.7fr_.7fr_1.3fr_1.2fr_1.1fr] gap-1 @min-[26rem]:grid-cols-5 @3xl:grid-cols-1 @3xl:gap-2";
const categoryTab =
  "grid min-h-11 min-w-0 content-center gap-1.5 rounded-md px-0.5 py-2 text-[11px] font-medium @min-[23rem]:px-1 @min-[23rem]:text-xs @lg:text-sm @3xl:px-3 @3xl:py-3";
const sliderSpring = {
  stiffness: 520,
  damping: 38,
  mass: 0.75,
  restDelta: 0.25,
};

function syncCategorySlider(
  container: HTMLElement | null,
  target: HTMLElement | null | undefined,
  springs: [
    MotionValue<number>,
    MotionValue<number>,
    MotionValue<number>,
    MotionValue<number>,
  ],
  animate: boolean,
) {
  if (
    !container ||
    !target ||
    !container.clientWidth ||
    !container.clientHeight
  )
    return false;
  const values = [
    target.offsetTop,
    Math.max(0, container.clientWidth - target.offsetLeft - target.offsetWidth),
    Math.max(
      0,
      container.clientHeight - target.offsetTop - target.offsetHeight,
    ),
    target.offsetLeft,
  ];
  springs.forEach((spring, i) => {
    if (animate) spring.set(values[i]);
    else spring.jump(values[i]);
  });
  return true;
}

export function PathProgress({
  marks,
  topic,
  choose,
}: {
  marks: ReadonlySet<string>;
  topic: number;
  choose: (index: number) => void;
}) {
  const { resources, copy } = useSite();

  const group = useRef<HTMLDivElement>(null);
  const pointer = useRef(false);
  const ready = useRef(false);
  const reduced = useReducedMotion();
  const top = useSpring(0, sliderSpring);
  const right = useSpring(0, sliderSpring);
  const bottom = useSpring(0, sliderSpring);
  const left = useSpring(0, sliderSpring);
  const clipPath = useTransform(
    [top, right, bottom, left],
    ([t, r, b, l]: number[]) => `inset(${t}px ${r}px ${b}px ${l}px round 6px)`,
  );
  useLayoutEffect(() => {
    const container = group.current;
    const target = container?.querySelectorAll("button")[topic];
    const shouldAnimate = ready.current && pointer.current && !reduced;
    if (
      syncCategorySlider(
        container,
        target,
        [top, right, bottom, left],
        shouldAnimate,
      )
    ) {
      ready.current = true;
      if (container) container.dataset.ready = "true";
    }
    pointer.current = false;
  }, [topic, reduced, top, right, bottom, left]);
  useLayoutEffect(() => {
    const container = group.current;
    if (!container) return;
    const observer = new ResizeObserver(() => {
      const target = container.querySelector<HTMLButtonElement>(
        'button[aria-pressed="true"]',
      );
      if (
        syncCategorySlider(container, target, [top, right, bottom, left], false)
      ) {
        ready.current = true;
        container.dataset.ready = "true";
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [top, right, bottom, left]);

  const tracks = makeTracks(resources);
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
    <aside className="min-w-0 @3xl:sticky @3xl:top-5 @3xl:border-r @3xl:border-ink/15 @3xl:pr-5">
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
          <h4 className="font-semibold">
            {copy["resource-path"]["Your progress"]}
          </h4>
          <p className="text-xs text-ink/70 tabular-nums">
            {done} {copy["resource-path"]["of"]} {total}{" "}
            {copy["resource-path"]["steps"]}
          </p>
          <p className="text-xs text-ink/70 tabular-nums">
            {completed} {copy["resource-path"]["of"]} {resources.length}{" "}
            {copy["resource-path"]["guides"]}
          </p>
        </div>
      </div>
      <div
        ref={group}
        className={"group/tabs relative mt-4 @3xl:mt-6 " + categoryGrid}
        role="group"
        aria-label="Resource category"
      >
        {progress.map(({ name, total, done }, i) => (
          <button
            key={name}
            aria-label={name}
            aria-pressed={i === topic}
            className={
              categoryTab +
              " hover:bg-ink/5 focus-visible:outline-offset-1 aria-pressed:bg-violet-100 aria-pressed:text-violet-950 group-data-[ready=true]/tabs:aria-pressed:bg-transparent group-data-[ready=true]/tabs:aria-pressed:text-inherit group-data-[ready=true]/tabs:aria-pressed:hover:bg-transparent dark:aria-pressed:bg-violet-500/22 dark:aria-pressed:text-violet-100"
            }
            onClick={(e) => {
              pointer.current = i !== topic && e.detail > 0;
              choose(i);
            }}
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
              pointer.current = false;
              choose(next);
              e.currentTarget.parentElement
                ?.querySelectorAll("button")
                [next]?.focus();
            }}
          >
            <span className="flex items-center justify-center gap-1 @3xl:justify-between">
              {name}
              <span className="hidden text-xs text-ink/65 tabular-nums @3xl:inline">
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
        <motion.div
          aria-hidden="true"
          data-slider=""
          style={{ clipPath }}
          className={
            "pointer-events-none absolute inset-0 hidden bg-violet-100 text-violet-950 group-data-[ready=true]/tabs:grid dark:bg-violet-500/25 dark:text-violet-100 " +
            categoryGrid
          }
        >
          {progress.map(({ name, total, done }) => (
            <span key={name} className={categoryTab}>
              <span className="flex items-center justify-center gap-1 @3xl:justify-between">
                {name}
                <span className="hidden text-xs text-violet-950/70 tabular-nums @3xl:inline dark:text-violet-200/80">
                  {done}/{total}
                </span>
              </span>
              <ProgressLine
                decorative
                value={done}
                total={total}
                label={name + " practice steps"}
              />
            </span>
          ))}
        </motion.div>
      </div>
    </aside>
  );
}

type OpenGuide = (item: Resource, event: MouseEvent<HTMLButtonElement>) => void;

export function UpNext({
  items,
  marks,
}: {
  items: Resource[];
  marks: ReadonlySet<string>;
}) {
  const { copy } = useSite();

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
      <div className="flex items-center gap-3 pb-5 text-teal-800 dark:text-teal-300">
        <CircleCheck />
        <p className="font-medium">
          {copy["resource-path"]["All matching guides complete Revisit any"]}
        </p>
      </div>
    );
  const count = completedSteps(next, marks);
  const task = next.steps.find((_, i) => !marks.has(next.id + ":" + i));
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-2 pb-5 @xl:gap-5">
      <div className="grid min-w-0 justify-items-start gap-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#75469b] dark:text-violet-300">
          <Flag size={14} />
          {count ? "Continue learning" : "Up next"} · {next.category}
        </span>
        <h4 className="text-xl/tight font-semibold tracking-tight text-balance @xl:text-2xl">
          {next.title}
        </h4>
        <p className="max-w-lg text-sm/relaxed text-pretty text-ink/75">
          {task}
        </p>
      </div>
      <div className="[&_svg]:w-20 @sm:[&_svg]:w-32 @xl:[&_svg]:w-44 [&>div]:h-auto">
        <ProjectArt project={next} />
      </div>
    </div>
  );
}

export function ResourcePath({
  matches,
  marks,
  open,
}: {
  matches: Resource[];
  marks: ReadonlySet<string>;
  open: OpenGuide;
}) {
  const { copy, resources } = useSite();

  return (
    <div className="grid gap-6">
      {makeTracks(resources)
        .slice(1)
        .map(({ name, items }) => {
          const visible = items.filter((item) => matches.includes(item));
          if (!visible.length) return null;
          return (
            <section key={name}>
              <h4 className="flex items-center gap-2 border-b border-ink/15 pb-2 text-lg font-semibold tracking-tight">
                {name}
                <span className="text-xs font-normal tracking-normal text-ink/65">
                  {
                    items.filter(
                      (item) =>
                        completedSteps(item, marks) === item.steps.length,
                    ).length
                  }{" "}
                  {copy["resource-path"]["of"]} {items.length}{" "}
                  {copy["resource-path"]["complete"]}
                </span>
              </h4>
              <ol>
                {visible.map((item) => {
                  const count = completedSteps(item, marks);
                  const done = count === item.steps.length;
                  return (
                    <li
                      key={item.id}
                      className="group relative border-b border-ink/10"
                    >
                      <button
                        aria-label={item.title}
                        onClick={(e) => open(item, e)}
                        className="group/lesson flex w-full min-w-0 items-center gap-3 rounded-md py-4 text-left @md:gap-4"
                      >
                        <span
                          aria-hidden="true"
                          className={
                            "grid size-7 shrink-0 place-items-center rounded-full border text-xs font-semibold tabular-nums " +
                            (done
                              ? "border-teal-700 bg-teal-700 text-white"
                              : count
                                ? "border-violet-400 bg-violet-100 text-violet-950 dark:bg-violet-500/25 dark:text-violet-100"
                                : "border-ink/20 bg-(--color-surface) text-ink/65")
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
                          <strong className="leading-tight font-semibold group-hover/lesson:text-violet-800 dark:group-hover/lesson:text-violet-300">
                            {item.title}
                          </strong>
                          <span className="text-sm/relaxed text-pretty text-ink/75">
                            {item.summary}
                          </span>
                          <span className="flex items-center gap-2 text-xs text-ink/70 tabular-nums @min-[34rem]:hidden">
                            {count}/{item.steps.length}{" "}
                            {copy["resource-path"]["steps"]}
                          </span>
                        </span>
                        <span className="hidden w-16 gap-1.5 text-xs text-ink/65 tabular-nums @min-[34rem]:grid">
                          {count}/{item.steps.length}{" "}
                          {copy["resource-path"]["steps"]}{" "}
                          <ProgressLine
                            value={count}
                            total={item.steps.length}
                            label={item.title}
                          />
                        </span>
                        <ChevronRight className="hidden size-4 text-ink/50 motion-safe:transition-transform @min-[34rem]:block motion-safe:pointer-fine:group-hover/lesson:translate-x-0.5" />
                      </button>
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
