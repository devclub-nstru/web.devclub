import { ArrowUpRight } from "@/app/components/ui/doodles";
import Image from "next/image";
import { Icon } from "@/app/components/ui/icons";
import { sections } from "@/app/data/content";

const opportunities = [
  {
    name: "Events",
    title: "Workshops and hackathons",
    detail:
      "Ask about the next session, what to bring and whether you need a team.",
  },
  {
    name: "Resources",
    title: "Practice a pull request",
    detail:
      "Try the Open Source Dojo or follow a guided exercise in GitHub Skills.",
  },
  {
    name: "Newsletter",
    title: "Behind the builds",
    detail:
      "Read how student developers made design decisions and what they learned when things broke.",
  },
] as const;

export function ClubLife() {
  return (
    <section
      id="about-campus"
      tabIndex={-1}
      aria-label="Campus life"
      className="space-y-5 border-t border-ink/12 pt-8 @2xl:pt-10"
    >
      <div className="grid overflow-hidden rounded-md border border-ink/15 bg-[#eff2e0] @min-[40rem]:grid-cols-2">
        <div className="flex flex-col items-start justify-center gap-3 p-5 @min-[52rem]:p-8">
          <h3 className="text-2xl font-medium tracking-tight">
            DevClub <span className="text-teal-800">on campus</span>
          </h3>
          <p className="leading-relaxed text-ink/80">
            Find us at Newton School of Technology, Rishihood University in
            Sonipat, Haryana.
          </p>
          <p className="text-sm leading-relaxed text-ink/75">
            Studying at NST × RU? Introduce yourself with your year, a skill
            you’re learning and a project you’d like to try.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {[
              ...(sections.Community.links?.slice(0, 1) ?? []),
              ["Rishihood University", "https://rishihood.edu.in/"],
            ].map(([label, href]) => (
              <a
                key={label}
                className="inline-flex items-center gap-1 py-2 text-sm font-medium underline underline-offset-4 hover:text-teal-800"
                href={href}
              >
                {label}
                <ArrowUpRight className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="relative min-h-48">
          <Image
            src="/campus.webp"
            alt=""
            fill
            unoptimized
            className="object-cover object-[78%_center]"
          />
        </div>
      </div>
      <div className="divide-y divide-ink/10">
        {opportunities.map(({ name, title, detail }) => (
          <div
            className="grid items-center gap-3 py-4 @min-[44rem]:grid-cols-[1fr_14rem] @min-[44rem]:gap-8"
            key={name}
          >
            <div className="flex items-start gap-3">
              <Icon name={name} />
              <div>
                <h4 className="font-medium">{title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-ink/75">
                  {detail}
                </p>
              </div>
            </div>
            <div className="grid justify-items-start pl-12 @min-[44rem]:justify-items-end @min-[44rem]:pl-0">
              {sections[name].links
                ?.slice(0, name === "Resources" ? 2 : 1)
                .map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="group inline-flex items-center gap-1 py-1.5 text-sm font-medium text-teal-800 underline-offset-4 hover:underline"
                  >
                    {label}
                    <ArrowUpRight className="size-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                  </a>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
