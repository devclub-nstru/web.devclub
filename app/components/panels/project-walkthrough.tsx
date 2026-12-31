import { useSite } from "@/app/context/site";
import { useId, useState } from "react";
import type { Project } from "@/app/data/projects";

import { ProjectArt } from "./project-art";

export function ProjectWalkthrough({ project }: { project: Project }) {
  const { walkthroughs, copy } = useSite();

  const steps = walkthroughs[project.repo];
  const [current, setCurrent] = useState(0);
  const name = useId();
  return (
    <fieldset className="group min-w-0">
      <legend className="mb-2 text-sm font-semibold text-ink">
        {copy["project-walkthrough"]["Explore the workflow"]}
      </legend>
      <div className="grid grid-cols-3 gap-1.5 @sm:gap-3">
        {steps.map(([art, label], i) => (
          <label
            key={label}
            className="relative grid min-w-0 cursor-pointer gap-1 rounded-lg border border-ink/10 bg-(--color-surface) px-1 pt-2 pb-2.5 text-center text-xs font-medium text-ink/75 select-none hover:border-violet-400 has-checked:border-[#855bc7] has-checked:text-[#6842a8] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-700 @min-[27rem]:text-sm dark:has-checked:text-violet-300"
          >
            <input
              type="radio"
              className="sr-only"
              name={name}
              checked={current === i}
              onChange={() => setCurrent(i)}
            />
            <span
              className={
                "block self-center group-has-focus-visible:transition-none motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle [&_svg]:w-full [&_svg]:max-w-32 [&>div]:h-auto " +
                (current === i ? "" : "motion-safe:scale-90")
              }
            >
              <ProjectArt project={{ art }} />
            </span>
            <span>{label}</span>
          </label>
        ))}
      </div>
      <div
        className="mt-3 grid text-sm/relaxed text-ink/80"
        aria-live="polite"
        aria-atomic="true"
      >
        {steps.map(([, label, description], i) => (
          <p
            key={label}
            aria-hidden={i !== current}
            className={
              "col-start-1 row-start-1 transition-opacity duration-150 ease-out group-has-focus-visible:transition-none motion-safe:transition-[opacity,translate] " +
              (current === i
                ? "opacity-100"
                : "pointer-events-none opacity-0 select-none motion-safe:translate-y-1")
            }
          >
            {description}
          </p>
        ))}
      </div>
    </fieldset>
  );
}
