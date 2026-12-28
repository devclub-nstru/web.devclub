import {
  Accessibility,
  Blocks,
  Braces,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  GitPullRequest,
  Keyboard,
  Layers,
  LayoutGrid,
  Palette,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  TestTube2,
  Users,
  Workflow,
  RefreshCw,
} from "lucide-react";
import { useState, type ComponentType } from "react";
import { TooltipButton } from "@/app/components/ui/tooltip";
import { showcaseSets } from "@/app/data/club";

const badgeIcons: Record<string, ComponentType<{ className?: string }>> = {
  TypeScript: FileCode2,
  "Next.js": Layers,
  React: Code2,
  "Tailwind CSS": Palette,
  Motion: Sparkles,
  "Base UI": Blocks,
  "Node.js": Server,
  Playwright: TestTube2,
  PostgreSQL: Database,
  "Git & GitHub": GitBranch,
  "DevClub UI": LayoutGrid,
  "Async Node": Workflow,
  YASML: Braces,
  "Open Source Tracker": Compass,
  "Tekron Check-in": Flame,
  "Cluster Watch": Cpu,
  "Open Source Dojo": GitPullRequest,
  "Campus Tools": Rocket,
  "Strict Types": ShieldCheck,
  "E2E Testing": TestTube2,
  "A11y Audits": Accessibility,
  "Keyboard Nav": Keyboard,
  "Spring Motion": Sparkles,
  "Prettier & ESLint": CheckCircle2,
  "Code Reviews": Users,
  "Clean Commits": GitBranch,
  "Design Systems": Palette,
  "Web & Fullstack": Layers,
  "Developer Tooling": TerminalSquare,
  "Workflow Automation": Workflow,
  "State Libraries": Braces,
  "OSS Workshops": Users,
  "First PRs": GitPullRequest,
  "Build Sprints": Rocket,
};

function ShowcaseItem({ name, featured }: { name: string; featured: boolean }) {
  const Symbol = badgeIcons[name] ?? Code2;
  return (
    <div className="inline-flex min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-paper">
      <Symbol className="size-4 shrink-0 text-ink/75" />
      <span className="truncate">{name}</span>
      {featured && (
        <span
          aria-hidden="true"
          className="size-2 shrink-0 rounded-full bg-orange-500 ring-1 ring-orange-600/25"
        />
      )}
    </div>
  );
}

export function AboutShowcase() {
  const [setIndex, setSetIndex] = useState(0);
  const current = showcaseSets[setIndex];

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 className="text-2xl font-medium tracking-tight">
            Stack &amp; <span className="text-violet-700">hall of craft</span>
          </h3>
          <p className="mt-1 text-sm text-ink/75">
            Core technologies we build with and the projects our members ship.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/70">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-orange-500 ring-1 ring-orange-600/25"
          />
          Core DevClub focus
        </span>
      </div>
      <div className="relative grid gap-3 @min-[44rem]:grid-cols-2 @min-[44rem]:gap-4">
        <div className="min-w-0 rounded-xl border border-ink/15 bg-white p-4 shadow-sm @min-[44rem]:p-6">
          <h4 className="mb-4 text-center text-xs font-semibold tracking-wider text-ink/65 uppercase">
            {current.leftTitle}
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {current.leftItems.map((item) => (
              <ShowcaseItem
                key={item.name}
                name={item.name}
                featured={item.featured}
              />
            ))}
          </div>
        </div>
        <div className="flex justify-center @min-[44rem]:pointer-events-none @min-[44rem]:absolute @min-[44rem]:top-5 @min-[44rem]:left-1/2 @min-[44rem]:z-10 @min-[44rem]:-translate-x-1/2">
          <TooltipButton
            type="button"
            aria-label="Switch showcase view"
            tooltip="Switch showcase view"
            onClick={() =>
              setSetIndex((prev) => (prev + 1) % showcaseSets.length)
            }
            className="pointer-events-auto grid size-9 place-items-center rounded-full border border-ink/20 bg-white text-ink/80 shadow-sm transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-ink/35 hover:bg-paper hover:text-ink motion-safe:active:not-focus-visible:scale-92 [&>svg]:size-4"
          >
            <RefreshCw />
          </TooltipButton>
        </div>
        <div className="min-w-0 rounded-xl border border-ink/15 bg-white p-4 shadow-sm @min-[44rem]:p-6">
          <h4 className="mb-4 text-center text-xs font-semibold tracking-wider text-ink/65 uppercase">
            {current.rightTitle}
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {current.rightItems.map((item) => (
              <ShowcaseItem
                key={item.name}
                name={item.name}
                featured={item.featured}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
