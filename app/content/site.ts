import { studies } from "../data/case-studies";
import { type CloudPhoto, cloudPhotos } from "../data/cloud";
import {
  contact,
  discord,
  communityGuide,
  organization,
  projects,
  showcaseSets,
  sprintSteps,
  newcomerQuestions,
} from "../data/club";
import { members, type Member } from "../data/community";
import { sections, shortcuts } from "../data/content";
import { events } from "../data/events";
import { questions, topics as helpTopics } from "../data/faq";
import {
  newsletterSubscribeUrl,
  type NewsletterIssue,
} from "../data/newsletter";
import { walkthroughs } from "../data/project-walkthroughs";
import { catalog } from "../data/projects";
import { lessons } from "../data/resource-lessons";
import { resources } from "../data/resources";
import { trashFiles } from "../data/trash";
import { wallpapers } from "../lib/wallpaper";
import { dictionary, routes } from "../lib/help";
import copy from "./copy.json";

const perks = [
  {
    id: "ship-prod",
    title: "Ship beyond localhost",
    subtitle: "Push real code that campus actually runs — zero toy to-do apps.",
  },
  {
    id: "pr-reviews",
    title: "Upgrade via pull requests",
    subtitle:
      "Catch edge cases in review instead of shipping bugs to main at 2 AM.",
  },
  {
    id: "debug-crew",
    title: "Bypass Stack Overflow spirals",
    subtitle:
      "Pair-debug race conditions and tooling quirks with fast teammates.",
  },
  {
    id: "systems-thinking",
    title: "Think in systems, not just syntax",
    subtitle:
      "Design clean APIs, schemas, and UI motion from first principles.",
  },
] as const;

const code: Record<string, string> = {
  branch: "git status\ngit switch -c docs/readme-fix",
  fork: "git clone https://github.com/YOUR-USERNAME/component_library.git\ncd component_library\ngit remote -v",
  conflict: "git status\ngit diff --name-only --diff-filter=U",
  pr: "git status\ngit diff --stat",
  first: "git diff\ngit status",
  language: 'console.log("Hello, DevClub!")',
};

const chapters = [
  ["Project Overview", "overview"],
  ["Team & Credits", "contributors"],
  ["Impact at a Glance", "metrics"],
  ["Context & Problem Statement", "context"],
  ["Research & Discovery", "research"],
  ["Objectives & Constraints", "objectives"],
  ["Proposed Solution", "solution"],
  ["Design & Engineering", "engineering"],
  ["Challenges & Decisions", "decisions"],
  ["Final Product", "product"],
  ["Results & Impact", "results"],
  ["Learnings & Future Scope", "future"],
] as const;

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

const campusHighlights = [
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

const hints = [
  "Press ⌘ or Ctrl + F to search all nine topics.",
  "Use ↑ and ↓ to move between questions.",
  "Bookmark a question to save it in this browser.",
  "Try searching for 42. I hid something there.",
  "You can copy a link straight to an open answer.",
  "Shift + F10 opens a shortcut’s menu.",
  "Try saying hello world in search.",
];

const helpSteps: Record<string, string[]> = {
  first: [
    "Fork the project and clone your copy.",
    "Create a branch and make one focused edit.",
    "Run the project checks and inspect the diff.",
    "Open a pull request linking the issue. Wait for review before merging.",
  ],
  join: [
    "Introduce yourself and share your year.",
    "Mention one project or skill you’re interested in.",
    "Ask about current openings and the next meeting.",
  ],
  report: [
    "Give the issue a searchable title.",
    "List the steps and the smallest example that fails.",
    "Include the expected result and a screenshot with personal details removed.",
  ],
  sprint: [
    "Reproduce the duplicate scan.",
    "Make repeat scans show “Already checked in”.",
    "Check the attendee count stays at one.",
    "Explain the new behaviour to the organisers.",
  ],
};

const tasks = [
  "Review the design",
  "Test the interaction",
  "Open a pull request",
];

const navLabels = {
  About: "About DevClub",
  Projects: "Browse projects",
  Events: "Workshops & hackathons",
  Resources: "Learning resources",
  Terminal: "DevClub terminal",
  Community: "Meet the team",
  Newsletter: "Club newsletter",
  Cloud: "Cloud storage & tools",
  FAQ: "Frequently asked questions",
};

export function defaults(issues: readonly NewsletterIssue[]) {
  return {
    brand: {
      logo: "",
      title: "DevClub | NST × RU",
      description:
        "Explore projects, workshops and open source at Newton School of Technology, Rishihood University.",
    },
    shortcuts: Object.fromEntries(shortcuts.map((id) => [id, id])),
    perks,
    code,
    chapters,
    navLabels,
    tasks,
    helpSteps,
    hints,
    campusHighlights,
    album,
    wallpapers,
    contact,
    discord,
    communityGuide,
    organization,
    sections,
    copy,
    projects,
    showcaseSets,
    sprintSteps,
    newcomerQuestions,
    catalog,
    studies,
    walkthroughs,
    members: members.map((member): Member => ({
      ...member,
      avatar: member.avatar ?? "",
      projects: member.projects.map((project) => ({
        ...project,
        repo: project.repo ?? "",
        live: project.live ?? "",
      })),
      github: member.github ?? "",
      linkedin: member.linkedin ?? "",
      email: member.email ?? "",
    })),
    events,
    resources,
    lessons,
    cloudPhotos: cloudPhotos.map((photo): CloudPhoto => ({
      ...photo,
      original: photo.title,
      image: "",
    })),
    issues,
    newsletterSubscribeUrl,
    questions,
    helpTopics,
    dictionary,
    routes,
    trashFiles,
  };
}
export type Site = ReturnType<typeof defaults>;
