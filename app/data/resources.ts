import { lessons } from "./resource-lessons";
import type { Project } from "./projects";

export const topics = ["All", "Git", "Frontend", "Backend", "DevOps"] as const;
export const levels = ["Beginner", "Intermediate"] as const;

export type Resource = {
  id: keyof typeof lessons;
  title: string;
  category: Exclude<(typeof topics)[number], "All">;
  level: (typeof levels)[number];
  source: string;
  format: string;
  art: Project["art"];
  url: string;
  summary: string;
  description: string;
  steps: readonly [string, string, string];
};

export const resources: readonly Resource[] = [
  {
    id: "github",
    title: "Introduction to GitHub",
    category: "Git",
    level: "Beginner",
    source: "GitHub Skills",
    format: "Practice",
    art: "ticket",
    url: "https://github.com/skills/introduction-to-github",
    summary:
      "Learn branches, commits and pull requests in a guided GitHub exercise.",
    description:
      "Use a personal training repository to practice the steps behind a collaborative change. The course gives you a safe place to follow the review process.",
    steps: [
      "Start the exercise in your own repository.",
      "Create a branch and commit the requested file.",
      "Open the pull request and check the changed files before merging.",
    ],
  },
  {
    id: "dcode",
    title: "DCODE contributor guide",
    category: "Git",
    level: "Beginner",
    source: "DevClub",
    format: "Project",
    art: "code",
    url: "https://github.com/devclub-nstru/DCODE-Smaple-Repo#readme",
    summary:
      "Practice a one-line contribution by adding a GitHub profile in Markdown.",
    description:
      "The club’s shared contributor list makes a first review easy to understand. Look at a merged change, then prepare a small patch in your own fork.",
    steps: [
      "Read the existing entries and open a merged pull request.",
      "Draft a single Markdown link for your profile.",
      "Preview the link and verify that the diff contains only your entry.",
    ],
  },
  {
    id: "merge",
    title: "Branching and merging",
    category: "Git",
    level: "Intermediate",
    source: "Pro Git",
    format: "Guide",
    art: "diagram",
    url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
    summary:
      "Follow a feature branch and a hotfix through the same Git history.",
    description:
      "Use a local practice repository to follow the book’s branching example. Compare the history after a fast-forward with the result of a three-way merge.",
    steps: [
      "Create a feature branch and make a small commit.",
      "Return to the main branch and apply a separate hotfix.",
      "Merge the feature and inspect the resulting commit graph.",
    ],
  },
  {
    id: "dojo",
    title: "Open Source Dojo",
    category: "Git",
    level: "Beginner",
    source: "NST SDC",
    format: "Practice",
    art: "branch",
    url: "https://github.com/nst-sdc/open-source-dojo#readme",
    summary:
      "Build up to a bug fix through six pull requests with automated feedback.",
    description:
      "Fork the Dojo and practice the contribution loop before working on a shared codebase. Each quest introduces one new skill, from editing Markdown to testing Python.",
    steps: [
      "Find the first quest and check its file naming rules.",
      "Create a branch in your fork and add your contributor file.",
      "Compare your diff with the sample pull request and review the bot’s feedback.",
    ],
  },
  {
    id: "grid",
    title: "CSS grid layout",
    category: "Frontend",
    level: "Beginner",
    source: "MDN",
    format: "Tutorial",
    art: "state",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids",
    summary:
      "Create a responsive gallery with flexible tracks and consistent gaps.",
    description:
      "Rebuild a resource gallery using CSS Grid. Test a narrow viewport and a long card title to see where the layout needs a more flexible minimum size.",
    steps: [
      "Lay out six items in a grid with a consistent gap.",
      "Use repeat and minmax to define flexible columns.",
      "Resize the page and verify that every title stays readable.",
    ],
  },
  {
    id: "react",
    title: "Thinking in React",
    category: "Frontend",
    level: "Beginner",
    source: "React",
    format: "Tutorial",
    art: "layers",
    url: "https://react.dev/learn/thinking-in-react",
    summary:
      "Turn a product mockup into components and a working search filter.",
    description:
      "A product table needs a search box and an in-stock toggle. Decide which values belong in state and which can be calculated from the product data.",
    steps: [
      "Sketch the component tree for the search bar and table.",
      "Render the product list before adding any interactivity.",
      "Filter by name and stock status together. Clear both to restore the list.",
    ],
  },
  {
    id: "types",
    title: "TypeScript narrowing",
    category: "Frontend",
    level: "Intermediate",
    source: "TypeScript",
    format: "Guide",
    art: "branch",
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    summary:
      "Handle multiple data shapes safely with guards and discriminated unions.",
    description:
      "Model a request as loading, success or error. Let the compiler tell you which fields are safe to read in each state.",
    steps: [
      "Define a union with a status field for each state.",
      "Write a switch that renders a message for each status.",
      "Add a fourth state and use an exhaustive check to catch the missing branch.",
    ],
  },
  {
    id: "ui",
    title: "DevClub UI",
    category: "Frontend",
    level: "Intermediate",
    source: "DevClub",
    format: "Project",
    art: "code",
    url: "https://github.com/devclub-nstru/component_library#readme",
    summary:
      "Explore the component studio and adapt a motion component in React.",
    description:
      "Use the DevClub component library to trace the path from a live preview to editable TypeScript source. Pay attention to keyboard controls and reduced motion.",
    steps: [
      "Find a component in the README and open its studio preview.",
      "Change a prop and identify the resulting change in the source.",
      "Try the interaction with a keyboard and with reduced motion enabled.",
    ],
  },
  {
    id: "next",
    title: "Next.js dashboard course",
    category: "Frontend",
    level: "Intermediate",
    source: "Next.js",
    format: "Course",
    art: "monitor",
    url: "https://nextjs.org/learn/dashboard-app",
    summary: "Build a dashboard with App Router, data fetching and search.",
    description:
      "Work through the official dashboard course. Follow an invoice query from the URL to a filtered result, then consider the user experience when the result is empty.",
    steps: [
      "Set up the starter dashboard and explore its routes.",
      "Trace how the search parameter reaches the invoice query.",
      "Test pagination after changing the search text.",
    ],
  },
  {
    id: "http",
    title: "HTTP response codes",
    category: "Backend",
    level: "Beginner",
    source: "MDN",
    format: "Reference",
    art: "ticket",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status",
    summary:
      "Read a network response and decide what the client should do next.",
    description:
      "Use the browser’s Network panel with the MDN reference. Distinguish a successful response, a redirect, a missing resource and a server error.",
    steps: [
      "Inspect the status of a page request in your browser.",
      "Compare the meanings of 200, 304 and 404.",
      "Write a user-facing message for a missing page and a temporary outage.",
    ],
  },
  {
    id: "routes",
    title: "Your first Express routes",
    category: "Backend",
    level: "Beginner",
    source: "Express",
    format: "Guide",
    art: "flow",
    url: "https://expressjs.com/en/starter/basic-routing.html",
    summary: "Match HTTP methods and URL paths to handlers in a Node.js app.",
    description:
      "Build a tiny local API for a reading list. Use the same path with two methods to see how Express chooses the code that handles each request.",
    steps: [
      "Create a GET route that returns your reading list.",
      "Add a POST handler for a new item using the same path.",
      "Send both requests and compare their responses.",
    ],
  },
  {
    id: "sql",
    title: "Joining tables in SQL",
    category: "Backend",
    level: "Intermediate",
    source: "PostgreSQL",
    format: "Tutorial",
    art: "diagram",
    url: "https://www.postgresql.org/docs/current/tutorial-join.html",
    summary:
      "Connect two tables and investigate missing matches with a left join.",
    description:
      "Work through the weather and cities example in PostgreSQL. See why records disappear from an inner join when a matching city is missing.",
    steps: [
      "Identify the columns connecting weather reports to cities.",
      "Write an explicit inner join and count the rows.",
      "Switch to a left join and inspect the unmatched records.",
    ],
  },
  {
    id: "async",
    title: "Async Node workflows",
    category: "Backend",
    level: "Intermediate",
    source: "DevClub",
    format: "Project",
    art: "wave",
    url: "https://github.com/devclub-nstru/Async_node#readme",
    summary:
      "Trace a webhook from its trigger to an HTTP action and delivery log.",
    description:
      "Read the project’s workflow builder documentation. Sketch an automation for an issue notification and identify the point where each failure would be visible.",
    steps: [
      "Pick a webhook trigger and describe a sample input.",
      "Connect an HTTP request to an email or Slack step in your diagram.",
      "Identify the per-node logs you would inspect after a failed delivery.",
    ],
  },
  {
    id: "docker",
    title: "Docker workshop",
    category: "DevOps",
    level: "Beginner",
    source: "Docker",
    format: "Workshop",
    art: "state",
    url: "https://docs.docker.com/get-started/workshop/",
    summary:
      "Package a small application and see what survives a container restart.",
    description:
      "Follow the Docker workshop with its sample application. Learn which parts live in the image, which belong to a running container and which need persistent storage.",
    steps: [
      "Build a local image from the workshop’s Dockerfile.",
      "Run the container and check the app on its published port.",
      "Attach a volume and verify that a saved item survives container replacement.",
    ],
  },
  {
    id: "actions",
    title: "GitHub Actions quickstart",
    category: "DevOps",
    level: "Beginner",
    source: "GitHub Docs",
    format: "Guide",
    art: "monitor",
    url: "https://docs.github.com/en/actions/get-started/quickstart",
    summary: "Run a workflow and inspect each job in the Actions log.",
    description:
      "Use a personal repository to explore how a YAML workflow maps to events, jobs and steps. Read the output to establish exactly what ran.",
    steps: [
      "Find the sample workflow and identify its trigger.",
      "Add the sample to your practice repository’s workflows folder.",
      "Open a completed run and locate the output from one step.",
    ],
  },
  {
    id: "kubernetes",
    title: "Kubernetes basics",
    category: "DevOps",
    level: "Intermediate",
    source: "Kubernetes",
    format: "Tutorial",
    art: "layers",
    url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
    summary: "Deploy a sample service, scale it and explore a rolling update.",
    description:
      "Follow the Kubernetes Basics modules in a practice cluster. Connect a deployment’s desired replica count to the pods you can see running.",
    steps: [
      "Identify the deployment, pods and service in the example.",
      "Scale the example and compare desired and ready replicas.",
      "Walk through a rolling update and find the rollback step.",
    ],
  },
  {
    id: "cluster",
    title: "Reading cluster usage",
    category: "DevOps",
    level: "Intermediate",
    source: "NST SDC",
    format: "Project",
    art: "chart",
    url: "https://github.com/nst-sdc/cluster-watch#readme",
    summary:
      "Understand CPU usage, owner buckets and historical data in Cluster Watch.",
    description:
      "Read the campus dashboard’s documentation. Compare live demand with a longer trend and see how the sampling interval changes what you can infer.",
    steps: [
      "Find how Cluster Watch groups workloads by owner.",
      "Compare the resolution of minute samples and hourly rollups.",
      "Explain why a short CPU spike may be hard to see in a monthly view.",
    ],
  },
];

export function matchesSearch(resource: Resource, terms: string[]) {
  const lesson = lessons[resource.id];
  const text = [
    lesson.setup,
    lesson.example,
    lesson.output,
    lesson.question,
    resource.title,
    resource.category,
    resource.source,
    resource.level,
    resource.format,
    resource.summary,
    resource.description,
    ...resource.steps,
  ]
    .join(" ")
    .toLowerCase();
  return terms.every((term) => text.includes(term));
}
