import { useSite } from "@/app/context/site";
import { ArrowUpRight, ArrowRight } from "@/app/components/ui/doodles";

import type { Resource } from "@/app/data/resources";
import { ProjectArt } from "./project-art";
import {
  completedSteps,
  ProgressLine,
  type ResourceProps,
} from "./resource-path";

export function ResourceGuide({
  finish,
  next,
  visit,
  ...props
}: ResourceProps & {
  next?: Resource;
  visit: (item: Resource, pointer: boolean) => void;
  finish: (pointer: boolean) => void;
}) {
  const { lessons, copy } = useSite();

  const { item, marks, toggle } = props;
  const lesson = lessons[item.id];
  const count = completedSteps(item, marks);
  return (
    <div className="mx-auto max-w-4xl">
      <div className="grid items-center gap-4 border-b border-ink/15 pb-6 @min-[37rem]:grid-cols-[1.6fr_1fr]">
        <div className="grid justify-items-start gap-4">
          <h3
            tabIndex={-1}
            className="text-3xl font-semibold tracking-tight outline-none @min-[52rem]:text-[2.4rem]"
          >
            {item.title}
          </h3>
          <p className="leading-relaxed text-pretty text-ink/80">
            {item.description}
          </p>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-ink/20 bg-tangerine px-3 text-sm font-medium text-ink shadow-sm transition-colors hover:bg-orange-300 focus-visible:transition-none dark:text-paper"
          >
            {copy["resource-guide"]["Open on"]} {item.source}
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="row-start-1 @min-[37rem]:row-auto [&_svg]:w-36 @min-[37rem]:[&_svg]:w-full @min-[37rem]:[&_svg]:max-w-64 [&>div]:h-auto">
          <ProjectArt project={item} />
        </div>
      </div>
      <div className="grid items-start gap-6 pt-6 @min-[44rem]:grid-cols-[1.3fr_1fr] @min-[44rem]:gap-8">
        <div>
          {[
            ["Before you start", lesson.setup],
            ["Worked example", lesson.example],
            ["What to produce", lesson.output],
          ].map(([title, body]) => (
            <section key={title} className="mb-5">
              <h4 className="mb-1 text-xl font-semibold tracking-tight">
                {title}
              </h4>
              <p className="leading-relaxed text-pretty text-ink/80">{body}</p>
            </section>
          ))}
        </div>
        <aside className="group/checklist @min-[44rem]:sticky @min-[44rem]:top-5 @min-[44rem]:border-l @min-[44rem]:border-ink/15 @min-[44rem]:pl-6">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-xl font-semibold tracking-tight">
              {copy["resource-guide"]["Practice checklist"]}
            </h4>
            <span
              role="status"
              className="text-sm font-medium text-[#75469b] tabular-nums dark:text-violet-300"
            >
              {count} {copy["resource-guide"]["of"]} {item.steps.length}{" "}
              {copy["resource-guide"]["done"]}
            </span>
          </div>
          <ProgressLine
            label="Practice checklist"
            value={count}
            total={item.steps.length}
          />
          <div className="mt-2">
            {item.steps.map((step, i) => {
              const key = item.id + ":" + i;
              return (
                <label
                  key={key}
                  className="flex min-h-14 cursor-pointer items-start gap-3 border-b border-ink/10 py-3 text-sm/relaxed hover:text-violet-900 has-checked:text-teal-800 dark:hover:text-violet-200 dark:has-checked:text-teal-300"
                >
                  <input
                    type="checkbox"
                    className="mt-1 size-4 shrink-0 cursor-pointer accent-teal-700"
                    checked={marks.has(key)}
                    onChange={() => toggle(key)}
                  />
                  {step}
                </label>
              );
            })}
          </div>
          <div className="mt-4 grid justify-items-start gap-3">
            {count === item.steps.length && next && (
              <button
                className="flex min-h-10 items-center gap-2 text-left text-sm font-semibold text-violet-800 hover:underline dark:text-violet-300"
                onClick={(e) => visit(next, e.detail > 0)}
              >
                {copy["resource-guide"]["Next guide"]} {next.title}
                <ArrowRight className="size-4 shrink-0" />
              </button>
            )}
            <p className="text-sm text-ink/65">
              {count === item.steps.length
                ? "Checklist complete."
                : "Only checklist steps count toward progress."}
            </p>
            <button
              onClick={(e) => finish(e.detail > 0)}
              className="min-h-9 rounded-md border border-ink/15 bg-(--color-surface) px-3 text-sm font-medium shadow-sm hover:border-ink/35"
            >
              {copy["resource-guide"]["Return to library"]}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
