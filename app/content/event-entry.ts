import type { ClubEvent } from "../data/events";
import type { Entry, Field } from "./editor";
export function eventEntry(id: string, event?: ClubEvent): Entry {
  const fields: Field[] = [];
  function add(
    name: string,
    label: string,
    value = "",
    kind: Field["kind"] = "text",
    options?: string[],
  ) {
    fields.push({ key: id + "/" + name, label, value, kind, options });
  }
  add("title", "Event title", event?.title);
  add("start", "Start date", event?.start, "date");
  add("end", "End date (optional)", event?.end, "date");
  add("kind", "Format", event?.kind ?? "Community", "choice", [
    "Hackathon",
    "Masterclass",
    "Community",
  ]);
  add("venue", "Venue", event?.venue);
  add("time", "Time in IST (optional)", event?.time);
  add("details", "Event details", event?.details);
  add("caption", "Link label (optional)", event?.link?.[0]);
  add("url", "Link (optional)", event?.link?.[1], "url");
  add("visibility", "Calendar visibility", "Visible", "choice", [
    "Visible",
    "Hidden",
  ]);
  return { section: "Events", id, title: event?.title ?? "New event", fields };
}
