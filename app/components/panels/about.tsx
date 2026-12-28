import { Tabs } from "@base-ui/react/tabs";
import {
  ArrowUpRight,
  Check,
  Copy,
  GitPullRequest,
  Layers,
  Workflow,
  Braces,
  MessageCircle,
  BookOpen,
  Mail,
  Hammer,
  Eye,
  Sparkles,
  GitCommitHorizontal,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  clubHighlights,
  communityGuide,
  contact,
  discord,
  newcomerQuestions,
  organization,
  productPillars,
  projects,
  sprintSteps,
} from "@/app/data/club";
import { sections } from "@/app/data/content";
import fox from "@/app/icon.svg";
import { Glyph } from "@/app/components/ui/icons";
import { AboutShowcase } from "./about-showcase";
import { ProjectPreview } from "./project-preview";

const action =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-ink/20 px-3 py-2 text-sm font-medium shadow-[0_2px_0_#1b211926] transition-[background-color,scale] duration-150 ease-out motion-safe:active:not-focus-visible:scale-97 [&>svg]:size-4";
const icons = [Layers, Workflow, Braces];
const pillarIcons = [Hammer, Eye, Sparkles, GitCommitHorizontal];
const links = [
  {
    icon: BookOpen,
    title: "Read the community guide",
    href: communityGuide,
    detail: "Start with the code of conduct and contribution guidelines.",
  },
  {
    icon: MessageCircle,
    title: "Find a first issue",
    href: discord,
    detail: "Ask in Discord about a bug, design task or documentation change.",
  },
  {
    icon: GitPullRequest,
    title: "Propose your change",
    href: organization + "?tab=repositories",
    detail:
      "Discuss the issue first. In your pull request, explain what changed and how you tested it.",
  },
];

function Contact() {
  const [result, setResult] = useState("");
  useEffect(() => {
    if (!result) return;
    const id = setTimeout(() => setResult(""), 2500);
    return () => clearTimeout(id);
  }, [result]);
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <a
        href={"mailto:" + contact}
        className="inline-flex min-w-0 items-center gap-2 underline-offset-4 hover:underline"
      >
        <Mail className="size-4 shrink-0" />
        <span className="wrap-anywhere">{contact}</span>
      </a>
      <button
        className="inline-flex items-center gap-1 rounded px-2 py-1.5 hover:bg-ink/5"
        aria-label="Copy email address"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(contact);
            setResult("Copied");
          } catch {
            setResult("Select the address to copy it");
          }
        }}
      >
        {result === "Copied" ? (
          <Check className="size-4 text-teal-700" />
        ) : (
          <Copy className="size-4" />
        )}
        <span role="status">{result}</span>
      </button>
    </div>
  );
}

function ProjectTabs() {
  const [selected, setSelected] = useState(0);
  const [keyboard, setKeyboard] = useState(false);
  return (
    <Tabs.Root
      value={selected}
      onValueChange={(value) => {
        if (typeof value === "number" && projects[value]) setSelected(value);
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
          "rounded-b-md border-4 bg-white " +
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
              "hidden:hidden grid items-stretch gap-5 p-3 outline-offset-2 data-ending-style:hidden @min-[40rem]:grid-cols-[1.14fr_1fr] @min-[40rem]:gap-7 @min-[40rem]:p-6" +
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
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-ink/10 bg-paper px-2 py-0.5 text-xs"
                  >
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
          </Tabs.Panel>
        ))}
      </div>
    </Tabs.Root>
  );
}

export function About() {
  return (
    <article className="mx-auto max-w-6xl space-y-10 p-4 @min-[36rem]:p-7 @min-[52rem]:space-y-12 @min-[52rem]:px-14 @min-[52rem]:py-10">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-5">
        <div className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
          <Image src={fox} alt="" width={35} height={33} />
          DevClub
          <span className="ml-1 border-l border-ink/20 pl-3 text-sm font-normal tracking-normal text-ink/65">
            NST × RU
          </span>
        </div>
        <span className="rounded-full border border-ink/15 bg-white px-3 py-1 text-xs font-medium text-ink/75">
          About Us · Student Engineering Collective
        </span>
      </header>

      <section className="grid items-start gap-6 @min-[40rem]:grid-cols-[1.18fr_1fr] @min-[40rem]:gap-9">
        <div className="min-w-0 space-y-4">
          <p className="text-xs font-semibold tracking-wider text-violet-700 uppercase">
            About DevClub
          </p>
          <h3 className="text-3xl leading-tight font-semibold tracking-tight text-balance @min-[52rem]:text-4xl">
            Student builders,{" "}
            <span className="text-violet-700">built in the open.</span>
          </h3>
          <p className="max-w-xl leading-relaxed text-ink/80">
            {sections.About.description}
          </p>
          <p className="max-w-xl text-sm leading-relaxed text-ink/75">
            From reusable UI primitives and state experiments to campus-wide
            event tooling, every project is designed, reviewed, and shipped
            collaboratively by students learning production engineering
            together.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {clubHighlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1 text-xs font-medium text-ink/85 shadow-2xs"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-tangerine ring-1 ring-orange-600/30"
                />
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-ink/12 bg-white p-5 shadow-menu @min-[52rem]:p-6">
          <h3 className="text-lg font-medium">Join the community</h3>
          <p className="mt-1 text-sm text-ink/70">
            Open to NST × RU students across every year and skill level.
          </p>
          <ul className="my-4 space-y-2 text-sm">
            {[
              "Find a project that interests you",
              "Ask for a first issue on Discord",
              "Contribute code, design or documentation",
            ].map((text) => (
              <li key={text} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-teal-700" />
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
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-2xl font-medium tracking-tight">
            Explore <span className="text-violet-700">interactive demos</span>
          </h3>
          <p className="mt-1 text-sm text-ink/75">
            Try live sandboxes of our open-source libraries and workflows right
            inside this window.
          </p>
        </div>
        <ProjectTabs />
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-2xl font-medium tracking-tight">
            How DevClub helps you{" "}
            <span className="text-teal-700">build better products</span>
          </h3>
          <p className="mt-1 text-sm text-ink/75">
            Real feedback loops, clear standards, and hands-on ownership from
            your first commit.
          </p>
        </div>
        <div className="grid gap-3 @min-[40rem]:grid-cols-2 @min-[40rem]:gap-4">
          {productPillars.map(({ title, description }, index) => {
            const Symbol = pillarIcons[index];
            return (
              <div
                key={title}
                className="min-w-0 rounded-xl border border-ink/12 bg-white p-4 shadow-sm @min-[44rem]:p-5"
              >
                <div className="mb-3 inline-flex size-9 items-center justify-center rounded-lg border border-ink/10 bg-paper text-teal-700">
                  <Symbol className="size-4" />
                </div>
                <h4 className="font-medium text-ink">{title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                  {description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <AboutShowcase />

      <section className="space-y-4">
        <div>
          <h3 className="text-2xl font-medium tracking-tight">
            How a <span className="text-orange-700">build sprint</span> works
          </h3>
          <p className="mt-1 text-sm text-ink/75">
            A repeatable rhythm that keeps codebases clean and contributors
            unblocked.
          </p>
        </div>
        <div className="grid gap-3 @min-[44rem]:grid-cols-3">
          {sprintSteps.map(({ step, title, description }) => (
            <div
              key={step}
              className="min-w-0 rounded-xl border border-ink/12 bg-white p-4 shadow-sm"
            >
              <span className="inline-block rounded-md border border-ink/10 bg-paper px-2 py-0.5 text-xs font-semibold text-orange-700">
                {step}
              </span>
              <h4 className="mt-3 font-medium text-ink">{title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-ink/75">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-2xl font-medium tracking-tight">
            Your first <span className="text-orange-700">contribution</span>
          </h3>
          <p className="mt-1 text-sm text-ink/75">
            Three straightforward steps to merge your first pull request with
            DevClub.
          </p>
        </div>
        <div className="grid gap-3 @min-[44rem]:grid-cols-3">
          {links.map(({ icon: Symbol, title, href, detail }) => (
            <a
              key={title}
              href={href}
              className="group min-w-0 rounded-xl border border-ink/15 bg-white p-4 shadow-sm transition-colors hover:border-ink/35"
            >
              <div className="mb-3 flex justify-between">
                <Symbol className="size-5 text-violet-700" />
                <ArrowUpRight className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
              </div>
              <strong className="font-medium">{title}</strong>
              <p className="mt-1 text-sm leading-relaxed text-ink/75">
                {detail}
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-medium tracking-tight">
          Good to <span className="text-violet-700">know</span>
        </h3>
        <div className="grid gap-3 @min-[40rem]:grid-cols-2">
          {newcomerQuestions.map(({ question, answer }) => (
            <div
              key={question}
              className="min-w-0 rounded-xl border border-ink/12 bg-white p-4 shadow-sm"
            >
              <h4 className="font-medium text-ink">{question}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                {answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-5">
        <Contact />
        <div className="flex gap-4 text-sm underline underline-offset-4">
          <a href="https://www.linkedin.com/company/dev-club-nstru/">
            LinkedIn
          </a>
          <a href="https://www.instagram.com/devclub.nstru/">Instagram</a>
        </div>
      </footer>
    </article>
  );
}
