import type { studies } from "./case-studies";
import { organization, projects } from "./club";

export const campusOrganization = "https://github.com/nst-sdc";
export const categories = ["Libraries", "Tools", "Apps", "Learning"] as const;

export type Project = {
  name: string;
  repo: keyof typeof studies;
  owner: typeof organization | typeof campusOrganization;
  category: (typeof categories)[number];
  summary: string;
  overview: string;
  tags: readonly string[];
  exercise: string;
  highlights: readonly [string, string, string];
  art:
    | "layers"
    | "flow"
    | "diagram"
    | "stream"
    | "wave"
    | "scan"
    | "code"
    | "state"
    | "chart"
    | "ticket"
    | "monitor"
    | "branch"
    | "vault"
    | "cluster"
    | "mesh"
    | "canvas";
  tint: string;
  demo?: number;
};

export const catalog: readonly Project[] = [
  {
    ...projects[0],
    owner: organization,
    category: "Libraries",
    art: "layers",
    highlights: [
      "Preview props in the component studio",
      "Copy source via the CLI or shadcn",
      "Explore GSAP, Motion and WebGL effects",
    ],
    tint: "bg-violet-100",
    demo: 0,
    summary:
      "Animated React components with editable source and live controls.",
    overview:
      "DevClub UI lets you explore components in a browser studio, adjust their props and inspect the source. Add just the components you need through the shadcn registry or the DevClub CLI, then edit the files in your own project.",
  },
  {
    ...projects[1],
    owner: organization,
    category: "Tools",
    art: "flow",
    highlights: [
      "Build a workflow by dragging nodes",
      "Connect HTTP requests to AI services",
      "Send results by email or Slack",
    ],
    tint: "bg-teal-100",
    demo: 1,
    summary: "A visual workflow builder for APIs, scheduled jobs and webhooks.",
    overview:
      "Connect triggers and actions on a canvas. Async Node can receive an event, make an HTTP request and send the result to another service. You can host the workflow engine yourself and follow an execution as it runs.",
    tags: ["TypeScript", "Next.js", "Express", "Webhooks"],
  },
  {
    name: "Trace",
    repo: "Trace",
    owner: organization,
    category: "Tools",
    art: "diagram",
    highlights: [
      "Edit Markdown with CodeMirror",
      "Draw UML and database diagrams",
      "Collaborate in real time with Yjs",
    ],
    tint: "bg-amber-100",
    summary: "A shared workspace for technical writing and software diagrams.",
    overview:
      "Trace puts Markdown documents beside diagrams so teammates can explain an architecture as they draw it. Its canvases include flowcharts, UML and database diagrams. Yjs keeps edits in sync across collaborators.",
    tags: ["Next.js", "Mermaid", "Yjs", "CodeMirror"],
    exercise:
      "Sketch a sign-in flow and write a short explanation beside it. Try editing the same workspace in two browser windows.",
  },
  {
    name: "StreamLine",
    repo: "re-Streamline",
    owner: organization,
    category: "Apps",
    art: "stream",
    highlights: [
      "Broadcast from a browser or OBS",
      "Watch adaptive HLS video and replays",
      "Moderate chat and review analytics",
    ],
    tint: "bg-rose-100",
    summary: "Go live from a browser with chat, moderation and replays.",
    overview:
      "StreamLine accepts a camera and microphone over WebRTC or a feed from an encoder such as OBS. Viewers get adaptive HLS playback, while moderators can manage the chat during a broadcast.",
    tags: ["WebRTC", "HLS", "RTMP", "Streaming"],
    exercise:
      "Follow the quick start and compare how the broadcaster and viewer see the same test stream.",
  },
  {
    name: "Ripplex",
    repo: "rippleX",
    owner: organization,
    category: "Libraries",
    art: "wave",
    highlights: [
      "Define a reactive store with ripple()",
      "Subscribe in React with useRipple()",
      "Publish events with the built-in event bus",
    ],
    tint: "bg-sky-100",
    summary: "Reactive state and an event bus for React applications.",
    overview:
      "Ripplex connects components to small stores through React hooks. It also supports events and asynchronous state, so views can react to the same action without passing callbacks through each intermediate component.",
    tags: ["React", "State management", "Events"],
    exercise:
      "Try the README’s counter example. Connect a second component to the same store and check that both values change together.",
  },
  {
    name: "DeskBuddy",
    repo: "DeskBuddy-Client",
    owner: organization,
    category: "Apps",
    art: "scan",
    highlights: [
      "Sign in with Google or email",
      "Deliver QR codes to students by email",
      "Scan with a camera at each stage",
    ],
    tint: "bg-orange-100",
    summary: "A QR scanning interface for student check-ins.",
    overview:
      "DeskBuddy’s frontend helps organizers manage students across several check-in stages. It combines sign-in, a camera scanner and student records in a React application.",
    tags: ["React", "Vite", "QR codes"],
    exercise:
      "Review the scanner interface. Sketch what a volunteer should see if the camera permission is denied.",
  },
  {
    name: "DCODE",
    repo: "DCODE-Smaple-Repo",
    owner: organization,
    category: "Learning",
    art: "code",
    highlights: [
      "Find the contributor list in the README",
      "Add a name and GitHub profile link",
      "Propose the edit in a pull request",
    ],
    tint: "bg-lime-100",
    summary: "Practice contributing by adding your name to the community.",
    overview:
      "DCODE is a DevClub initiative for students learning open source. Its community repository gives you a small, concrete contribution to practice before tackling a larger codebase.",
    tags: ["Git", "GitHub", "Pull requests"],
    exercise:
      "Read the contribution instructions, inspect an existing entry and prepare your own change on a separate branch.",
  },
  {
    ...projects[2],
    owner: organization,
    category: "Libraries",
    art: "state",
    highlights: [
      "Structured actions and modular stores",
      "Async state and server caching",
      "Type inference and middleware",
    ],
    tint: "bg-blue-100",
    demo: 2,
    summary: "An experimental state library exploring predictable updates.",
    overview:
      "The YASML README outlines ideas for structured actions, asynchronous state and type inference. It says development moved to Repplix. Treat this repository as design research, with proposed features that may be unfinished.",
  },
  {
    name: "Open Source Tracker",
    repo: "Open-Source-Tracker-NST",
    owner: campusOrganization,
    category: "Tools",
    art: "chart",
    highlights: [
      "Collect issues and pull requests",
      "Filter spam before ranking contributors",
      "Refresh rankings with a Kubernetes job",
    ],
    tint: "bg-indigo-100",
    summary: "A leaderboard for student contributions across GitHub.",
    overview:
      "The tracker gathers pull requests and issues from GitHub and ranks contributors by qualifying merged changes. It includes spam filtering and an administration workflow for keeping the leaderboard useful.",
    tags: ["GitHub API", "Kubernetes", "GitHub Actions"],
    exercise:
      "Trace one merged pull request through the ranking rules. Identify which checks keep duplicate or spam submissions out.",
  },
  {
    name: "Tekron Check-in",
    repo: "tekron-2.0-APK",
    owner: campusOrganization,
    category: "Apps",
    art: "ticket",
    highlights: [
      "Assign access based on participant role",
      "Check participants in at the festival",
      "Show event updates and locations",
    ],
    tint: "bg-yellow-100",
    summary: "Festival entry, participant updates and event assignments.",
    overview:
      "Built for the Tekron festival at NST Pune, the mobile app helps participants find their assigned events after check-in. Organizers and participants use different tools based on their roles.",
    tags: ["React Native", "Node.js", "PostgreSQL"],
    exercise:
      "Compare the participant and organizer flows. Document how an organizer can recognize a repeat check-in.",
  },
  {
    name: "Cluster Watch",
    repo: "cluster-watch",
    owner: campusOrganization,
    category: "Tools",
    art: "monitor",
    highlights: [
      "Compare CPU usage by owner",
      "Inspect node and workload totals",
      "Review personal resource limits",
    ],
    tint: "bg-emerald-100",
    summary: "See how computing resources are shared across a cluster.",
    overview:
      "Cluster Watch groups resource usage by owner and visualizes current CPU consumption. Students can inspect their own workload and see how much of the cluster is in use.",
    tags: ["Kubernetes", "CPU", "Monitoring"],
    exercise:
      "Read the student guide and compare how the dashboard explains personal usage and overall capacity.",
  },
  {
    name: "Open Source Dojo",
    repo: "open-source-dojo",
    owner: campusOrganization,
    category: "Learning",
    art: "branch",
    highlights: [
      "Practice with a fork and upstream remote",
      "Submit six pull requests in sequence",
      "Use bot feedback to correct each quest",
    ],
    tint: "bg-fuchsia-100",
    summary: "Six guided pull requests with automated feedback.",
    overview:
      "Practice forking, branching and submitting changes through a sequence of quests. A bot checks your work, explains what needs attention and merges a successful submission.",
    tags: ["Git", "Python", "Pull requests"],
    exercise:
      "Read the naming rules in the first quest before creating your branch. Check the bot’s feedback after opening your pull request.",
  },
];
