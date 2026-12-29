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
} from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { useWindowHistory } from "@/app/context/window-history";
import { members, type Member } from "@/app/data/community";
import { AvatarTracking } from "./avatar-tracking";
import { WindowTools, toolLink } from "../window/window-tools";
import { IllustrationPlayback } from "./illustration-motion";
import { MemberAvatar } from "./member-avatar";
import { MemberProfile } from "./member-profile";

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
  const [query, setQuery] = useState("");
  const {
    value: current,
    visit,
    pointer,
  } = useWindowHistory<Member | undefined>(undefined);
  const article = useRef<HTMLElement>(null);
  const last = useRef<HTMLButtonElement | null>(null);
  const scroll = useRef(0);
  const results = members.filter((member) => matches(member, query));
  const count = results.length + (results.length === 1 ? " person" : " people");
  const group = current && !results.includes(current) ? members : results;
  const index = current ? group.indexOf(current) : -1;
  const randomButton = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const viewport = article.current?.closest("[data-window-scroll]");
    if (!viewport) return;
    if (current) {
      viewport.scrollTop = 0;
      article.current?.querySelector("h3")?.focus({ preventScroll: true });
    } else if (last.current) {
      viewport.scrollTop = scroll.current;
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
    scroll.current =
      article.current?.closest("[data-window-scroll]")?.scrollTop ?? 0;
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
                  Everyone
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
              <div
                key={current.name}
                className={
                  pointer
                    ? "motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0"
                    : undefined
                }
              >
                <MemberProfile member={current} />
              </div>
            </>
          ) : null}
          <div hidden={!!current}>
            {!current && (
              <WindowTools
                label="Search the team"
                value={query}
                change={setQuery}
              >
                <span
                  aria-hidden="true"
                  className="mr-1 text-xs text-ink/70 tabular-nums"
                >
                  {count}
                </span>
                <button
                  ref={randomButton}
                  title="Meet someone at random"
                  aria-label="Surprise me"
                  disabled={!results.length}
                  className={
                    toolLink + " disabled:cursor-default disabled:opacity-50"
                  }
                  onClick={(e) =>
                    show(
                      results[Math.floor(Math.random() * results.length)],
                      e.currentTarget,
                      e.detail > 0,
                    )
                  }
                >
                  <Dices />
                  <span className="hidden @min-[54rem]:inline">
                    Surprise me
                  </span>
                </button>
              </WindowTools>
            )}
            <h3 className="sr-only">Meet the team</h3>
            <p
              role="status"
              className={
                query
                  ? "mb-2 text-sm text-ink/70 @min-[32rem]:sr-only"
                  : "sr-only"
              }
            >
              {count}
            </p>
            {results.length ? (
              <ul className="grid grid-cols-2 gap-x-2 gap-y-3 @min-[30rem]:grid-cols-3 @min-[30rem]:gap-x-4 @min-[30rem]:gap-y-3">
                {results.map((member) => {
                  const seed = members.indexOf(member);
                  const Emote = emotes[seed];
                  return (
                    <li key={member.name}>
                      <button
                        className="group/person flex size-full flex-col items-center rounded-xl px-1 py-2 text-center transition-colors hover:bg-violet-100/45 focus-visible:bg-violet-100/60 motion-safe:active:not-focus-visible:scale-97"
                        onClick={(e) =>
                          show(member, e.currentTarget, e.detail > 0)
                        }
                      >
                        <span className="relative w-24 @sm:w-30 @3xl:w-34">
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
                          <MemberAvatar
                            portrait={member.portrait}
                            seed={seed}
                          />
                        </span>
                        <strong className="mt-1 text-sm leading-tight font-semibold tracking-tight text-balance group-hover/person:text-violet-800 @sm:text-base @3xl:text-lg">
                          {member.name}
                        </strong>
                        <span className="mt-1 text-xs text-ink/70 @sm:text-sm">
                          {member.focus}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="grid justify-items-center gap-3 py-16">
                <Search />
                <p>No matching people or projects.</p>
                <button className={toolLink} onClick={() => setQuery("")}>
                  Show everyone
                </button>
              </div>
            )}
          </div>
        </article>
      </AvatarTracking>
    </IllustrationPlayback>
  );
}
