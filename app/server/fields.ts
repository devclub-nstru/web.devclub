import { calendar, InvalidEdit } from "./calendar";
export { InvalidEdit };
import { z } from "zod";
import type { Entry, Field, Changes } from "../content/editor";
import type { Site } from "../content/site";
import { cloudPhotoUrl } from "../data/cloud";
import { topics } from "../data/faq";
import { categories } from "../data/projects";
import { levels, topics as subjects } from "../data/resources";
import { newsletterCategories } from "../data/newsletter";
import { batches } from "../data/community";

const groups: Record<keyof Site, string> = {
  shortcuts: "Navigation",
  perks: "Join DevClub",
  chapters: "Case studies",
  code: "Help guides",
  brand: "Site",
  wallpapers: "Wallpapers",
  contact: "Site",
  organization: "Site",
  discord: "Site",
  communityGuide: "Site",
  navLabels: "Navigation",
  sections: "Navigation",
  copy: "Interface text",
  album: "About",
  campusHighlights: "About",
  tasks: "About",
  projects: "About",
  sprintSteps: "About",
  newcomerQuestions: "About",
  showcaseSets: "About",
  catalog: "Projects",
  studies: "Case studies",
  walkthroughs: "Walkthroughs",
  members: "Team",
  events: "Events",
  resources: "Resources",
  lessons: "Lessons",
  issues: "Newsletter",
  newsletterSubscribeUrl: "Newsletter",
  cloudPhotos: "Cloud",
  questions: "FAQ",
  helpTopics: "Help guides",
  dictionary: "Help guides",
  routes: "Help guides",
  hints: "Help guides",
  helpSteps: "Help guides",
  trashFiles: "Trash",
};
const artwork = [
  "layers",
  "flow",
  "diagram",
  "stream",
  "wave",
  "scan",
  "code",
  "state",
  "chart",
  "ticket",
  "monitor",
  "branch",
  "vault",
  "cluster",
  "mesh",
  "canvas",
  "academy",
  "meeting",
  "collab",
  "formflow",
  "fest",
  "arena",
];
const choices: Record<string, readonly string[]> = {
  kind: ["Hackathon", "Masterclass", "Community"],
  batch: batches,
  role: ["Mavens", "Associates"],
  status: ["Scoped", "Concept", "Partially built"],
  level: levels,
  topic: Object.keys(topics),
  hair: ["quiff", "waves", "bob", "side", "crop", "fringe", "thin"],
  tone: ["peach", "maple", "cocoa", "honey"],
  accessory: ["glasses", "beard", "freckles", "headphones", "hoops", "none"],
  art: artwork,
  answer: ["0", "1", "2"],
};
const fixed = new Set([
  "id",
  "original",
  "demo",
  "color",
  "tint",
  "panel",
  "related",
  "icon",
  "section",
  "owner",
  "width",
  "height",
  "tilt",
]);
const pretty = (s: string) =>
  s
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/^./, (c) => c.toUpperCase());
const imagePattern =
  /^(\/api\/media\/[a-f0-9-]{36}|\/(?:projects|members)\/[\w./-]+)$/;
const validUrl = (value: string) => {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return (
    value.length <= 4096 &&
    url.protocol === "https:" &&
    !url.username &&
    !url.password
  );
};

function check(field: Field, input: string) {
  const value = input.trim();
  const reject = () => {
    throw new InvalidEdit("Check " + field.label + ".");
  };
  if (!value && !field.value) return "";
  if (!value || value.length > 12000 || value.includes("\0")) reject();
  switch (field.kind) {
    case "choice":
      if (!field.options?.includes(value)) reject();
      break;
    case "number":
      if (!/^[1-9]\d{0,4}$/.test(value)) reject();
      break;
    case "date":
      if (!z.iso.date().safeParse(value).success) reject();
      break;
    case "color":
      if (!/^#[a-f\d]{6}$/i.test(value)) reject();
      break;
    case "image":
      if (!imagePattern.test(value) && !validUrl(value)) reject();
      break;
    case "email":
      if (!z.email().safeParse(value).success) reject();
      break;
    case "url":
      if (
        !validUrl(value) &&
        !(
          field.value.startsWith("mailto:") &&
          /^mailto:[\w.+-]+@[\w.-]+(?:\?subject=[^&\r\n]+)?$/.test(value) &&
          !/%0[ad]/i.test(value)
        )
      )
        reject();
      break;
  }
  return value;
}

function fieldType(
  root: string,
  path: string[],
  value: string,
): Pick<Field, "kind" | "options"> | null {
  const name = path.at(-1) ?? root;
  if (
    (root === "chapters" && name === "1") ||
    fixed.has(name) ||
    (name === "repo" && root !== "members") ||
    (root === "routes" && path.includes("choices") && name === "1") ||
    (root === "dictionary" && name === "2") ||
    (root === "album" && name === "0") ||
    (root === "campusHighlights" && name !== "2")
  )
    return null;
  const options =
    name === "category"
      ? root === "catalog"
        ? categories
        : root === "resources"
          ? subjects.slice(1)
          : newsletterCategories
      : root === "walkthroughs" && name === "0"
        ? artwork
        : name === "answer" && root !== "lessons"
          ? undefined
          : Object.hasOwn(choices, name)
            ? choices[name]
            : undefined;
  if (options) return { kind: "choice", options: [...options] };
  if (
    root === "wallpapers" ||
    path.includes("screenshots") ||
    ["image", "logo", "coverImage", "screenshot", "avatar"].includes(name)
  )
    return { kind: "image" };
  if (name === "email" || root === "contact") return { kind: "email" };
  if (["start", "end", "publishedAt"].includes(name)) return { kind: "date" };
  if (name === "accent") return { kind: "color" };
  if (name === "issue") return { kind: "number" };
  if (
    /^(https?:|mailto:)/i.test(value) ||
    ["live", "url", "video", "evidence", "portfolio"].includes(name)
  )
    return { kind: "url" };
  return { kind: "text" };
}
export function materialize(base: Site, changes: Changes, strict = false) {
  const site = structuredClone(base);
  const entries: Entry[] = [];
  const known = new Set<string>();
  function scan(
    parent: object,
    key: string,
    root: keyof Site,
    path: string[],
    entry: Entry,
  ) {
    const value: unknown = Reflect.get(parent, key);
    if (value !== null && typeof value === "object") {
      for (const child of Object.keys(value))
        scan(value, child, root, [...path, child], entry);
      return;
    }
    if (typeof value !== "string" && typeof value !== "number") return;
    const type = fieldType(root, path, String(value));
    if (!type) return;
    const field: Field = {
      ...type,
      key: JSON.stringify([entry.id, ...path]),
      label:
        path
          .map((part) =>
            /^\d+$/.test(part) ? String(Number(part) + 1) : pretty(part),
          )
          .join(" · ") || pretty(root),
      value: String(value),
    };
    if (
      root === "cloudPhotos" &&
      key === "image" &&
      "id" in parent &&
      typeof parent.id === "string"
    )
      field.thumbnail = cloudPhotoUrl(parent.id, 360);
    known.add(field.key);
    entry.fields.push(field);
    if (!Object.hasOwn(changes, field.key)) return;
    const next = check(field, changes[field.key]);
    if (
      ["github", "linkedin", "repo"].includes(key) &&
      next &&
      !/^[\w.-]+$/.test(next)
    )
      throw new InvalidEdit("Enter a handle or repository name.");
    if (key === "commit" && !/^[0-9a-f]{7,40}$/i.test(next))
      throw new InvalidEdit("Use a valid commit ID.");
    if (root === "shortcuts" && next.length > 40)
      throw new InvalidEdit("Use up to 40 characters for shortcut names.");
    Reflect.set(parent, key, typeof value === "number" ? Number(next) : next);
  }
  for (const root of Object.keys(groups) as (keyof Site)[]) {
    if (root === "events") {
      const { events, dates } = calendar(site.events, changes, entries, known);
      site.events = events;
      for (const item of site.campusHighlights)
        Reflect.set(item, "0", dates.get(item[0]) ?? item[0]);
      continue;
    }
    const source = site[root];
    const split =
      Array.isArray(source) ||
      [
        "copy",
        "sections",
        "studies",
        "lessons",
        "walkthroughs",
        "helpSteps",
      ].includes(root);
    const parent = split && typeof source === "object" ? source : site;
    for (const key of split ? Object.keys(source) : [root]) {
      const item: unknown = Reflect.get(parent, key);
      let title = pretty(split ? key : root);
      let stable = key;
      if (Array.isArray(source)) {
        title = pretty(root) + " " + (Number(key) + 1);
        if (item && typeof item === "object") {
          for (const prop of [
            "title",
            "name",
            "goal",
            "question",
            "stage",
            "0",
          ]) {
            const name: unknown = Reflect.get(item, prop);
            if (typeof name === "string") {
              title = name;
              break;
            }
          }
          for (const prop of [
            "id",
            "repo",
            "name",
            "title",
            "goal",
            "question",
            "0",
          ]) {
            const id: unknown = Reflect.get(item, prop);
            if (typeof id === "string") {
              stable = id;
              break;
            }
          }
        }
      }
      const entry: Entry = {
        section: groups[root],
        id: JSON.stringify([root, stable]),
        title,
        fields: [],
      };
      scan(parent, key, root, [], entry);
      if (entry.fields.length) entries.push(entry);
    }
  }
  if (strict && Object.keys(changes).some((key) => !known.has(key)))
    throw new InvalidEdit(
      "The content list changed. Reload and review your edits.",
    );
  for (const list of [
    site.members.map((m) => m.name),
    site.events.map((e) => e.start + "-" + e.title),
    Object.values(site.shortcuts),
  ]) {
    const ids = list.map((name) =>
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
    );
    if (ids.includes("") || new Set(ids).size !== ids.length)
      throw new InvalidEdit(
        "Choose distinct names for people, shortcuts and same-day events.",
      );
  }
  for (const group of Object.values(site.sections)) {
    for (const link of group.links ?? []) {
      if (link[1] === base.discord) link[1] = site.discord;
      else if (link[1].startsWith("mailto:" + base.contact))
        link[1] = link[1].replace(base.contact, site.contact);
      else if (link[1].startsWith(base.organization))
        link[1] = site.organization + link[1].slice(base.organization.length);
    }
  }
  return {
    site,
    entries,
    changes: Object.fromEntries(
      Object.entries(changes).filter(([key]) => known.has(key)),
    ),
  };
}
