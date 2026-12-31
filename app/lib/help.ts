import {
  byId,
  questions,
  topics,
  type Question,
  type Topic,
} from "../data/faq";

export type Section =
  Topic | "Overview" | "Saved" | "Find my answer" | "Dictionary";
export function isTopic(value: string): value is Topic {
  return Object.hasOwn(topics, value);
}
export function lookup(ids: readonly string[]) {
  return ids.flatMap((id) => byId.get(id) ?? []);
}
export const routes = [
  {
    goal: "Join DevClub",
    prompt: "What would help you decide?",
    choices: [
      ["First introduction", "join"],
      ["Eligibility", "eligible"],
      ["Time commitment", "time"],
    ],
  },
  {
    goal: "Start coding",
    prompt: "Where are you starting?",
    choices: [
      ["My first program", "language"],
      ["My first repository", "learn"],
      ["A learning plan", "paths"],
    ],
  },
  {
    goal: "Build something",
    prompt: "What do you need?",
    choices: [
      ["Pitch an idea", "propose"],
      ["Find a teammate", "teammates"],
      ["Plan a sprint", "sprint"],
    ],
  },
  {
    goal: "Contribute",
    prompt: "How would you like to help?",
    choices: [
      ["Write code", "first"],
      ["Design or test", "noncode"],
      ["Review a change", "feedback"],
    ],
  },
  {
    goal: "Get technical help",
    prompt: "Where are you stuck?",
    choices: [
      ["Setup", "help"],
      ["A bug", "report"],
      ["A merge conflict", "conflict"],
    ],
  },
  {
    goal: "Just explore",
    prompt: "What sounds interesting?",
    choices: [
      ["Campus events", "next"],
      ["Student projects", "tour"],
      ["Engineering stories", "articles"],
    ],
  },
] as const;

export const dictionary = [
  [
    "Branch",
    "A line of work that lets you change code independently of the main version.",
    "branch",
  ],
  [
    "Commit",
    "A saved change in a Git repository with a message describing it.",
    "pr",
  ],
  [
    "Diff",
    "A comparison showing exactly which lines changed between versions.",
    "review",
  ],
  ["Fork", "A copy of someone’s repository under your own account.", "fork"],
  ["Issue", "A thread for tracking a bug, idea or task.", "good"],
  ["Merge", "Bringing changes from two branches together.", "conflict"],
  [
    "Pull request",
    "A proposal to bring one branch’s changes into another, with space for review.",
    "pr",
  ],
  [
    "README",
    "A project’s starting document with its purpose and setup instructions.",
    "first",
  ],
  ["Repository", "A project’s files and their version history.", "learn"],
  ["Sprint", "A short period of work toward a specific outcome.", "sprint"],
] as const;

const synonyms: Record<string, string> = {
  beginner:
    "newbie novice new zero learn code programming i don't know coding no experience",
  join: "apply register sign up application signup recruitment membership",
  first: "oss open source contribution contribute getting started github",
  next: "upcoming dates calendar workshops",
  help: "stuck errors debugging support",
  trash: "recover undo deleted recycle bin",
  contact: "email support contact address",
  keys: "hotkeys command ctrl keyboard shortcuts",
  fees: "cost money price pay",
  teammates: "friends partners group",
};
export function terms(value: string) {
  return value
    .toLowerCase()
    .replace(/['’]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(
      (word) =>
        word &&
        ![
          "i",
          "the",
          "to",
          "how",
          "a",
          "do",
          "is",
          "can",
          "my",
          "of",
          "for",
          "in",
          "what",
        ].includes(word),
    );
}
const buildIndex = (items: readonly Question[]) =>
  items.map((question) => ({
    question,
    words: terms(
      [
        question.title,
        question.body,
        question.topic,
        synonyms[question.id],
      ].join(" "),
    ),
  }));
function near(a: string, b: string) {
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length)
    return a.length > b.length
      ? a.slice(i + 1) === b.slice(i)
      : a.slice(i) === b.slice(i + 1);
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] &&
      b[i] === a[i + 1] &&
      a.slice(i + 2) === b.slice(i + 2))
  );
}
export function searchHelp(
  query: string,
  items: readonly Question[] = questions,
): Question[] {
  const tokens = terms(query);
  if (!tokens.length)
    return items.filter((q) =>
      q.title.toLowerCase().includes(query.toLowerCase()),
    );
  if (tokens.length > 16) return [];
  return buildIndex(items)
    .flatMap(({ question, words }) => {
      let score = 0;
      for (const token of tokens) {
        if (question.title.toLowerCase().includes(token)) score += 5;
        else if (synonyms[question.id]?.includes(token)) score += 4;
        else if (words.some((w) => w.includes(token))) score += 2;
        else if (words.some((w) => near(token, w))) score++;
        else return [];
      }
      return [{ question, score }];
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.question);
}
export function answerFragment(id: string) {
  return "#faq/" + id;
}
export function linkedQuestion() {
  return window.location.hash.startsWith("#faq/")
    ? byId.get(window.location.hash.slice(5))
    : undefined;
}
