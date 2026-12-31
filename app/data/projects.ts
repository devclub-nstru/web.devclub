import type { studies } from "./case-studies";
import { organization, projects } from "./club";

export const campusOrganization = "https://github.com/nst-sdc";
export const categories = ["Libraries", "Tools", "Apps", "Learning"] as const;
export const DEFAULT_PRODUCT_SCREENSHOT = "/projects/fallback.jpg";

export type Project = {
  name: string;
  repo: keyof typeof studies;
  owner: string;
  category: (typeof categories)[number];
  stage: string;
  timeline: string;
  license: string;
  tagline: string;
  audience: string;
  domains: readonly string[];
  privateRepo?: boolean;
  live?: string;
  video?: string;
  screenshot?: string;
  screenshots?: readonly string[];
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
    | "canvas"
    | "academy"
    | "meeting"
    | "collab"
    | "formflow"
    | "fest"
    | "arena";
  tint: string;
  demo?: number;
};

export const catalog: readonly Project[] = [
  {
    ...projects[0],
    owner: organization,
    category: "Libraries",
    stage: "Production",
    timeline: "Active · DevClub OS",
    license: "Open Source",
    tagline:
      "Animated React components with editable source, studio controls, and accessible physics.",
    audience:
      "Frontend engineers, design engineers, and React/Next.js teams shipping interactive interfaces.",
    domains: ["Web Development", "UI/UX & Design Engineering", "Open Source"],
    live: "https://ui.devclubxnst.com/",
    art: "layers",
    highlights: [
      "Preview animations and interactive controls inside the live browser component studio",
      "Copy editable TSX implementations via the DevClub CLI or standard shadcn registry",
      "Inspect Motion springs, GSAP timelines, and isolated WebGL shader canvases",
      "Built-in keyboard focus rings, touch drag parity, and prefers-reduced-motion fallbacks",
      "18 curated categories covering navigation rails, bento grids, magnetic actions, and shaders",
      "Zero wrapper lock-in with Tailwind CSS v4 tokens and strict TypeScript prop contracts",
    ],
    tint: "bg-violet-100",
    demo: 0,
    summary:
      "Animated React components with editable source, studio controls, and accessible physics.",
    overview:
      "DevClub UI lets you inspect production UI components inside a live browser studio, adjust physics and styling props interactively, and view the complete TSX implementation. Install only the primitives you need via the shadcn registry or DevClub CLI so you own every line directly inside your codebase.",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Motion", "GSAP", "WebGL"],
  },
  {
    ...projects[1],
    owner: organization,
    category: "Tools",
    stage: "Production",
    timeline: "Active · DevClub OS",
    license: "Open Source",
    tagline:
      "A visual self-hosted workflow builder for APIs, AI steps, cron jobs, and webhooks.",
    audience:
      "Developers, automation builders, and campus engineering teams self-hosting event pipelines.",
    domains: ["Web Development", "Developer Tools", "Systems Engineering"],
    art: "flow",
    highlights: [
      "Compose multi-step automation graphs visually across webhook and cron schedule triggers",
      "Connect REST HTTP requests cleanly to OpenAI, Anthropic, and Groq AI reasoning nodes",
      "Route structured outputs automatically to Slack notifications or transactional SMTP email",
      "Execute background pipelines reliably via Redis and BullMQ queue workers",
      "Persist per-node input, output, timing, and retry audit traces in PostgreSQL via Drizzle ORM",
      "Stream real-time node execution status transitions straight to the React Flow canvas over Socket.IO",
    ],
    tint: "bg-teal-100",
    demo: 1,
    summary:
      "A visual self-hosted workflow builder for APIs, AI steps, cron jobs, and webhooks.",
    overview:
      "Connect event triggers, HTTP actions, AI reasoning nodes, and downstream notifications on a visual React Flow canvas. Async Node orchestrates background execution through BullMQ and Redis, records per-step PostgreSQL execution traces, and streams real-time progress straight to your browser.",
    tags: [
      "TypeScript",
      "Next.js",
      "Express",
      "React Flow",
      "BullMQ",
      "PostgreSQL",
    ],
  },
  {
    name: "Blackbox",
    repo: "blackbox",
    owner: "https://github.com/amaan1114",
    category: "Learning",
    stage: "Production",
    timeline: "Jun 1 – Aug 8, 2026",
    license: "No public license / private",
    tagline: "BlackBox — Learn. Build. Grow.",
    audience: "University students, educators, and academic communities.",
    domains: ["Web Development", "EdTech"],
    privateRepo: true,
    live: "https://blackbox.devclubxnst.com/",
    screenshot: "/projects/blackbox/1.png",
    screenshots: [
      "/projects/blackbox/1.png",
      "/projects/blackbox/2.png",
      "/projects/blackbox/3.png",
      "/projects/blackbox/4.png",
    ],
    art: "academy",
    highlights: [
      "Centralized Learning Resources: Single platform for course materials, notes, and documents",
      "Course Management: Organizes courses, learning modules, and academic content cleanly",
      "Assignment Management: Access assignments, track submissions, and monitor deadlines",
      "Student Progress Tracking: Tracks student activity, learning progress, and engagement",
      "At-Risk Student Identification: Flags learners falling behind for proactive academic support",
      "YouTube & Rumble Aggregation: Automated video ingestion via YouTube Data API and Rumble tokens",
    ],
    tint: "bg-indigo-100",
    summary:
      "Centralized learning platform for courses, assignments, video pipelines, and progress analytics.",
    overview:
      "BlackBox — Learn. Build. Grow. Designed for university students, educators, and academic communities, BlackBox unifies fragmented course materials, assignments, YouTube and Rumble video aggregation, and student progress analytics inside a three-tier Dockerized Next.js, Node.js/Express, and PostgreSQL stack behind Nginx HTTPS on AWS EC2.",
    tags: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
      "Docker",
    ],
    exercise:
      "Visit blackbox.devclubxnst.com, sign in with KAEL OAuth, browse an active course module, and inspect how assignment deadlines and progress analytics stay unified.",
  },
  {
    name: "Kizuna",
    repo: "Kizuna",
    owner: "https://github.com/skxm03",
    category: "Apps",
    stage: "MVP",
    timeline: "Nov 3 – Dec 29, 2026",
    license: "No public license / private",
    tagline:
      "Run video meetings, send calendar invites, and take notes together without switching apps.",
    audience:
      "Small teams, remote collaborators, community organizers, and regular online meeting hosts.",
    domains: [
      "Web Development",
      "Open Source",
      "Cloud & DevOps",
      "UI/UX & Design Engineering",
    ],
    live: "https://kizuna.devclubxnst.com",
    screenshot: "/projects/kizuna/1.jpg",
    screenshots: [
      "/projects/kizuna/1.jpg",
      "/projects/kizuna/2.jpg",
      "/projects/kizuna/3.jpg",
    ],
    art: "meeting",
    highlights: [
      "Instant & Scheduled Meetings: Room codes, links, and automatic RFC 5545 .ics SMTP invites",
      "Pre-Join Media Lobby: Camera preview, live mic meter, speaker picker, and waiting states",
      "Video, Audio & Screen Sharing: Low-latency LiveKit WebRTC with adaptive grid and active-speaker rings",
      "Host Moderation Controls: Open vs. approval-required lobbies, Admit/Deny, mute, remove, and screen-share locks",
      "Real-Time Chat & Meeting Notes: Redis-synced WebSocket chat with persistent per-room Markdown notes",
      "Past Meetings Log: Paginated archive separating ended sessions cleanly from active and scheduled calls",
    ],
    tint: "bg-rose-100",
    summary:
      "Lightweight video conferencing, native .ics calendar invites, live chat, and meeting notes.",
    overview:
      "Kizuna brings meeting scheduling, interactive Gmail-compatible .ics calendar invites over plain SMTP, host-controlled LiveKit video rooms, real-time WebSocket chat, and Markdown notes into one calm Japanese editorial workspace—powered by React 19 on Vercel and three isolated Go services under 300 MB RAM on AWS EC2.",
    tags: ["Go", "React 19", "LiveKit", "PostgreSQL 16", "Redis 7", "Docker"],
    exercise:
      "Schedule a test room on kizuna.devclubxnst.com, check the pre-join media lobby, toggle join-approval gating, and inspect the automatic past-meetings archive.",
  },
  {
    name: "Trace",
    repo: "Trace",
    owner: organization,
    category: "Tools",
    stage: "MVP",
    timeline: "Started Oct 3, 2026",
    license: "No public license / private",
    tagline:
      "Collaborative engineering workspace for live docs, database schemas, and architecture diagrams.",
    audience:
      "Software engineers, backend/full-stack developers, system architects, startup teams, and CS students.",
    domains: [
      "Web Development",
      "Developer Tools",
      "UI/UX & Design Engineering",
    ],
    live: "https://trace.devclubxnst.com",
    screenshot: "/projects/trace/1.png",
    art: "diagram",
    highlights: [
      "Multi-Format Canvases: Markdown docs, DBML ERDs, Architecture, Flowcharts, UML Class & Sequence",
      "Real-Time Yjs + Hocuspocus Sync: Active collaborator presence and synchronized DBML table drag previews",
      "Offline-Resilient IndexedDB Cache: Automatic local draft preservation and reconciliation on reconnect",
      "Workspaces & Server-Enforced RBAC: Owner, admin, explicit per-project editor grants, and viewer permissions",
      "Email Invites & Ownership Transfer: Transactional Resend invites, revocable links, and project archiving",
      "Public Read-Only Sharing & Torn-Paper UI: One-click share links and ResizeObserver SVG notebook chrome",
    ],
    tint: "bg-amber-100",
    summary:
      "Collaborative engineering workspace for live docs, DBML schemas, and architecture diagrams.",
    overview:
      "Trace unifies technical specifications and software diagrams across six live canvas formats inside structured workspaces and projects. Built as a Turborepo monorepo with Next.js 16, Express 5, Hocuspocus, Yjs, CodeMirror 6, Mermaid, @dbml/core, and Drizzle ORM, it pairs real-time CRDT editing with a custom vector torn-paper notebook interface.",
    tags: [
      "Next.js 16",
      "Express 5",
      "Yjs",
      "Mermaid",
      "DBML",
      "PostgreSQL 16",
    ],
    exercise:
      "Create a workspace on trace.devclubxnst.com, open a DBML schema beside a Mermaid sequence diagram, and test live multi-tab drag previews and offline IndexedDB recovery.",
  },
  {
    name: "Synora",
    repo: "synora",
    owner: organization,
    category: "Apps",
    stage: "In Development",
    timeline: "Started Sep 27, 2026",
    license: "In Development",
    tagline:
      "A workspace for discovering projects and collaborators, managing join requests, and forming teams.",
    audience:
      "Students, developers, designers, and builders seeking collaborators and project teams.",
    domains: ["Web Development"],
    screenshot: DEFAULT_PRODUCT_SCREENSHOT,
    art: "collab",
    highlights: [
      "Project & Teammate Discovery: Search and filter across open projects and builder profiles",
      "Project & Position Management: Create and edit projects with role definitions, status, and capacity limits",
      "Join Request Workflow: Owner application review with live team capacity and membership tracking",
      "Builder Profiles: Showcase technical skills, preferred roles, portfolio, and social links",
      "Real-Time Team Messaging: Direct and project-based team conversations powered by Socket.IO",
      "Live Workspace Notifications: Instant updates for incoming applications and team messages",
    ],
    tint: "bg-sky-100",
    summary:
      "A workspace for discovering projects and collaborators, managing join requests, and forming teams.",
    overview:
      "Synora centralizes project discovery, collaborator profiles, open-position capacity tracking, and join-request reviews inside one modular Next.js, Express, Zod, Socket.IO, and PostgreSQL (Drizzle ORM) monorepo—running locally as a demonstration workflow while auth, OAuth, and cloud uploads are finalized.",
    tags: [
      "Next.js",
      "TypeScript",
      "Express",
      "Socket.IO",
      "Drizzle ORM",
      "PostgreSQL",
    ],
    exercise:
      "Start the local Docker PostgreSQL database (port 5433) alongside the Express + Socket.IO server on port 4000, switch between sample student profiles, and test a join request workflow.",
  },
  {
    name: "CanvasFlow",
    repo: "canvasflow",
    owner: "https://github.com/thedittya471",
    category: "Tools",
    stage: "Production",
    timeline: "Jun 19 – Sep 10, 2026",
    license: "No public license / private",
    tagline:
      "A canvas-first form builder to design, publish and analyse forms in one place.",
    audience:
      "College students, club leads, event organizers, teachers, small teams, and API developers.",
    domains: ["Web Development"],
    privateRepo: true,
    live: "https://canvasflow.devclubxnst.com/",
    screenshot: "/projects/canvasflow/1.png",
    screenshots: [
      "/projects/canvasflow/1.png",
      "/projects/canvasflow/2.png",
      "/projects/canvasflow/3.png",
      "/projects/canvasflow/4.png",
      "/projects/canvasflow/5.png",
    ],
    art: "formflow",
    highlights: [
      "Visual Canvas & Outline Builder: Arrange question cards on React Flow or edit linearly",
      "Conditional Branching Logic: Route respondents dynamically across questions and segments",
      "Reliable Publishing & Collection: Short links, close dates, one-response limits, and idempotency keys",
      "Async File Uploads & Sheets Sync: 202 claim-token BullMQ uploads to Cloudinary + Google Sheets sync",
      "Response Analytics & /api/v1: Summaries, trends, CSV export, REST API, and signed webhooks",
      "Menti Live Sessions: QR-joined live polls, word clouds, and quizzes over Socket.io and MongoDB",
    ],
    tint: "bg-orange-100",
    summary:
      "A canvas-first form builder to design, publish, and analyse forms and live polls in one place.",
    overview:
      "CanvasFlow treats forms as visual maps rather than flat lists—combining a React Flow branching builder, response analytics with CSV and Google Sheets export, team RBAC workspaces, a versioned /api/v1 REST & webhook platform, and Menti live QR audience sessions across five Turborepo processes.",
    tags: [
      "Next.js 16",
      "tRPC 11",
      "React Flow",
      "BullMQ",
      "Socket.io",
      "PostgreSQL",
    ],
    exercise:
      "Build a two-branch form on canvasflow.devclubxnst.com, publish its short link, submit an asynchronous file upload, and launch a Menti live poll QR session.",
  },
  {
    name: "Streamline",
    repo: "re-Streamline",
    owner: organization,
    category: "Apps",
    stage: "MVP",
    timeline: "Sep 6 – Dec 28, 2026",
    license: "No public license / private",
    tagline:
      "Go live, connect with people, and share experiences in real time.",
    audience:
      "Content creators, independent streamers, gaming communities, educators, and event organizers.",
    domains: [
      "Web Development",
      "Systems Engineering",
      "Cloud & DevOps",
      "UI/UX & Design Engineering",
    ],
    live: "https://streamline.devclubxnst.com",
    video:
      "https://drive.google.com/file/d/17ATW3SRzCNWuT5OapqJsgD16LYS4voLq/view?usp=sharing",
    screenshot: "/projects/streamline/1.png",
    art: "stream",
    highlights: [
      "Browser-Native WebRTC/WHIP Studio: Broadcast directly from browser without OBS, plus RTMP ingest",
      "Adaptive Bitrate HLS Pipeline: MediaMTX ingestion and FFmpeg transcoding served via Nginx",
      "Signed Private Playback & VOD Storage: Signed HLS URLs and automatic MinIO S3-compatible archiving",
      "Resilient Stream Lifecycle Sync: 2-second MediaMTX health polling with a 15-second reconnect grace period",
      "Distributed Real-Time Chat: Dedicated Socket.IO service synced via Redis Pub/Sub with batched persistence",
      "Channel Management & Analytics: Scheduling, creator moderation controls, and viewer telemetry",
    ],
    tint: "bg-rose-100",
    summary:
      "Browser-native WebRTC/WHIP and RTMP live streaming platform with adaptive HLS and VOD replays.",
    overview:
      "Streamline combines a browser-native broadcasting studio, channel scheduling, adaptive HLS delivery, real-time Socket.IO chat with moderation, and automatic MinIO VOD archiving inside a containerized Next.js 14, Express, MediaMTX, FFmpeg, PostgreSQL 16, and Redis 7 architecture behind Caddy.",
    tags: ["WebRTC/WHIP", "MediaMTX", "FFmpeg", "HLS", "Socket.IO", "MinIO"],
    exercise:
      "Open streamline.devclubxnst.com, preview camera/mic capture in the browser studio, inspect adaptive HLS playback quality tiers, and test live chat moderation.",
  },
  {
    name: "Cadence",
    repo: "cadence",
    owner: "https://github.com/ABUDIYAAAA",
    category: "Apps",
    stage: "MVP",
    timeline: "Oct 25 – Oct 31, 2026",
    license: "No public license / private",
    tagline: "A smarter way to organise student events.",
    audience: "College students, club leads, and campus event organizers.",
    domains: [
      "Web Development",
      "Systems Engineering",
      "Cloud & DevOps",
      "UI/UX & Design Engineering",
      "Open Source",
    ],
    live: "https://cadence.devclubxnst.com",
    screenshot: DEFAULT_PRODUCT_SCREENSHOT,
    art: "fest",
    highlights: [
      "Centralized Fest Management: Unified workflows tailored for college fests and club operations",
      "Create Fest Workflows: Spin up structured student fest records and operational details",
      "Read & Browse Operations: Fast fest lookup backed by Go API endpoints and Redis caching",
      "Update & Edit Schedules: Modify active fest configurations without spreadsheet fragmentation",
      "Delete & Lifecycle Cleanup: Remove obsolete or draft fest entries cleanly from PostgreSQL",
      "Containerized VPS Stack: Dockerized Next.js, GoLang, PostgreSQL, and Redis architecture",
    ],
    tint: "bg-yellow-100",
    summary:
      "A smarter way to organize college fests and student event operations in one workflow.",
    overview:
      "Cadence is a fest and event management platform tuned for college fests, club leads, and student organizers—pairing a Next.js, TypeScript, and Tailwind CSS frontend with a GoLang backend, PostgreSQL, and Redis running in Docker on a VPS.",
    tags: ["Next.js", "TypeScript", "Go", "PostgreSQL", "Redis", "Docker"],
    exercise:
      "Explore cadence.devclubxnst.com, walk through creating and updating a student fest entry, and inspect the Go API + PostgreSQL persistence flow.",
  },
  {
    name: "Kompile",
    repo: "Kompile",
    owner: "https://github.com/sarthak-gupta229",
    category: "Learning",
    stage: "Completed",
    timeline: "May 1 – Dec 1, 2026",
    license: "MIT",
    tagline:
      "One platform to track coding progress, practice DSA, and prepare for technical interviews.",
    audience:
      "College students, competitive programmers, and aspiring software engineers.",
    domains: [
      "Web Development",
      "UI/UX & Design Engineering",
      "Open Source",
      "Developer Tools",
    ],
    live: "https://www.kompile.tech/",
    video:
      "https://drive.google.com/file/d/1xO0aCohRGPFcAewYDzl3BZqDXmgvThA8/view?usp=sharing",
    screenshot: "/projects/kompile/1.png",
    screenshots: [
      "/projects/kompile/1.png",
      "/projects/kompile/2.png",
      "/projects/kompile/3.png",
      "/projects/kompile/4.png",
      "/projects/kompile/5.png",
    ],
    art: "arena",
    highlights: [
      "Unified Profile Tracker: Aggregates LeetCode, Codeforces, GeeksforGeeks, and GitHub stats",
      "Structured DSA Sheets: Organizes topic-wise practice and tracks problem-solving consistency",
      "Company-Specific Questions: Supports targeted technical interview and placement preparation",
      "Collaborative Coding Rooms: Create or join coding rooms for peer practice and custom contests",
      "Global Leaderboards & Public Profiles: Performance rankings, daily goals, and project showcases",
      "Contest Calendar & Sync Queues: CLIST contest tracking backed by MongoDB, Redis, and BullMQ",
    ],
    tint: "bg-emerald-100",
    summary:
      "One platform to track coding progress, practice DSA, and prepare for technical interviews.",
    overview:
      "Kompile brings cross-platform competitive programming analytics, structured DSA practice sheets, company-specific interview prep, CLIST contest calendars, collaborative coding rooms, and leaderboards together in an MIT-licensed React, Node.js, Express, MongoDB, Redis, and BullMQ stack.",
    tags: ["React", "Node.js", "MongoDB", "GraphQL", "Redis", "BullMQ"],
    exercise:
      "Open kompile.tech, connect coding handles to sync stats via GraphQL and REST adapters, solve a DSA sheet problem, and check global leaderboard updates.",
  },
];
