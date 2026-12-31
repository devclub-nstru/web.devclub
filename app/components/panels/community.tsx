import { useSite } from "@/app/context/site";
import {
  Zap,
  Music,
  Star,
  Flame,
  Radio,
  Heart,
  Rocket,
  Flower2,
  Gamepad2,
  Dices,
  Search,
  Users,
  ChevronRight,
  ChevronLeft,
} from "@/app/components/ui/doodles";
import { useLayoutEffect, useRef, useState } from "react";
import { useWindowHistory } from "@/app/context/window-history";
import { batches, type Member } from "@/app/data/community";
import { AvatarTracking } from "./avatar-tracking";
import { WindowTools, toolLink } from "../window/window-tools";
import { IllustrationPlayback } from "./illustration-motion";
import { MemberAvatar } from "./member-avatar";
import { MemberOverview, MemberProjects } from "./member-profile";
import { PortraitStage } from "./portrait-stage";

const emotes = [
  Zap,
  Music,
  Star,
  Flame,
  Radio,
  Heart,
  Rocket,
  Flower2,
  Gamepad2,
];

function matches(member: Member, query: string) {
  const text = [
    member.name,
    member.nickname,
    "batch " + member.batch,
    member.role,
    member.focus,
    member.github,
    ...member.projects.flatMap((project) => [
      project.name,
      project.stack,
      project.summary,
    ]),
  ]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export function Community() {
  const { members, copy } = useSite();

  const [query, setQuery] = useState("");
  const {
    value: current,
    visit,
    pointer,
  } = useWindowHistory<Member | undefined>(undefined);
  const article = useRef<HTMLElement>(null);
  const last = useRef<HTMLButtonElement | null>(null);

  const results = members.filter((member) => matches(member, query));
  const count = results.length + (results.length === 1 ? " person" : " people");
  const baseOrder = batches.flatMap((batch) =>
    members.filter((member) => member.batch === batch),
  );
  const visibleSections = batches
    .map((batch) => ({
      batch,
      list: results.filter((member) => member.batch === batch),
    }))
    .filter((section) => section.list.length > 0);
  const ordered = visibleSections.flatMap((section) => section.list);
  const group = current && !ordered.includes(current) ? baseOrder : ordered;
  const activeSections = batches
    .map((batch) => ({
      batch,
      list: group.filter((member) => member.batch === batch),
    }))
    .filter((section) => section.list.length > 0);
  const index = current ? group.indexOf(current) : -1;
  const randomButton = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (current) {
      article.current
        ?.querySelector<HTMLElement>("h3[tabindex]")
        ?.focus({ preventScroll: true });
    } else if (last.current) {
      (last.current.isConnected ? last.current : randomButton.current)?.focus({
        preventScroll: true,
      });
    }
  }, [current]);
  useLayoutEffect(() => {
    const viewport = article.current?.closest("[data-window-scroll]");
    if (viewport) viewport.scrollTop = 0;
  }, [query]);

  function show(
    member: Member,
    trigger: HTMLButtonElement,
    fromPointer: boolean,
  ) {
    last.current = trigger;
    visit(member, fromPointer);
  }
  return (
    <IllustrationPlayback>
      <AvatarTracking>
        <article
          ref={article}
          className="mx-auto max-w-5xl px-3 py-4 @sm:px-6 @3xl:px-10"
        >
          {current ? (
            <>
              <WindowTools>
                <button
                  className={toolLink}
                  onClick={(e) => visit(undefined, e.detail > 0)}
                >
                  <Users />
                  {copy["community"]["Everyone"]}
                </button>
                {group.length > 1 && (
                  <>
                    <button
                      className={toolLink}
                      aria-label="Previous member"
                      onClick={(e) =>
                        visit(
                          group[(index + group.length - 1) % group.length],
                          e.detail > 0,
                        )
                      }
                    >
                      <ChevronLeft />
                    </button>
                    <span className="text-xs text-ink/70 tabular-nums">
                      {index + 1} / {group.length}
                    </span>
                    <button
                      className={toolLink}
                      aria-label="Next member"
                      onClick={(e) =>
                        visit(group[(index + 1) % group.length], e.detail > 0)
                      }
                    >
                      <ChevronRight />
                    </button>
                  </>
                )}
              </WindowTools>
            </>
          ) : null}
          <div hidden={!!current}>
            {!current && (
              <WindowTools
                label="Search the team"
                value={query}
                change={setQuery}
              >
                <button
                  ref={randomButton}
                  title="Meet someone at random"
                  aria-label="Surprise me"
                  disabled={!ordered.length}
                  className={
                    toolLink + " disabled:cursor-default disabled:opacity-50"
                  }
                  onClick={(e) =>
                    show(
                      ordered[Math.floor(Math.random() * ordered.length)],
                      e.currentTarget,
                      e.detail > 0,
                    )
                  }
                >
                  <Dices />
                  <span className="hidden @min-[54rem]:inline">
                    {copy["community"]["Surprise me"]}
                  </span>
                </button>
              </WindowTools>
            )}
            <h3 className="sr-only">{copy["community"]["Meet the team"]}</h3>
            <p role="status" className="sr-only">
              {count}
            </p>
          </div>
          <PortraitStage members={members} current={current} pointer={pointer}>
            {group.length ? (
              <div
                className={
                  current
                    ? "grid items-center gap-4 border-b border-ink/15 pb-6 @xl:grid-cols-[32%_1fr] @xl:gap-7 @3xl:py-6"
                    : "grid grid-cols-2 gap-x-2 gap-y-3 @min-[30rem]:grid-cols-3 @min-[30rem]:gap-x-4"
                }
              >
                {activeSections.flatMap(
                  ({ batch: sectionBatch, list }, sectionIndex) => [
                    !current && (
                      <div
                        key={`header-${sectionBatch}`}
                        className={
                          "col-span-full flex items-baseline justify-between gap-3 border-b border-ink/15 pb-2 " +
                          (sectionIndex > 0 ? "mt-6" : "")
                        }
                      >
                        <h4 className="text-base font-semibold tracking-tight text-ink @sm:text-lg">
                          {copy["community"]["Batch"]} {sectionBatch}
                        </h4>
                        <span className="text-xs font-medium text-ink/60 tabular-nums">
                          {list.length}{" "}
                          {list.length === 1 ? "person" : "people"}
                        </span>
                      </div>
                    ),
                    ...list.map((member) => (
                      <MemberButton
                        key={member.name}
                        member={member}
                        selected={current === member}
                        hidden={!!current && current !== member}
                        show={show}
                      />
                    )),
                  ],
                )}
                {current && (
                  <div
                    key={current.name}
                    className={pointer ? enter : "min-w-0"}
                  >
                    <MemberOverview member={current} />
                  </div>
                )}
              </div>
            ) : (
              <div className="grid justify-items-center gap-3 py-16">
                <Search />
                <p>{copy["community"]["No matching people or projects"]}</p>
                <button className={toolLink} onClick={() => setQuery("")}>
                  {copy["community"]["Show everyone"]}
                </button>
              </div>
            )}

            {current && (
              <div key={current.name} className={pointer ? enter : "min-w-0"}>
                <MemberProjects member={current} />
              </div>
            )}
          </PortraitStage>
        </article>
      </AvatarTracking>
    </IllustrationPlayback>
  );
}

const enter =
  "min-w-0 motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0";

function MemberButton({
  member,
  selected,
  hidden,
  show,
}: {
  member: Member;
  selected: boolean;
  hidden: boolean;
  show: (
    member: Member,
    trigger: HTMLButtonElement,
    fromPointer: boolean,
  ) => void;
}) {
  const { members } = useSite();

  const [stars, setStars] = useState(false);
  const seed = members.indexOf(member);
  const Emote = emotes[seed % emotes.length];
  return (
    <button
      hidden={hidden}
      aria-label={selected ? "Star eyes" : undefined}
      aria-pressed={selected ? stars : undefined}
      title={selected ? "Star eyes" : undefined}
      className={
        selected
          ? "mx-auto w-36 rounded-full motion-safe:active:not-focus-visible:scale-97 @xl:w-full @xl:max-w-60"
          : "group/person flex size-full flex-col items-center rounded-xl px-1 py-2 text-center transition-colors hover:bg-violet-100/45 focus-visible:bg-violet-100/60 dark:hover:bg-violet-500/18 dark:focus-visible:bg-violet-500/25"
      }
      onClick={(e) =>
        selected
          ? setStars(!stars)
          : show(member, e.currentTarget, e.detail > 0)
      }
    >
      <span
        data-portrait={seed}
        className={
          "pointer-events-none relative block origin-top-left " +
          (selected ? "w-full" : "w-24 @sm:w-30 @3xl:w-34")
        }
      >
        <MemberAvatar portrait={member.portrait} seed={seed} stars={stars} />
        {!selected && (
          <svg
            aria-hidden="true"
            viewBox="0 0 124 116"
            className="pointer-events-none absolute -inset-1 z-10 w-[108%] opacity-0 group-focus-visible/person:opacity-100 group-focus-visible/person:transition-none motion-safe:scale-90 motion-safe:transition-[scale,opacity] motion-safe:duration-200 motion-safe:ease-settle pointer-fine:group-hover/person:opacity-100 motion-safe:pointer-fine:group-hover/person:scale-100"
          >
            <Emote
              x={3}
              y={4}
              size={21}
              fill={member.portrait.accent}
              stroke="#392638"
              strokeWidth={1.65}
            />
            <path
              fill="#bf9ff4"
              stroke="#563785"
              d="M112 82Q113 90 120 91Q113 92 112 100Q111 92 104 91Q111 90 112 82Z"
            />
          </svg>
        )}
      </span>
      {!selected && (
        <>
          <strong className="mt-1 text-sm/tight font-semibold tracking-tight text-balance group-hover/person:text-violet-800 @sm:text-base @3xl:text-lg dark:group-hover/person:text-violet-300">
            {member.name}
          </strong>
          <span className="mt-0.5 text-xs text-ink/70 @sm:text-sm">
            {member.focus}
          </span>
          {member.role && (
            <span
              className={
                "mt-0.5 text-xs font-light tracking-wide italic " +
                (member.role === "Mavens"
                  ? "text-violet-700/85 dark:text-violet-300/90"
                  : "text-ink/55")
              }
            >
              {member.role}
            </span>
          )}
        </>
      )}
    </button>
  );
}
