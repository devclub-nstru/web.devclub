import { z } from "zod";
import type { Changes, Entry } from "../content/editor";
import { eventEntry } from "../content/event-entry";
import type { ClubEvent } from "../data/events";

const optional = (schema: z.ZodString) => z.union([z.literal(""), schema]);
const eventSchema = z.object({
  title: z.string().min(1).max(160),
  start: z.iso.date(),
  end: z.union([z.literal(""), z.iso.date()]),
  kind: z.enum(["Hackathon", "Masterclass", "Community"]),
  venue: z.string().min(1).max(240),
  time: z.string().max(80),
  details: z.string().min(1).max(8000),
  caption: z.string().max(120),
  url: optional(
    z
      .string()
      .max(4096)
      .refine((value) => {
        if (!URL.canParse(value)) return false;
        const u = new URL(value);
        return u.protocol === "https:" && !u.username && !u.password;
      }),
  ),
  visibility: z.enum(["Visible", "Hidden"]),
});
export function calendar(
  base: ClubEvent[],
  changes: Changes,
  entries: Entry[],
  known: Set<string>,
) {
  const ids = new Set(
    Object.keys(changes)
      .filter((k) => /^event\/[a-f0-9-]{36}\/title$/.test(k))
      .map((k) => k.slice(0, -6)),
  );
  const forms = [
    ...base.map((event) =>
      eventEntry("calendar/" + event.start + "/" + event.title, event),
    ),
    ...Array.from(ids, (id) => eventEntry(id)),
  ];
  const events: ClubEvent[] = [];
  const dates = new Map<string, string>();
  for (const entry of forms) {
    const values = Object.fromEntries(
      entry.fields.map((field) => {
        known.add(field.key);
        return [
          field.key.slice(entry.id.length + 1),
          (changes[field.key] ?? field.value).trim(),
        ];
      }),
    );
    const parsed = eventSchema.safeParse(values);
    if (!parsed.success)
      throw new InvalidEdit(
        "Check " + entry.title + " · " + parsed.error.issues[0].path.join(" "),
      );
    const { caption, url, visibility, end, time, ...event } = parsed.data;
    if (end && end < event.start)
      throw new InvalidEdit("An event ends before it starts.");
    if (Boolean(caption) !== Boolean(url))
      throw new InvalidEdit("Provide both a link and its label.");
    entry.title = event.title;
    entries.push(entry);
    if (visibility === "Hidden") continue;
    dates.set(entry.fields[1].value, event.start);
    events.push({
      ...event,
      ...(end ? { end } : {}),
      ...(time ? { time } : {}),
      ...(url ? { link: [caption, url] as [string, string] } : {}),
    });
  }
  return { events, dates };
}
export class InvalidEdit extends Error {}
