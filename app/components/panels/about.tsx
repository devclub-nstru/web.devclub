import { Tabs } from "@base-ui/react/tabs";
import {
  ArrowUpRight,
  Check,
  Terminal,
  Layers,
  Workflow,
  Braces,
  Mail,
} from "lucide-react";
import Image from "next/image";
import fox from "@/app/icon.svg";
import { brandLogos } from "./brand-logos";
import { useState } from "react";
import {
  contact,
  discord,
  organization,
  productPillars,
  projects,
} from "@/app/data/club";
import { sections } from "@/app/data/content";
import { Glyph, Icon } from "@/app/components/ui/icons";
import { AboutNavigation, CopyButton } from "./about-actions";
import { ClubLife } from "./club-life";
import { ContributionPicker } from "./contribution-picker";
import { ContributorGuide, Questions } from "./contributor-guide";
import { AboutShowcase } from "./about-showcase";
import { ProjectPreview } from "./project-preview";

const action =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-ink/20 px-3 py-2 text-sm font-medium shadow-[0_3px_0_#37270830] transition-[background-color,scale] duration-150 ease-out motion-safe:active:not-focus-visible:scale-97 [&>svg]:size-4";
const icons = [Layers, Workflow, Braces];

function Contact() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <a
        href={"mailto:" + contact}
        className="inline-flex min-w-0 items-center gap-2 underline-offset-4 hover:underline"
      >
        <Mail className="size-4 shrink-0" />
        <span className="wrap-anywhere">{contact}</span>
      </a>
      <CopyButton value={contact} label="Copy email address" />
    </div>
  );
}

function ProjectTabs({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (index: number) => void;
}) {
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
        className="relative isolate grid grid-cols-3"
      >
        <Tabs.Indicator
          className={
            "absolute inset-y-0 left-0 -z-10 w-1/3 rounded-t-md transition-colors duration-150 " +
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
              className="flex min-h-11 items-center justify-center gap-2 rounded-t-md px-1 text-xs font-medium text-ink/75 transition-colors duration-150 hover:bg-ink/5 focus-visible:-outline-offset-4 data-active:text-white @min-[32rem]:text-base"
            >
              <Symbol className="hidden size-4 @min-[32rem]:block" />
              {name}
            </Tabs.Tab>
          );
        })}
      </Tabs.List>
      <div
        className={
          "rounded-b-md border-4 bg-white shadow-sm " +
          (keyboard ? "" : "transition-colors duration-200 ease-settle ") +
          projects[selected].border
        }
      >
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
              <h4 className="text-xl leading-tight font-medium tracking-tight @min-[48rem]:text-2xl">
                {project.title}
              </h4>
              <p className="text-sm leading-relaxed text-ink/80 @min-[48rem]:text-base">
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
                  className={action + " bg-tangerine hover:bg-orange-300"}
                  href={project.url}
                >
                  {project.action}
                  <ArrowUpRight />
                </a>
                <a
                  className="inline-flex items-center gap-1.5 py-2 text-sm underline underline-offset-4 hover:text-violet-800 [&>svg]:size-4"
                  href={organization + "/" + project.repo}
                >
                  <Glyph name="github" />
                  GitHub
                </a>
              </div>
            </div>
            <div className="col-span-full grid min-w-0 gap-3 border-t border-ink/10 pt-4">
              <div className="flex items-start gap-2 text-sm text-ink/80">
                <Terminal className="mt-0.5 size-4 shrink-0" />
                <p>
                  <strong className="font-medium text-ink">
                    Try it locally.{" "}
                  </strong>
                  {project.exercise}
                </p>
              </div>
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-1 rounded-md border border-ink/10 bg-paper px-3 py-1">
                <samp className="min-w-0 font-mono text-xs leading-relaxed wrap-anywhere select-text">
                  git clone {organization}/{project.repo}.git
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

export function About() {
  const [selected, setSelected] = useState(0);
  return (
    <article
      id="about-top"
      tabIndex={-1}
      className="mx-auto max-w-6xl space-y-9 p-4 @min-[36rem]:p-7 @min-[52rem]:space-y-12 @min-[52rem]:px-[6.5%] @min-[52rem]:py-9"
    >
      <header>
        <div className="mb-6 grid gap-3 @min-[42rem]:mb-8 @min-[42rem]:flex @min-[42rem]:items-center @min-[42rem]:justify-between">
          <div className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <Image src={fox} width={37} height={35} alt="" />
            DevClub
            <span className="ml-1 border-l border-ink/20 pl-3 text-sm font-medium tracking-normal text-ink/65">
              NST × RU
            </span>
          </div>
          <AboutNavigation />
        </div>
        <div className="grid items-start gap-6 @min-[42rem]:grid-cols-[1.15fr_1fr] @min-[42rem]:gap-9 @min-[56rem]:gap-14">
          <div className="space-y-3">
            <h3 className="text-3xl leading-[1.1] font-semibold tracking-tight text-balance @min-[52rem]:text-[2.4rem]">
              We build <span className="text-[#7553bb]">in the open.</span>
            </h3>
            <p className="leading-relaxed text-ink/85 @min-[56rem]:text-lg">
              {sections.About.description}
            </p>
          </div>
          <div className="relative rounded-md border border-ink/15 bg-white p-4 shadow-menu">
            <Image
              src="/club-fox.svg"
              width={124}
              height={84}
              alt=""
              className="absolute -top-4 right-2 w-18 @min-[42rem]:-top-12 @min-[42rem]:w-24 @min-[52rem]:w-30"
            />
            <h3 className="pr-16 text-lg font-medium @min-[42rem]:pr-20">
              Join DevClub
            </h3>
            <ul className="mt-2 mb-4 space-y-1.5 text-sm">
              {[
                "Choose a project on GitHub",
                "Ask for a first issue on Discord",
                "Contribute code, design or documentation",
              ].map((text) => (
                <li key={text} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                  {text}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              <a
                href={discord}
                className={action + " grow bg-tangerine hover:bg-orange-300"}
              >
                Join Discord
                <ArrowUpRight />
              </a>
              <a
                href={organization}
                className={action + " grow bg-paper hover:bg-stone-100"}
              >
                <Glyph name="github" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </header>
      <ProjectTabs selected={selected} onSelect={setSelected} />
      <AboutShowcase />

      <section className="space-y-5 border-t border-ink/12 pt-10">
        <div className="max-w-2xl space-y-2">
          <h3 className="text-2xl font-medium tracking-tight">
            How DevClub helps you{" "}
            <span className="text-teal-700">build better products</span>
          </h3>
          <p className="leading-relaxed text-ink/75">
            Work with other students on campus tools, reusable components and
            developer libraries.
          </p>
        </div>
        <ol className="grid gap-7 @min-[42rem]:grid-cols-2 @min-[42rem]:gap-x-10">
          {productPillars.map(({ title, description, icon }) => (
            <li key={title} className="flex items-start gap-4">
              <Icon name={icon} />
              <div>
                <h4 className="mb-1 text-lg font-medium">{title}</h4>
                <p className="text-sm leading-relaxed text-ink/75">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ContributionPicker selected={selected} onSelect={setSelected} />
      <ContributorGuide />
      <ClubLife />
      <Questions />

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-5">
        <Contact />
        <div className="flex gap-4 text-sm underline underline-offset-4">
          <a href="https://www.linkedin.com/company/dev-club-nstru/">
            LinkedIn
          </a>
          <a href="https://www.instagram.com/devclub.nstru/">Instagram</a>
        </div>
        <AboutNavigation back />
      </footer>
    </article>
  );
}
