import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "@/app/components/ui/doodles";
import { Icon } from "@/app/components/ui/icons";
import { cloudPhotos, cloudPhotoUrl } from "@/app/data/cloud";
import { events } from "@/app/data/events";

const album = [
  [
    "IMG-20261031-WA0061.jpg",
    "Hack Day crew",
    "Students gathered between rows of auditorium seats",
  ],
  ["IMG_3499.HEIC", "Pair programming", "Students working together on laptops"],
  [
    "IMG_3733.HEIC",
    "On the panel",
    "Panel discussion on the Hacktoberfest stage",
  ],
  [
    "IMG-20261102-WA0023.jpg",
    "Prize time",
    "Hack Day winners holding their prize on campus",
  ],
] as const;

function Photograph({
  file,
  alt,
  eager = false,
}: {
  file: string;
  alt: string;
  eager?: boolean;
}) {
  const photo = cloudPhotos.find((item) => item.title === file);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  if (!photo || status === "failed")
    return (
      <div className="absolute inset-0 grid place-content-center bg-paper text-center text-xs text-ink/70">
        <span className="mx-auto mb-1">
          <Icon name="Cloud" />
        </span>
        Photo unavailable
      </div>
    );
  return (
    <>
      {status === "loading" && (
        <span
          aria-hidden
          className="absolute inset-0 grid place-items-center bg-paper text-sm text-ink/65"
        >
          Loading photo…
        </span>
      )}
      <Image
        src={cloudPhotoUrl(photo.id, 800)}
        alt={alt}
        fill
        unoptimized
        referrerPolicy="no-referrer"
        loading={eager ? "eager" : "lazy"}
        onLoad={() => setStatus("ready")}
        onError={() => setStatus("failed")}
        data-cover={eager}
        data-ready={status === "ready"}
        className="object-cover opacity-0 transition-opacity duration-150 data-[cover=true]:object-[center_24%] data-[ready=true]:opacity-100"
      />
    </>
  );
}

const arrow =
  "grid size-9 place-items-center rounded-tool transition-colors hover:bg-ink/7 motion-safe:active:not-focus-visible:scale-95 [&>svg]:size-4";
export function Scrapbook() {
  const [current, setCurrent] = useState(0);
  const [instant, setInstant] = useState(false);
  function move(step: number, keyboard: boolean) {
    setInstant(keyboard);
    setCurrent((i) => (i + step + album.length) % album.length);
  }
  return (
    <figure
      aria-label="Club snapshots"
      className="relative isolate mx-auto w-full max-w-md min-w-0 before:absolute before:inset-1 before:-z-10 before:rotate-3 before:rounded-md before:border before:border-ink/15 before:bg-orange-100 before:shadow-sm dark:before:bg-orange-500/20"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1, true);
        }
      }}
    >
      <div className="rounded-md border border-ink/15 bg-(--color-surface) px-2 pt-2 shadow-md">
        <div className="relative aspect-video overflow-hidden rounded-sm bg-ink/8">
          {album.map(([file, , alt], i) => (
            <div
              key={file}
              aria-hidden={i !== current}
              className={
                "absolute inset-0 bg-ink/8 aria-hidden:pointer-events-none aria-hidden:opacity-0 " +
                (instant
                  ? ""
                  : "transition-opacity duration-200 ease-out motion-safe:transition-[opacity,scale] motion-safe:aria-hidden:scale-105")
              }
            >
              <Photograph file={file} alt={alt} eager={i === 0} />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1 py-0.5">
          <p
            aria-live="polite"
            aria-atomic="true"
            className="mr-auto pl-1 text-sm font-medium"
          >
            <span className="mr-2 text-xs text-ink/60 tabular-nums">
              {current + 1} / {album.length}
            </span>
            {album[current][1]}
          </p>
          <button
            className={arrow}
            aria-label="Previous snapshot"
            onClick={(e) => move(-1, !e.detail)}
          >
            <ChevronLeft />
          </button>
          <button
            className={arrow}
            aria-label="Next snapshot"
            onClick={(e) => move(1, !e.detail)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute -top-2 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-3 bg-amber-200/75 shadow-xs"
      />
    </figure>
  );
}

const highlights = [
  [
    "2026-10-31",
    "IMG_3714.HEIC",
    "Hacktoberfest Hack Day on the auditorium screen",
  ],
  [
    "2026-09-04",
    "20260904_201554.jpg",
    "Speaker presenting the Blackbox bootcamp",
  ],
] as const;
const date = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
export function ClubLife() {
  return (
    <section
      id="about-campus"
      tabIndex={-1}
      aria-label="Campus life"
      className="scroll-mt-5 space-y-5 border-t border-ink/15 pt-7"
    >
      <h3 className="text-2xl font-semibold tracking-tight">Life on campus</h3>
      {highlights.map(([start, file, alt]) => {
        const item = events.find((event) => event.start === start);
        if (!item) return null;
        return (
          <div
            key={start}
            className="grid items-center gap-4 @lg:grid-cols-[32%_1fr] @lg:gap-6"
          >
            <div className="relative aspect-video overflow-hidden rounded-tool bg-ink/8">
              <Photograph file={file} alt={alt} />
            </div>
            <div>
              <time
                dateTime={start}
                className="text-xs font-medium text-teal-800 dark:text-teal-300"
              >
                {date.format(new Date(start))} · {item.venue}
              </time>
              <h4 className="mt-1 text-lg font-semibold">{item.title}</h4>
              <p className="mt-1 text-sm/relaxed text-ink/75">{item.details}</p>
              {item.link && (
                <a
                  href={item.link[1]}
                  className="mt-2 inline-flex items-center gap-1 text-sm underline underline-offset-4 hover:text-violet-800 dark:hover:text-violet-300"
                >
                  {item.link[0]}
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
