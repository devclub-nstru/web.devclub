import { useSite } from "@/app/context/site";
import { ChevronLeft, ChevronRight } from "@/app/components/ui/doodles";
import { formatDate, onDay, type ClubEvent } from "@/app/data/events";

const style =
  "grid size-8 place-items-center rounded-md transition-colors hover:bg-violet-50 active:bg-violet-100 focus-visible:transition-none disabled:opacity-35 dark:hover:bg-violet-500/18 dark:active:bg-violet-500/28";

export function EventCalendar({
  month,
  today,
  selected,
  matches,
  browse,
  select,
}: {
  month: string;
  today: string;
  selected: string;
  matches: ClubEvent[];
  browse: (month: string) => void;
  select: (day: string) => void;
}) {
  const { copy } = useSite();

  const first = new Date(month + "-01");
  const offset = (first.getUTCDay() + 6) % 7;
  function move(delta: number) {
    const next = new Date(first);
    next.setUTCMonth(next.getUTCMonth() + delta);
    browse(next.toISOString().slice(0, 7));
  }
  const last = new Date(first);
  last.setUTCMonth(last.getUTCMonth() + 1, 0);
  const days = Array.from(
    { length: last.getUTCDate() },
    (_, i) => month + "-" + String(i + 1).padStart(2, "0"),
  );
  const marked = days.filter((day) =>
    matches.some((entry) => onDay(entry, day)),
  );
  const nearest = matches[0]?.start.slice(0, 7);
  return (
    <section
      aria-label="Event calendar"
      className="rounded-xl border border-ink/15 bg-(--color-surface) p-3 shadow-sm @sm:p-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <h4 aria-live="polite" className="text-lg font-semibold tracking-tight">
          {formatDate(month + "-01", { month: "long", year: "numeric" })}
        </h4>
        <div className="flex">
          <button
            className={style}
            aria-label="Previous month"
            disabled={month === "1000-01"}
            onClick={() => move(-1)}
          >
            <ChevronLeft size={17} />
          </button>
          <button
            className={style}
            aria-label="Next month"
            disabled={month === "9999-12"}
            onClick={() => move(1)}
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 text-center text-sm tabular-nums">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <span className="pb-2 text-xs font-medium text-ink/55" key={d}>
            {d}
          </span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={i} />
        ))}
        {days.map((day, i) => {
          const active = selected === day;
          const count = matches.filter((entry) => onDay(entry, day)).length;
          return (
            <button
              key={day}
              aria-label={
                formatDate(day) +
                (count
                  ? " · " + count + (count === 1 ? " event" : " events")
                  : "")
              }
              aria-current={day === today ? "date" : undefined}
              aria-pressed={active}
              onClick={() => select(active ? "" : day)}
              className={
                "relative mx-auto grid h-9 w-full max-w-10 place-items-center rounded-md transition-colors duration-150 focus-visible:transition-none aria-[current=date]:ring-1 aria-[current=date]:ring-orange-500 " +
                (active
                  ? "bg-[#8050a3] font-semibold text-white"
                  : count
                    ? "bg-violet-100 font-semibold text-violet-950 hover:bg-violet-200 dark:bg-violet-500/25 dark:text-violet-100 dark:hover:bg-violet-500/35"
                    : "text-ink/75 hover:bg-paper")
              }
            >
              {i + 1}
              {count > 0 && (
                <span className="absolute bottom-0.5 flex gap-0.5">
                  {Array.from({ length: Math.min(count, 3) }, (_, n) => (
                    <span
                      key={n}
                      className={
                        "size-1 rounded-full " +
                        (active ? "bg-white" : "bg-[#8050a3]")
                      }
                    />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-2 text-xs font-medium">
        <button
          onClick={() => browse(today.slice(0, 7))}
          className="min-h-8 rounded px-1 text-ink/75 hover:bg-paper"
        >
          {copy["event-calendar"]["Today"]}
        </button>
        {!marked.length && nearest ? (
          <button
            className="min-h-8 rounded px-1 text-violet-800 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-500/18"
            onClick={() => browse(nearest)}
          >
            {copy["event-calendar"]["Jump to event"]}
          </button>
        ) : (
          <span className="flex items-center gap-1.5 text-ink/65">
            <span className="size-1.5 rounded-full bg-[#8050a3]" />
            {marked.length} {copy["event-calendar"]["event"]}{" "}
            {marked.length === 1 ? "day" : "days"}
          </span>
        )}
      </div>
    </section>
  );
}
