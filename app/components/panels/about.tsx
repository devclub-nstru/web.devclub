import { useSite } from "@/app/context/site";
import { WindowTools } from "../window/window-tools";
import { useWindowHistory } from "@/app/context/window-history";
import { Tabs } from "@base-ui/react/tabs";
import {
  ArrowUpRight,
  ArrowRight,
  Terminal,
  Layers,
  Workflow,
  Braces,
  Mail,
  Github,
  Linkedin,
  Instagram,
} from "@/app/components/ui/doodles";
import Image from "next/image";
import fox from "@/app/icon.svg";
import { brandLogos } from "./brand-logos";
import { useState } from "react";

import { Glyph, type Shortcut } from "@/app/components/ui/icons";
import { AboutNavigation, CopyButton } from "./about-actions";
import { ClubLife, Scrapbook } from "./club-life";
import { ContributorGuide, Questions } from "./contributor-guide";
import { AboutShowcase } from "./about-showcase";
import { ProjectPreview } from "./project-preview";

const action =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-ink/20 px-3 py-2 text-sm font-medium shadow-[0_3px_0_#37270830] transition-[background-color,scale] duration-150 ease-out dark:border-black/40 motion-safe:active:not-focus-visible:scale-97 [&>svg]:size-4";
const jumpLink =
  "inline-flex min-h-10 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline motion-safe:active:not-focus-visible:scale-97 [&>svg]:size-4";
const icons = [Layers, Workflow, Braces];

function Contact() {
  const { contact } = useSite();

  return (
    <a
      href={"mailto:" + contact}
      className="inline-flex min-w-0 items-center gap-2 text-sm underline-offset-4 hover:underline"
    >
      <Mail className="size-4 shrink-0" />
      <span className="wrap-anywhere">{contact}</span>
    </a>
  );
}

function ProjectTabs({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (index: number) => void;
}) {
  const { projects, organization, copy } = useSite();

  const [keyboard, setKeyboard] = useState(false);
  return (
    <Tabs.Root
      id="about-projects"
      tabIndex={-1}
      className="scroll-mt-5"
      value={selected}
      onValueChange={(value) => {
        if (typeof value === "number" && projects[value]) onSelect(value);
      }}
      onKeyDownCapture={() => setKeyboard(true)}
      onPointerDownCapture={() => setKeyboard(false)}
    >
      <Tabs.List
        activateOnFocus
        aria-label="DevClub projects"
        className="relative isolate grid grid-cols-3 rounded-t-tool border border-ink/15 bg-(--color-surface) dark:border-black/35"
      >
        <Tabs.Indicator
          className={
            "absolute bottom-0 left-0 -z-10 h-0.5 w-1/3 rounded-full transition-colors duration-150 " +
            projects[selected].color +
            (keyboard
              ? " transition-none"
              : " motion-safe:transition-[translate,background-color] motion-safe:duration-200 motion-safe:ease-settle")
          }
          style={{ translate: `${selected * 100}% 0` }}
        />
        {projects.map(({ name }, index) => {
          const Symbol = icons[index];
          return (
            <Tabs.Tab
              key={name}
              value={index}
              className="flex min-h-11 items-center justify-center gap-2 rounded-t-md px-1 text-xs font-medium text-ink/75 transition-colors duration-150 hover:bg-ink/5 focus-visible:-outline-offset-4 data-active:font-semibold data-active:text-ink @lg:text-base"
            >
              <Symbol className="hidden size-4 @lg:block" />
              {name}
            </Tabs.Tab>
          );
        })}
      </Tabs.List>
      <div className="rounded-b-tool border-x border-b border-ink/15 bg-(--color-surface) shadow-sm dark:border-black/35">
        {projects.map((project, index) => (
          <Tabs.Panel
            key={project.repo}
            value={index}
            aria-hidden={selected !== index}
            keepMounted
            className={
              "hidden:hidden grid items-stretch gap-5 p-3 outline-offset-2 data-ending-style:hidden @min-[40rem]:grid-cols-[1.35fr_1fr] @min-[40rem]:gap-7 @min-[40rem]:p-6" +
              (keyboard
                ? ""
                : " motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0")
            }
          >
            <ProjectPreview index={index} />
            <div className="flex min-w-0 flex-col items-start justify-center gap-3">
              <h4 className="text-xl/tight font-medium tracking-tight @3xl:text-2xl">
                {project.title}
              </h4>
              <p className="text-sm/relaxed text-ink/80 @3xl:text-base">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 text-xs text-ink/75 [&>svg]:size-4"
                  >
                    {brandLogos[tag]}
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  className={
                    action +
                    " bg-tangerine text-ink hover:bg-orange-300 dark:text-paper"
                  }
                  href={project.url}
                >
                  {project.action}
                  <ArrowUpRight />
                </a>
                <a
                  className="inline-flex items-center gap-1.5 py-2 text-sm underline underline-offset-4 hover:text-violet-800 dark:hover:text-violet-300 [&>svg]:size-4"
                  href={organization + "/" + project.repo}
                >
                  <Glyph name="github" />
                  {copy["about"]["GitHub"]}
                </a>
              </div>
            </div>
            <div className="col-span-full grid min-w-0 gap-3 border-t border-ink/10 pt-4">
              <div className="flex items-start gap-2 text-sm text-ink/80">
                <Terminal className="mt-0.5 size-4 shrink-0" />
                <p>
                  <strong className="font-medium text-ink">
                    {copy["about"]["Try it locally"]}{" "}
                  </strong>
                  {project.exercise}
                </p>
              </div>
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-1 rounded-md border border-ink/10 bg-paper px-3 py-1">
                <samp className="min-w-0 font-mono text-xs/relaxed wrap-anywhere select-text">
                  {copy["about"]["git clone"]} {organization}/{project.repo}
                  {copy["about"]["git"]}
                </samp>
                <CopyButton
                  value={
                    "git clone " + organization + "/" + project.repo + ".git"
                  }
                  label="Copy command"
                />
              </div>
            </div>
          </Tabs.Panel>
        ))}
      </div>
    </Tabs.Root>
  );
}

export function About({ open }: { open: (name: Shortcut) => void }) {
  const { copy, discord, organization, brand } = useSite();

  const { value: selected, visit: setSelected } = useWindowHistory(0);
  return (
    <article
      id="about-top"
      tabIndex={-1}
      className="mx-auto max-w-6xl space-y-8 p-4 @xl:p-7 @min-[52rem]:space-y-10 @min-[52rem]:px-[5%] @min-[52rem]:py-9"
    >
      <div>
        <WindowTools>
          <header className="flex w-full items-center justify-between gap-1 rounded-tool border border-ink/15 bg-(--color-surface) px-2 shadow-sm dark:border-black/35">
            <Image
              unoptimized
              src={brand.logo || fox}
              width={21}
              height={20}
              alt=""
              className="hidden @sm:block"
            />
            <AboutNavigation />
          </header>
        </WindowTools>
        <div className="grid items-center gap-7 pt-2 @2xl:grid-cols-[1.1fr_1fr] @4xl:gap-12">
          <div>
            <p className="mb-2 text-sm font-medium text-teal-800 dark:text-teal-300">
              {copy["about"]["NST"]}{" "}
              <a
                href={copy["about"]["rishihood edu in"]}
                className="underline-offset-4 hover:underline"
              >
                {copy["about"]["Rishihood University"]}
              </a>{" "}
              {copy["about"]["Sonipat"]}
            </p>
            <h2 className="text-4xl/tight font-semibold tracking-tight @4xl:text-5xl">
              {copy["about"]["We re"]}{" "}
              <span className="relative inline-block">
                {copy["about"]["DevClub"]}{" "}
                <svg
                  aria-hidden
                  viewBox="0 0 180 12"
                  className="absolute -bottom-1 left-0 w-full text-tangerine"
                >
                  <path
                    d="M3 9Q74 -2 177 6Q96 3 55 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink/80">
              {copy["about"]["We re the student developer club"]}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={discord}
                className={
                  action +
                  " bg-tangerine text-ink hover:bg-orange-300 dark:text-paper"
                }
              >
                {copy["about"]["Join Discord"]} <ArrowUpRight />
              </a>
              <button className={jumpLink} onClick={() => open("Community")}>
                {copy["about"]["Meet the team"]} <ArrowRight />
              </button>
            </div>
          </div>
          <Scrapbook />
        </div>
      </div>
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <h3 className="text-xl font-semibold tracking-tight @sm:text-2xl">
            {copy["about"]["Try our projects"]}
          </h3>
          <button className={jumpLink} onClick={() => open("Projects")}>
            {copy["about"]["All projects"]} <ArrowRight />
          </button>
        </div>
        <ProjectTabs selected={selected} onSelect={setSelected} />
        <AboutShowcase />
      </section>
      <ContributorGuide />
      <ClubLife />
      <Questions open={open} />
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-5 dark:border-black/30">
        <Contact />
        <div className="flex items-center gap-2">
          <a
            href={organization}
            aria-label="GitHub"
            className="grid size-9 place-items-center rounded-tool text-ink/80 transition-[background-color,color,scale] duration-150 ease-out hover:bg-ink/6 hover:text-ink motion-safe:active:not-focus-visible:scale-95 [&>svg]:size-5"
          >
            <Github />
          </a>
          <a
            href={copy["about"]["www linkedin com company dev club"]}
            aria-label="LinkedIn"
            className="grid size-9 place-items-center rounded-tool text-ink/80 transition-[background-color,color,scale] duration-150 ease-out hover:bg-ink/6 hover:text-ink motion-safe:active:not-focus-visible:scale-95 [&>svg]:size-5"
          >
            <Linkedin />
          </a>
          <a
            href={copy["about"]["www instagram com devclub nstru"]}
            aria-label="Instagram"
            className="grid size-9 place-items-center rounded-tool text-ink/80 transition-[background-color,color,scale] duration-150 ease-out hover:bg-ink/6 hover:text-ink motion-safe:active:not-focus-visible:scale-95 [&>svg]:size-5"
          >
            <Instagram />
          </a>
        </div>
      </footer>
    </article>
  );
}
