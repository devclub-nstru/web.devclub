import { useSite } from "@/app/context/site";
import { useState } from "react";
import { Github, Linkedin } from "../ui/doodles";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MonitorPlay,
} from "@/app/components/ui/doodles";
import { Collapsible } from "@base-ui/react/collapsible";

import { type Member, type PersonalProject } from "@/app/data/community";

import { ProjectArt } from "./project-art";

const link =
  "inline-flex min-h-8 items-center gap-1.5 rounded-md text-sm font-medium hover:text-violet-800 hover:underline dark:hover:text-violet-300 [&>svg]:size-4";

function PersonalWork({
  project,
  member,
}: {
  project: PersonalProject;
  member: Member;
}) {
  const { copy, contact } = useSite();

  const [keyboard, setKeyboard] = useState(false);
  const subject = encodeURIComponent(
    "Demo request for " + project.name + " by " + member.name,
  );
  return (
    <li className="flex min-w-0 flex-col rounded-xl border border-ink/15 bg-(--color-surface) p-4 shadow-sm transition-colors focus-within:border-violet-400 hover:border-violet-300">
      <div className="flex items-center justify-between gap-2 text-xs font-medium text-ink/65">
        <span>{project.status}</span>
        <span className="flex gap-3">
          {project.repo && member.github && (
            <a
              className={link}
              target="_blank"
              rel="noopener noreferrer"
              href={`https://github.com/${member.github}/${project.repo}`}
            >
              <Github />
              {copy["member-profile"]["GitHub"]}
            </a>
          )}
        </span>
      </div>
      <ProjectArt project={project} />
      <Collapsible.Root className="mb-2">
        <Collapsible.Trigger
          onKeyDownCapture={() => setKeyboard(true)}
          onPointerDownCapture={() => setKeyboard(false)}
          className="group/work flex w-full items-center justify-between gap-2 rounded text-left text-lg font-semibold tracking-tight hover:text-violet-800 dark:hover:text-violet-300"
        >
          {project.name}
          <ChevronDown className="size-4 shrink-0 group-data-panel-open/work:rotate-180 focus-visible:transition-none motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle" />
        </Collapsible.Trigger>
        <p className="mt-1 text-sm/relaxed text-ink/75">{project.summary}</p>
        <Collapsible.Panel
          className={
            "h-(--collapsible-panel-height) overflow-hidden text-sm/relaxed data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0" +
            (keyboard
              ? ""
              : " motion-safe:transition-[height,opacity] motion-safe:duration-200 motion-safe:ease-out")
          }
        >
          <div className="mt-3 border-t border-ink/10 pt-3">
            <strong className="font-medium text-violet-800 dark:text-violet-300">
              {copy["member-profile"]["Demo goal"]}
            </strong>
            <p>{project.milestone}</p>
            {project.stack && (
              <p className="mt-2 text-xs text-ink/70">{project.stack}</p>
            )}
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
      <div className="mt-auto">
        {project.live ? (
          <a
            className={link}
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MonitorPlay />
            {copy["member-profile"]["Live demo"]} <ArrowUpRight />
          </a>
        ) : (
          <a
            className={link + " text-violet-800 dark:text-violet-300"}
            href={`mailto:${member.email || contact}?subject=${subject}`}
          >
            <Mail />
            {copy["member-profile"]["Request demo"]}
          </a>
        )}
      </div>
    </li>
  );
}

export function MemberOverview({ member }: { member: Member }) {
  const { copy, contact } = useSite();

  return (
    <div className="min-w-0">
      <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm font-medium text-violet-800 dark:text-violet-300">
        <span>{member.focus}</span>
        <span aria-hidden="true" className="text-ink/35">
          ·
        </span>
        <span className="text-xs font-normal text-ink/65 tabular-nums">
          {copy["member-profile"]["Batch"]} {member.batch}
        </span>
        {member.role && (
          <>
            <span aria-hidden="true" className="text-ink/35">
              ·
            </span>
            <span
              className={
                "text-xs font-light tracking-wide italic " +
                (member.role === "Mavens"
                  ? "text-violet-700/85 dark:text-violet-300/90"
                  : "text-ink/60")
              }
            >
              {member.role}
            </span>
          </>
        )}
      </p>
      <h3
        tabIndex={-1}
        className="mt-1 text-3xl/tight font-semibold tracking-tight text-balance outline-none @3xl:text-4xl"
      >
        {member.name}{" "}
        <span className="inline-block -rotate-3 rounded-md border border-amber-300 bg-amber-100 px-2 py-0.5 align-middle text-base font-medium tracking-normal text-amber-950 dark:border-amber-400/35 dark:bg-amber-500/20 dark:text-amber-100">
          “{member.nickname}”
        </span>
      </h3>
      <div className="my-3 flex flex-wrap gap-x-5 gap-y-1">
        {member.github && (
          <a
            className={link}
            target="_blank"
            rel="noopener noreferrer"
            href={"https://github.com/" + member.github}
          >
            <Github />
            {copy["member-profile"]["GitHub"]}
          </a>
        )}
        {member.linkedin && (
          <a
            className={link}
            target="_blank"
            rel="noopener noreferrer"
            href={"https://www.linkedin.com/in/" + member.linkedin}
          >
            <Linkedin />
            {copy["member-profile"]["LinkedIn"]}
          </a>
        )}
        <a
          className={link}
          href={
            "mailto:" +
            (member.email || contact) +
            "?subject=" +
            encodeURIComponent("Hello " + member.name)
          }
        >
          <Mail />
          {member.email ? "Email" : "Email via DevClub"}
        </a>
      </div>
      <h4 className="sr-only">{copy["member-profile"]["Overview"]}</h4>
      {member.overview.map((paragraph) => (
        <p
          key={paragraph}
          className="mt-2 text-sm/relaxed text-pretty text-ink/80 @3xl:text-base"
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

export function MemberProjects({ member }: { member: Member }) {
  const { copy } = useSite();

  return (
    <>
      <h4 className="my-5 flex items-center gap-2 text-xl font-semibold tracking-tight">
        {copy["member-profile"]["Personal projects"]}{" "}
        <span className="text-sm font-normal text-ink/65">
          {member.projects.length}
        </span>
      </h4>
      <ul className="grid gap-4 @xl:grid-cols-2">
        {member.projects.map((project) => (
          <PersonalWork key={project.name} project={project} member={member} />
        ))}
      </ul>
    </>
  );
}
