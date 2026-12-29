import { useWindowHistory } from "@/app/context/window-history";
import { Collapsible } from "@base-ui/react/collapsible";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Search,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { discord } from "@/app/data/club";
import { sections } from "@/app/data/content";
import {
  campusToday,
  events,
  formatDate,
  onDay,
  type ClubEvent,
} from "@/app/data/events";
import fox from "@/app/icon.svg";
import { CalendarArt } from "./calendar-art";
import { EventCalendar } from "./event-calendar";
import { IllustrationPlayback } from "./illustration-motion";
import { ProjectArt } from "./project-art";
import { Slider } from "./slider";

const ranges = ["All events", "Upcoming", "Past"] as const;
const kinds = ["Hackathon", "Masterclass", "Community"] as const;
const art = {
  Hackathon: { art: "code" },
  Masterclass: { art: "monitor" },
  Community: { art: "flow" },
} as const;
const linkStyle =
  "inline-flex min-h-9 items-center justify-center gap-2 rounded-md border border-ink/15 bg-white px-3 text-sm font-medium shadow-sm transition-colors duration-150 hover:border-ink/35 hover:bg-paper focus-visible:transition-none [&>svg]:size-4";
const upcoming = (entry: ClubEvent, today: string) =>
  (entry.end ?? entry.start) >= today;

function EventCard({
  entry,
  today,
  locate,
}: {
  entry: ClubEvent;
  today: string;
  locate: () => void;
}) {
  const [keyboard, setKeyboard] = useState(false);
  const date = entry.end
    ? formatDate(entry.start, { day: "numeric", month: "short" }) +
      " – " +
      formatDate(entry.end)
    : formatDate(entry.start);
  return (
    <li className="rounded-xl border border-ink/15 bg-white shadow-sm transition-colors hover:border-ink/30">
      <Collapsible.Root
        onOpenChange={(open) => {
          if (open) locate();
        }}
      >
        <h5>
          <Collapsible.Trigger
            onPointerDownCapture={() => setKeyboard(false)}
            onKeyDownCapture={() => setKeyboard(true)}
            className="group flex w-full items-center gap-2.5 rounded-xl p-3 text-left select-none focus-visible:-outline-offset-2 @min-[25rem]:gap-4 @min-[25rem]:p-4"
          >
            <ProjectArt compact project={art[entry.kind]} />
            <span className="min-w-0 flex-1 wrap-anywhere">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#75469b]">
                <time dateTime={entry.start}>{date}</time>
                <span className="rounded bg-paper px-1.5 py-0.5 text-ink/70">
                  {entry.kind}
                </span>
                {onDay(entry, today) && <span>Today</span>}
              </span>
              <span className="my-1 block text-base leading-tight font-semibold tracking-tight @min-[32rem]:text-lg">
                {entry.title}
              </span>
              <span className="flex items-center gap-1 text-xs text-ink/70 @min-[32rem]:text-sm">
                <MapPin className="size-3.5 shrink-0" />
                {entry.venue}
              </span>
            </span>
            <ChevronDown
              className={
                "size-4 shrink-0 text-ink/65 group-aria-expanded:rotate-180 group-aria-expanded:text-[#75469b] " +
                (keyboard
                  ? ""
                  : "transition-colors duration-200 ease-settle motion-safe:transition-[rotate,color]")
              }
            />
          </Collapsible.Trigger>
        </h5>
        <Collapsible.Panel
          className={
            "h-(--collapsible-panel-height) overflow-hidden data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 " +
            (keyboard
              ? ""
              : "transition-opacity duration-150 ease-out motion-safe:transition-[height,opacity] motion-safe:duration-250 motion-safe:ease-settle motion-safe:data-ending-style:duration-200")
          }
        >
          <div className="mx-3 border-t border-ink/10 py-3 text-sm leading-relaxed text-ink/80 @min-[25rem]:mx-4">
            {entry.time && (
              <p className="mb-1 font-medium text-ink">{entry.time} IST</p>
            )}
            <p>{entry.details}</p>
            {entry.link && (
              <a
                className="mt-2 inline-flex items-center gap-1 font-medium text-violet-800 hover:underline"
                href={entry.link[1]}
              >
                {entry.link[0]}
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
    </li>
  );
}

export function Events() {
  const [today, setToday] = useState(campusToday);
  const [range, setRange] = useState(0);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<ClubEvent["kind"]>();
  const { value: date, visit, reset: resetCalendar } = useWindowHistory("");
  const month = date.slice(0, 7);
  const day = date.length === 10 ? date : "";
  function setDay(value: string) {
    visit(value || month);
  }
  useEffect(() => {
    const refresh = () => setToday(campusToday());
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = events
    .filter((entry) => {
      const search = [
        entry.title,
        entry.kind,
        entry.venue,
        entry.details,
        formatDate(entry.start, { month: "long", year: "numeric" }),
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!range || upcoming(entry, today) === (range === 1)) &&
        (!kind || kind === entry.kind) &&
        terms.every((term) => search.includes(term))
      );
    })
    .sort((a, b) => {
      const future = upcoming(a, today);
      if (future !== upcoming(b, today)) return future ? -1 : 1;
      return future
        ? a.start.localeCompare(b.start)
        : b.start.localeCompare(a.start);
    });
  const shown = day ? matches.filter((entry) => onDay(entry, day)) : matches;
  const noUpcoming = !events.some((entry) => upcoming(entry, today));
  function browse(value: string) {
    visit(value);
  }
  function reset() {
    resetCalendar();
    setQuery("");
    setRange(0);
    setKind(undefined);
  }
  return (
    <IllustrationPlayback>
      <article className="mx-auto max-w-6xl px-3 py-4 @min-[21rem]:px-4 @min-[36rem]:p-7 @min-[52rem]:px-[6.5%] @min-[52rem]:py-9">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xl font-semibold tracking-tight @min-[24rem]:text-2xl">
            <Image src={fox} width={37} height={35} alt="" />
            DevClub
            <span className="ml-1 hidden border-l border-ink/20 pl-3 text-sm font-medium tracking-normal text-ink/65 @min-[27rem]:inline">
              NST × RU
            </span>
          </div>
          <a className={linkStyle} href={sections.Events.links?.[0][1]}>
            <Mail />
            Contact club
          </a>
        </div>
        <div className="my-3 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-3xl leading-tight font-semibold tracking-tight @min-[52rem]:text-[2.4rem]">
              Club <span className="text-[#7553bb]">events.</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/75 @min-[34rem]:text-base">
              Hackathons, masterclasses and meetups at NST × RU.
            </p>
          </div>
          <CalendarArt />
        </div>
        <div className="flex flex-col gap-3 @min-[42rem]:flex-row">
          <Slider
            label="Event schedule"
            items={ranges.map((name) => ({ name, content: name }))}
            index={range}
            onChange={(index) => {
              setRange(index);
              resetCalendar();
            }}
          />
          <label className="flex h-11 items-center gap-2 rounded-lg border border-ink/15 bg-white px-3 shadow-sm focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-100 @min-[42rem]:flex-1">
            <Search className="size-4 shrink-0 text-ink/60" />
            <input
              aria-label="Search events"
              type="search"
              placeholder="Search events…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                resetCalendar();
              }}
              className="min-w-0 flex-1 outline-none"
            />
          </label>
        </div>
        <div className="my-4 flex flex-wrap gap-1.5">
          {kinds.map((type) => (
            <button
              key={type}
              aria-pressed={kind === type}
              onClick={() => {
                setKind(kind === type ? undefined : type);
                resetCalendar();
              }}
              className="min-h-8 rounded-md border border-ink/15 bg-white px-2 text-xs font-medium text-ink/75 transition-colors hover:border-ink/35 focus-visible:transition-none aria-pressed:border-violet-300 aria-pressed:bg-violet-100 aria-pressed:text-violet-950 @min-[30rem]:px-3 @min-[30rem]:text-sm"
            >
              {type}
            </button>
          ))}
          {(day || kind || query || range !== 0) && (
            <button
              className="min-h-8 px-2 text-sm text-ink/70 hover:underline"
              onClick={reset}
            >
              Reset filters
            </button>
          )}
        </div>
        <div className="grid items-start gap-5 @min-[43rem]:grid-cols-[minmax(17rem,34%)_1fr] @min-[52rem]:gap-7">
          <aside className="grid gap-3 @min-[43rem]:sticky @min-[43rem]:top-3">
            <EventCalendar
              today={today}
              month={month || (matches[0]?.start ?? today).slice(0, 7)}
              selected={day}
              matches={matches}
              browse={browse}
              select={setDay}
            />
            {noUpcoming && range !== 1 && (
              <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-950">
                <h4 className="font-semibold">What’s next?</h4>
                <p className="my-1">No upcoming dates announced yet.</p>
                <a
                  className="inline-flex items-center gap-1 font-medium text-violet-800 hover:underline"
                  href={discord}
                >
                  Follow on Discord <ArrowUpRight size={16} />
                </a>
              </div>
            )}
          </aside>
          <section className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4
                role="status"
                className="text-lg font-semibold tracking-tight"
              >
                {shown.length} {shown.length === 1 ? "event" : "events"}
              </h4>
              {day && (
                <button
                  onClick={() => setDay("")}
                  className="flex items-center gap-1 rounded bg-violet-100 px-2 py-1 text-sm text-violet-900"
                >
                  {formatDate(day)}
                  <X size={14} />
                </button>
              )}
            </div>
            {shown.length ? (
              <ul className="grid gap-3">
                {shown.map((entry) => (
                  <EventCard
                    key={entry.title + entry.start}
                    entry={entry}
                    today={today}
                    locate={() => {
                      if (!day) browse(entry.start.slice(0, 7));
                    }}
                  />
                ))}
              </ul>
            ) : (
              <div className="grid justify-items-center gap-3 rounded-xl border border-dashed border-ink/20 px-4 py-8 text-center">
                <p className="font-medium">
                  {range === 1 && noUpcoming
                    ? "No upcoming dates announced yet."
                    : day
                      ? "No matching events on this day."
                      : "No events match these filters."}
                </p>
                {range === 1 && noUpcoming && (
                  <a className={linkStyle} href={discord}>
                    Get updates on Discord <ArrowUpRight />
                  </a>
                )}
                <button
                  className="text-sm font-medium text-violet-800 hover:underline"
                  onClick={reset}
                >
                  Show all events
                </button>
              </div>
            )}
          </section>
        </div>
      </article>
    </IllustrationPlayback>
  );
}
