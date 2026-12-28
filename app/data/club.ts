export const organization = "https://github.com/devclub-nstru";
export const contact = "softwaredevg.club@rishihood.edu.in";
export const discord = "https://discord.com/invite/F2a9ceq7ss";
export const communityGuide = organization + "#-join-devclub-community";

export const clubHighlights = [
  "Open-source by default",
  "Weekly build sprints",
  "Peer code reviews",
] as const;

export const productPillars = [
  {
    title: "Ship real campus software",
    description:
      "Move beyond isolated coursework by building tools, trackers, and event apps students rely on across campus.",
  },
  {
    title: "Architecture & peer code reviews",
    description:
      "Get thoughtful feedback from maintainers on TypeScript design, module boundaries, accessibility, and edge cases.",
  },
  {
    title: "Production UI & motion craft",
    description:
      "Practice responsive container layouts, keyboard navigation, reduced-motion support, and Playwright E2E verification.",
  },
  {
    title: "Clean open-source workflows",
    description:
      "Build habits around scoped issues, atomic commits, readable pull requests, and dependable CI checks from day one.",
  },
] as const;

export const showcaseSets = [
  {
    leftTitle: "Tools we build with",
    leftItems: [
      { name: "TypeScript", featured: true },
      { name: "Next.js", featured: true },
      { name: "React", featured: false },
      { name: "Tailwind CSS", featured: true },
      { name: "Motion", featured: false },
      { name: "Base UI", featured: false },
      { name: "Node.js", featured: true },
      { name: "Playwright", featured: true },
      { name: "PostgreSQL", featured: false },
      { name: "Git & GitHub", featured: true },
    ],
    rightTitle: "What DevClub ships",
    rightItems: [
      { name: "DevClub UI", featured: true },
      { name: "Async Node", featured: true },
      { name: "YASML", featured: false },
      { name: "Open Source Tracker", featured: true },
      { name: "Tekron Check-in", featured: false },
      { name: "Cluster Watch", featured: true },
      { name: "Open Source Dojo", featured: true },
      { name: "Campus Tools", featured: false },
    ],
  },
  {
    leftTitle: "Engineering practices",
    leftItems: [
      { name: "Strict Types", featured: true },
      { name: "E2E Testing", featured: true },
      { name: "A11y Audits", featured: false },
      { name: "Keyboard Nav", featured: true },
      { name: "Spring Motion", featured: false },
      { name: "Prettier & ESLint", featured: false },
      { name: "Code Reviews", featured: true },
      { name: "Clean Commits", featured: true },
    ],
    rightTitle: "Tracks & community",
    rightItems: [
      { name: "Design Systems", featured: true },
      { name: "Web & Fullstack", featured: true },
      { name: "Developer Tooling", featured: true },
      { name: "Workflow Automation", featured: false },
      { name: "State Libraries", featured: false },
      { name: "OSS Workshops", featured: true },
      { name: "First PRs", featured: true },
      { name: "Build Sprints", featured: false },
    ],
  },
] as const;

export const sprintSteps = [
  {
    step: "01",
    title: "Pick or pitch an issue",
    description:
      "Browse open issues in GitHub or share an idea in Discord to agree on scope before writing code.",
  },
  {
    step: "02",
    title: "Build & review together",
    description:
      "Open a small draft pull request early, pair on tricky parts, and verify desktop, mobile, and keyboard states.",
  },
  {
    step: "03",
    title: "Ship & document clearly",
    description:
      "Merge clean commits, update documentation, and share what worked or broke in the club newsletter.",
  },
] as const;

export const newcomerQuestions = [
  {
    question: "Do I need prior open-source experience?",
    answer:
      "No. Start with the Open Source Dojo or a starter UI, copy, or test issue—maintainers guide you through your first pull request.",
  },
  {
    question: "What kind of products can I help build?",
    answer:
      "Anything from reusable React components and workflow automation tools to campus festival apps and monitoring dashboards.",
  },
] as const;

export const projects = [
  {
    name: "DevClub UI",
    repo: "component_library",
    title: "Build an animated interface",
    description:
      "Try the checklist, then explore the club’s React components for Next.js. The studio lets you adjust the controls and inspect the source before adding a component to your project.",
    tags: ["TypeScript", "React", "Tailwind CSS"],
    action: "Open the studio",
    url: "https://ui.devclubxnst.com/",
    color: "bg-violet-700",
    border: "border-violet-700",
  },
  {
    name: "Async Node",
    repo: "Async_node",
    title: "Connect events to actions",
    description:
      "Async Node connects webhooks, schedules and third-party tools. Run a local example to see how a new issue could turn into a notification for a maintainer.",
    tags: ["Workflows", "Webhooks", "Cron"],
    action: "Read the README",
    url: organization + "/Async_node#readme",
    color: "bg-teal-700",
    border: "border-teal-700",
  },
  {
    name: "YASML",
    repo: "YASML_experimental",
    title: "Keep views in sync",
    description:
      "YASML is the club’s experimental JavaScript state management library. In this example, changing a single value updates both the counter and its state preview.",
    tags: ["JavaScript", "State management"],
    action: "Browse issues",
    url: organization + "/YASML_experimental/issues",
    color: "bg-blue-700",
    border: "border-blue-700",
  },
] as const;
