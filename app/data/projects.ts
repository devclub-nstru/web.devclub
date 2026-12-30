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
  highlights: readonly string[];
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
      "Preview animations and interactive controls inside the live browser component studio",
      "Copy editable TSX implementations via the DevClub CLI or standard shadcn registry",
      "Inspect Motion springs, GSAP timelines, and isolated WebGL shader canvases",
      "Built-in keyboard focus rings, touch drag parity, and prefers-reduced-motion fallbacks",
    ],
    tint: "bg-violet-100",
    demo: 0,
    summary:
      "Animated React components with editable source, studio controls, and accessible physics.",
    overview:
      "DevClub UI lets you inspect production UI components inside a live browser studio, adjust physics and styling props interactively, and view the complete TSX implementation. Install only the primitives you need via the shadcn registry or DevClub CLI so you own every line directly inside your codebase.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Motion", "GSAP"],
  },
  {
    ...projects[1],
    owner: organization,
    category: "Tools",
    art: "flow",
    highlights: [
      "Compose multi-step automation graphs visually across webhook and schedule triggers",
      "Connect REST HTTP requests cleanly to OpenAI, Anthropic, and Groq providers",
      "Route outputs automatically to Slack notifications or transactional email channels",
      "Trace execution history with persistent per-node input, output, and retry logs",
    ],
    tint: "bg-teal-100",
    demo: 1,
    summary:
      "A visual self-hosted workflow builder for APIs, AI steps, cron jobs, and webhooks.",
    overview:
      "Connect event triggers, HTTP actions, AI reasoning nodes, and downstream notifications on a visual React Flow canvas. Async Node orchestrates background execution through BullMQ and Redis, records per-step PostgreSQL execution traces, and streams real-time progress straight to your browser.",
    tags: ["TypeScript", "Next.js", "Express", "Webhooks", "PostgreSQL"],
  },
  {
    name: "Trace",
    repo: "Trace",
    owner: organization,
    category: "Tools",
    art: "diagram",
    highlights: [
      "Co-author Markdown specs alongside live Mermaid, UML, and database schema canvases",
      "Collaborate in real time over conflict-free Yjs rooms and Hocuspocus sockets",
      "Preserve work automatically across network drops in account-scoped IndexedDB drafts",
      "Revalidate collaborator access every 30s and resolve divergent offline versions visually",
    ],
    tint: "bg-amber-100",
    summary:
      "A real-time collaborative workspace pairing technical Markdown specs with live diagrams.",
    overview:
      "Trace co-locates engineering documentation with live software diagrams so teams never let architecture specs fall out of sync. Powered by CodeMirror 6, Mermaid, and Yjs CRDT synchronization, every keystroke syncs instantaneously across browsers while saving resilient offline drafts locally.",
    tags: ["Next.js", "Mermaid", "Yjs", "CodeMirror", "PostgreSQL"],
    exercise:
      "Sketch an authentication sequence diagram beside a Markdown API summary, then open the same workspace across two tabs to observe live Yjs cursor sync and conflict recovery.",
  },
  {
    name: "StreamLine",
    repo: "re-Streamline",
    owner: organization,
    category: "Apps",
    art: "stream",
    highlights: [
      "Start live streams straight from a browser via WebRTC or external OBS via RTMP",
      "Transcode feeds cleanly into adaptive 720p, 480p, and 360p HLS playback tiers",
      "Operate low-latency WebSocket chat with real-time creator moderation tools",
      "Archive completed live streams automatically to MinIO or S3 for instant VOD replay",
    ],
    tint: "bg-rose-100",
    summary:
      "Go live from your browser or OBS with adaptive HLS video, moderated chat, and VOD replays.",
    overview:
      "StreamLine unifies spontaneous browser WebRTC broadcasts and pro OBS RTMP feeds behind one MediaMTX and FFmpeg transcoding pipeline. Viewers watch adaptive multi-quality HLS streams over nginx while moderators manage live conversations and automatic S3 recordings.",
    tags: ["WebRTC", "HLS", "RTMP", "FFmpeg", "Streaming"],
    exercise:
      "Run the MediaMTX quick start locally, push a test feed from OBS or the studio camera, and verify bitrate switching alongside archived replay output.",
  },
  {
    name: "Ripplex",
    repo: "rippleX",
    owner: organization,
    category: "Libraries",
    art: "wave",
    highlights: [
      "Declare minimal standalone reactive signals with ripple() and zero root providers",
      "Bind React components selectively with useRipple() or snapshot cleanly with peek()",
      "Coordinate cross-component workflows using typed on() and emit() event channels",
      "Manage async loading and error lifecycles effortlessly with useRippleEffect and Immer",
    ],
    tint: "bg-sky-100",
    summary:
      "Lightweight reactive signal stores and a typed async event bus for React applications.",
    overview:
      "Ripplex connects distant React views to modular, zero-wrapper reactive signals without Context cascades. Built-in event channels (`on`/`emit`), non-subscribing `.peek()` reads, Immer draft support, and `useRippleEffect` keep state updates predictable from tiny widgets to async dashboards.",
    tags: ["React", "TypeScript", "State management", "Events", "Immer"],
    exercise:
      "Wire two separated counter components to the same ripple(0) signal, emit a delayed increment event, and inspect pending state transitions cleanly.",
  },
  {
    name: "DeskBuddy",
    repo: "DeskBuddy-Client",
    owner: organization,
    category: "Apps",
    art: "scan",
    highlights: [
      "Authenticate organizers swiftly with Google Workspace or institutional email via Firebase",
      "Import student rosters via CSV and distribute individualized QR passes automatically",
      "Validate attendees rapidly across multi-stage checkpoints on a clean mobile scanner UI",
      "Handle camera permission denials and repeat scans with clear inline volunteer cues",
    ],
    tint: "bg-orange-100",
    summary:
      "Multi-stage QR pass distribution and mobile camera check-in portal for campus events.",
    overview:
      "DeskBuddy equips campus event organizers to manage hundreds of attendees smoothly across check-in desks, workshop rooms, and meal stages. It combines pre-event CSV QR mailers with a unified, distraction-free mobile camera scanner built in React and Vite.",
    tags: ["React", "Vite", "Firebase", "QR codes", "TypeScript"],
    exercise:
      "Open the mobile scanner route at phone width, test stage selection, and verify how permission prompts and duplicate scans surface clearly to gate volunteers.",
  },
  {
    name: "DCODE",
    repo: "DCODE-Smaple-Repo",
    owner: organization,
    category: "Learning",
    art: "code",
    highlights: [
      "Locate the structured contributor roster directly inside the repository README",
      "Fork safely, create an isolated feature branch, and add your handle link cleanly",
      "Inspect Markdown previews to verify broken links and handle spelling before submitting",
      "Complete an authentic open source pull request review without local build hurdles",
    ],
    tint: "bg-lime-100",
    summary:
      "Zero-barrier first pull request repository helping students master Git and review etiquette.",
    overview:
      "DCODE introduces campus students to real open source workflows before tackling complex application stacks. By submitting a clean fork-and-branch pull request to the shared community directory, learners practice branching, clean diffs, and maintainer review iterations safely.",
    tags: ["Git", "GitHub", "Markdown", "Pull requests"],
    exercise:
      "Inspect an existing merged contributor PR in the repository history, create your own feature branch, and verify your formatted handle preview cleanly.",
  },
  {
    ...projects[2],
    owner: organization,
    category: "Libraries",
    art: "state",
    highlights: [
      "Seven documented design goals pairing selective subscriptions with global action logs",
      "Strict TypeScript type inference derived directly from namespaced store slices",
      "Experimental developer-tools timeline trace bridging slice mutations",
      "Architectural R&D spike informing DevClub's downstream Repplix state library",
    ],
    tint: "bg-blue-100",
    demo: 2,
    summary:
      "An experimental state management spike exploring predictable tracing and strict inference.",
    overview:
      "The YASML repository documents clean architectural R&D balancing Zustand's lightweight ergonomics with Redux's traceable action logs. Explore the counter prototype and early developer-tools bridge while treating active downstream work as evolved inside Repplix.",
    tags: ["TypeScript", "React", "State management", "DevTools"],
  },
  {
    name: "Open Source Tracker",
    repo: "Open-Source-Tracker-NST",
    owner: campusOrganization,
    category: "Tools",
    art: "chart",
    highlights: [
      "Collect public GitHub issues and pull requests transparently via the Search API",
      "Screen out low-effort spam and duplicate submissions before awarding leaderboard rank",
      "Refresh standings reliably every 15 minutes through an in-cluster Kubernetes CronJob",
      "Persist normalized standings in Valkey with administrative moderation controls",
    ],
    tint: "bg-indigo-100",
    summary:
      "Campus GitHub contribution leaderboard with automated spam screening and cluster sync.",
    overview:
      "Open Source Tracker monitors public student contributions across GitHub and ranks eligible merged pull requests transparently. Backed by Valkey and a 15-minute Kubernetes CronJob scraper, it eliminates CI schedule drift while keeping admin exception handling crisp.",
    tags: ["GitHub API", "Kubernetes", "Valkey", "TypeScript"],
    exercise:
      "Trace one merged pull request through the qualification pipeline and check how the cluster CronJob isolates ingestion from SSR page rendering.",
  },
  {
    name: "Tekron Check-in",
    repo: "tekron-2.0-APK",
    owner: campusOrganization,
    category: "Apps",
    art: "ticket",
    highlights: [
      "Separate participant, gate admin, and super-admin permissions via guarded API routes",
      "Keep digital QR tickets and campus maps visible prior to physical gate admission",
      "Unlock live event schedules, venue updates, and announcements upon gate verification",
      "Transition attendees cleanly to a dedicated post-event conclusion state after close",
    ],
    tint: "bg-yellow-100",
    summary:
      "Festival entry pass, gate validation scanner, and live schedule app for Tekron NST Pune.",
    overview:
      "Built for NST Pune's annual Tekron tech fest, this React Native application serves distinct participant and organizer workflows over an Express + Prisma PostgreSQL backend—handling pre-arrival passes, gate QR approvals, live announcements, and post-event wrap-ups.",
    tags: ["React Native", "Node.js", "PostgreSQL", "Prisma", "Express"],
    exercise:
      "Walk through the pre-approval attendee pass view versus the gate admin scanner flow, paying attention to how duplicate gate check-ins are flagged.",
  },
  {
    name: "Cluster Watch",
    repo: "cluster-watch",
    owner: campusOrganization,
    category: "Tools",
    art: "monitor",
    highlights: [
      "Attribute live Kubernetes CPU utilization transparently across shared student owner buckets",
      "Gate private pod logs and container metrics cleanly behind 6-digit email OTP login",
      "Track 1-minute usage spikes for 8 days alongside compressed 30-day hourly rollups in SQLite",
      "Preserve partially typed compute request forms cleanly during 30s background refreshes",
    ],
    tint: "bg-emerald-100",
    summary:
      "Owner-attributed Kubernetes CPU visibility, private pod metrics, and quota monitoring.",
    overview:
      "Cluster Watch makes shared campus compute capacity transparent without exposing neighboring students' private workloads. Live charts bucket cluster CPU by owner every 30 seconds, retain SQLite time-series rollups, and display student 2-core reservations vs 4-core burst limits.",
    tags: ["Kubernetes", "SQLite", "Monitoring", "CPU Quotas"],
    exercise:
      "Compare the 1-hour live CPU resolution against 30-day hourly rollups, and inspect how partial form edits survive background polling cycles untouched.",
  },
  {
    name: "Open Source Dojo",
    repo: "open-source-dojo",
    owner: campusOrganization,
    category: "Learning",
    art: "branch",
    highlights: [
      "Master fork syncing and upstream branch discipline across six progressive quests",
      "Advance from Markdown docs and SVG avatars up to typed Python modules and pytest suites",
      "Receive instant base-branch validation and actionable bot review feedback on PRs",
      "Complete Quest 6 by reproducing an assigned bug, shipping its fix, and linking issue closure",
    ],
    tint: "bg-fuchsia-100",
    summary:
      "Six sequential open source quests featuring automated GitHub bot feedback and Python tests.",
    overview:
      "Open Source Dojo turns Git fundamentals into hands-on muscle memory across six structured pull requests. An automated Python bot verifies target branches first, grades formatting and pytest suites per quest, and teaches learners to iterate on open PR review threads.",
    tags: ["Git", "Python", "Pytest", "GitHub Actions", "Pull requests"],
    exercise:
      "Review the six quest milestones in sequence, trace how base-branch checks catch wrong upstream targets early, and test updating a PR without closing it.",
  },
];
