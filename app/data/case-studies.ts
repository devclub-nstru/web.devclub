export type TeamCredit = {
  name: string;
  contribution: string;
  github?: string;
  linkedin?: string;
  portfolio?: string;
};

export type CaseStudy = {
  contributors: string[];
  team?: readonly TeamCredit[];
  metrics: [string, string][];
  context: readonly [string, string];
  research: readonly [string, string];
  objectives: {
    summary: readonly [string, string];
    goals: readonly string[];
  };
  solution: readonly [string, string];
  engineering: {
    summary: readonly [string, string];
    specs: readonly [string, string][];
    stackDetails: readonly [string, string][];
  };
  decisions: readonly [string, string];
  product: readonly [string, string];
  results: readonly [string, string];
  future: readonly [string, string];
  evidence?: string;
  change: string;
  commit?: string;
};

export const studies = {
  component_library: {
    contributors: ["Heyykrishnna", "PiyushY111", "thedittya471", "4bhiy23"],
    team: [
      {
        name: "Yatharth Khandelwal",
        contribution: "Core Architecture & Primitives · Batch 2029",
        github: "Heyykrishnna",
        linkedin: "khandelwalyatharth",
      },
      {
        name: "Piyush Yadav",
        contribution: "Motion & WebGL Shaders · Batch 2028",
        github: "PiyushY111",
      },
      {
        name: "Dittya Maity",
        contribution: "Components & Studio UI · Batch 2029",
        github: "thedittya471",
        linkedin: "dittya-maity25150",
        portfolio: "https://dittya.dev/",
      },
      {
        name: "Abhimanyu",
        contribution: "Registry & Accessibility · Batch 2029",
        github: "4bhiy23",
      },
    ],
    metrics: [
      ["18", "catalog categories"],
      ["2", "install paths"],
      ["3", "input modalities"],
      ["WebGL", "shader effects"],
      ["Tailwind v4", "token layout"],
      ["a11y", "reduced motion"],
    ],
    context: [
      "A developer can admire a polished animation in a gallery and still have no practical way to ship it inside an existing app. Package-heavy UI kits lock internals behind opaque wrappers, while copied snippets break silently when Tailwind scales, CSS tokens, or animation libraries diverge.",
      "The hard engineering problem is delivering complete, inspectable source code along with its runtime dependencies, CSS custom properties, and accessible keyboard/touch state machines together.",
    ],
    research: [
      "The DevClub UI studio exposes every component through three coordinated views at once: an interactive canvas showing live motion, property sliders isolating state transitions, and the exact copyable TSX module the receiving codebase will own.",
      "Studying the Meet Team carousel revealed why cursor-only demos fail real users. Hover parallax or mouse-track rotation looks impressive on a laptop trackpad, yet becomes completely unreachable on touch screens or during keyboard-only tabbing.",
    ],
    objectives: {
      summary: [
        "Make every published component fully editable once installed in a host repository, avoiding opaque node_modules abstractions or vendor lock-in.",
        "Preserve identical responsiveness across pointer hover, mobile touch dragging, keyboard navigation, and prefers-reduced-motion user settings.",
      ],
      goals: [
        "Zero wrapper lock-in via direct CLI and shadcn registry file injection",
        "Deterministic dependency manifests per component including Motion, GSAP, and WebGL helpers",
        "Keyboard, touch, and reduced-motion parity verified across core interactive primitives",
      ],
    },
    solution: [
      "Browse any primitive in the web studio, tune springs, blur radii, or stagger timings with live controls, and copy the source via the DevClub CLI or standard shadcn registry URL.",
      "Both installation routes resolve required peer packages automatically and write clean, formatted React components directly into the developer's local UI folder for immediate customization.",
    ],
    engineering: {
      summary: [
        "Strict TypeScript prop contracts pair with Tailwind CSS utilities so spacing, colors, and responsive breakpoints stay declarative and static-analyzable.",
        "High-frequency micro-interactions use Motion springs and compositor-only transforms (`translate`, `scale`, `opacity`), while shader canvases isolate GPU draw loops cleanly inside WebGL containers.",
      ],
      specs: [
        ["Rendering", "React 19 + Tailwind CSS"],
        ["Motion Engine", "Motion, GSAP & WebGL"],
        ["Distribution", "DevClub CLI + shadcn registry"],
      ],
      stackDetails: [
        ["Languages", "TypeScript, GLSL, CSS"],
        ["Libraries", "React 19, Motion, GSAP, Tailwind CSS v4"],
        ["Distribution", "shadcn registry JSON + DevClub CLI"],
        ["Studio", "Live prop inspector & TSX code viewer"],
      ],
    },
    decisions: [
      "A carousel driven exclusively by pointer coordinates excludes screen-reader users, switch devices, and phone browsers. Instead of building separate mobile and desktop components, Meet Team binds pointer drag velocity, discrete arrow/Enter selection, and reduced-motion instant settles to a single state index.",
      "Separating shader and heavy animation dependencies per registry manifest also prevents importing GSAP or WebGL code into bundle paths that only install lightweight primitives.",
    ],
    product: [
      "Open a gallery showcase item at ui.devclubxnst.com, tweak live props in the studio inspector, and diff the live DOM behavior directly beside its underlying source code.",
      "The embedded interactive checklist preview below mirrors the studio pattern locally, demonstrating instant optimistic feedback and calm transition settles.",
    ],
    results: [
      "The studio documents 18 distinct component categories spanning navigation rails, bento grids, magnetic actions, text reveals, and WebGL backgrounds, alongside CLI and registry install commands.",
      "Meet Team documents full pointer, touch, and keyboard parity with explicit reduced-motion fallbacks. Aggregate external install telemetry and bundle-size savings across downstream repos remain uncollected.",
    ],
    future: [
      "A component copy is only reliable when it compiles cleanly inside diverse starter templates with different path aliases and React versions.",
      "Planned validation runs an automated CLI smoke test that scaffolds each registry entry into a blank Next.js + Tailwind v4 starter and executes Playwright focus, drag, and reduced-motion assertions.",
    ],
    evidence: "https://ui.devclubxnst.com/",
    change: "Meet Team carousel and accessibility controls",
    commit: "acaa0b37b179d3492da9d3a844756cd2707d9d5c",
  },
  Async_node: {
    contributors: ["amaan1114", "khanakjain511", "akshay26-ui", "harshilv17"],
    team: [
      {
        name: "Amaan Zaidi",
        contribution: "Workflow Engine & Execution · Batch 2029",
        github: "amaan1114",
        linkedin: "amaan-zaidi-1214801b9",
        portfolio: "https://www.amaanzaidi.tech/",
      },
      {
        name: "Khanak Jain",
        contribution: "Backend & Node Adapters · Batch 2029",
        github: "khanakjain511",
        linkedin: "khanakjain0511",
      },
      {
        name: "Akshay",
        contribution: "Frontend Canvas & UI",
        github: "akshay26-ui",
      },
      {
        name: "Harshil",
        contribution: "Workers & Telemetry",
        github: "harshilv17",
      },
    ],
    metrics: [
      ["3", "AI providers"],
      ["2", "trigger types"],
      ["2", "notification channels"],
      ["BullMQ", "Redis job queue"],
      ["Socket.IO", "live telemetry"],
      ["PostgreSQL", "Drizzle audit store"],
    ],
    context: [
      "When an automated workflow silently stops firing, operators rarely know whether an incoming webhook payload was malformed, an external API returned a 429 rate limit, or a downstream channel dropped the message.",
      "Teams building internal campus automations needed a self-hostable canvas that shows not just the node graph topology, but the exact execution trace, timing, and error payload of every intermediate step.",
    ],
    research: [
      "Comparing the Async Node catalog with its runtime inspector exposed two complementary user mental models: authoring mode (connecting typed inputs and credentials cleanly) and incident mode (isolating why step 3 of run #412 halted).",
      "Structuring executions around immutable node-run records solved both views without duplicating execution state across client memory and persistent storage.",
    ],
    objectives: {
      summary: [
        "Enable visual composition of event-driven pipelines spanning HTTP calls, AI reasoning steps, conditional branches, and team notifications.",
        "Operate both cron-scheduled jobs and low-latency incoming webhooks reliably on a lightweight self-hosted Docker/Node stack.",
      ],
      goals: [
        "Unified visual DAG editor backed by typed JSON execution graphs",
        "Deterministic queue scheduling with Redis + BullMQ retry semantics",
        "Per-node persistent input/output logs streamed live over WebSockets",
      ],
    },
    solution: [
      "Model every automation as a directed graph starting from a Cron schedule or HTTP webhook trigger, passing structured context JSON cleanly from node to node.",
      "Workers consume jobs off BullMQ queues, invoke OpenAI, Anthropic, Groq, or arbitrary REST endpoints, persist step results in PostgreSQL via Drizzle, and broadcast status diffs to connected browsers.",
    ],
    engineering: {
      summary: [
        "The visual studio runs inside Next.js powered by React Flow for pan/zoom canvas interactions, port validation, and keyboard node selection.",
        "On the backend, Express manages webhook ingestion and REST CRUD APIs, Drizzle ORM enforces relational schemas in PostgreSQL, BullMQ coordinates Redis-backed job execution, and Socket.IO pushes live run telemetry.",
      ],
      specs: [
        ["Canvas UI", "Next.js + React Flow"],
        ["Execution", "Express + BullMQ + Redis"],
        ["Persistence", "PostgreSQL + Drizzle ORM"],
      ],
      stackDetails: [
        ["Languages", "TypeScript, SQL"],
        ["Libraries", "Next.js, React Flow, Express, Drizzle ORM, Socket.IO"],
        ["Queue & Cache", "Redis + BullMQ worker queues"],
        ["Integrations", "OpenAI, Anthropic, Groq, Slack Webhooks, SMTP"],
      ],
    },
    decisions: [
      "Streaming node pulse animations only look impressive while the browser tab stays open; closing the tab or refreshing used to erase all debugging context.",
      "Async Node commits structured start/completion snapshots per node into PostgreSQL alongside real-time Socket.IO events so engineers can replay or diagnose failed webhooks hours after they executed.",
    ],
    product: [
      "Trigger the sample issue below to simulate an incoming GitHub webhook moving from event receipt to AI triage labeling and team Slack dispatch.",
      "Each stage updates status badges locally inside this preview without sending network webhooks or posting external messages.",
    ],
    results: [
      "The repository ships working adapters for OpenAI, Anthropic, and Groq alongside SMTP email and Slack webhook notifications under unified trigger contracts.",
      "Execution history and step-by-step payloads render reliably for local self-hosted runs. Production multi-tenant throughput benchmarks and automated idempotency-key deduplication numbers remain unpublished.",
    ],
    future: [
      "Debugging distributed automations hinges on isolating partial failures and safely replaying idempotent steps without spamming channels.",
      "Next milestones add exponential backoff jitter controls per HTTP node, dead-letter queue inspection in the UI, and replay-from-failed-node checkpoints.",
    ],
    evidence: "https://github.com/devclub-nstru/Async_node",
    change: "Workflow documentation revision",
    commit: "fb93f196e2996477e8109de0de9d2e27b7dc8e5d",
  },
  blackbox: {
    contributors: ["amaan1114"],
    team: [
      {
        name: "Amaan Zaidi",
        contribution: "Team Lead & Full-stack · Batch 2029",
        github: "amaan1114",
        linkedin: "amaan-zaidi-1214801b9",
        portfolio: "https://www.amaanzaidi.tech/",
      },
      {
        name: "Aryan Vibhuti",
        contribution: "Backend Developer",
      },
    ],
    metrics: [
      ["150", "users (reported till Dec 2027)"],
      ["Production", "AWS EC2 live"],
      ["Aug 8, 2026", "launch date"],
      ["3-tier", "Docker Compose stack"],
      ["2 sources", "YouTube & Rumble"],
      ["KAEL OAuth", "authenticated access"],
    ],
    context: [
      "BlackBox solves the problem of fragmented and unorganized learning experiences. Students often rely on multiple platforms and scattered resources to access course materials, track assignments, monitor deadlines, and keep up with their learning progress.",
      "That fragmentation creates confusion, reduces productivity, and makes it difficult for students and educators to identify areas needing improvement before deadlines pass.",
    ],
    research: [
      "Designing BlackBox for university students, educators, and academic communities highlighted how traditional Learning Management Systems stop at passive file listings instead of combining resource discovery with engagement analytics.",
      "A major technical challenge was centralizing video content from both YouTube and Rumble, requiring distinct API and authentication mechanisms for automated playlist and upload aggregation.",
    ],
    objectives: {
      summary: [
        "Bring centralized learning resources, course organization, assignment tracking, and student progress monitoring together in one unified academic workspace.",
        "Go beyond a traditional LMS by combining engagement insights and at-risk student identification to enable proactive academic support.",
      ],
      goals: [
        "Centralized course materials, notes, documents, and structured modules in one portal",
        "Automated YouTube Data API playlist retrieval and authenticated Rumble upload aggregation",
        "Personalized student dashboards paired with engagement analytics and at-risk learner signals",
      ],
    },
    solution: [
      "BlackBox brings everything into one centralized platform: students sign in via KAEL OAuth, browse enrolled courses and learning modules, access notes and aggregated lectures, track assignment submissions, and review their personal learning activity.",
      "Progress monitoring and engagement tracking surface students who may be falling behind so educators and mentors can provide proactive support.",
    ],
    engineering: {
      summary: [
        "BlackBox follows a three-tier, Docker-based architecture on AWS EC2. The Frontend Layer (Next.js, React, TypeScript, Tailwind CSS) handles dashboards, course browsing, resource access, and assignment management over REST APIs.",
        "The Backend Layer (Node.js, Express.js, TypeScript) manages auth, business logic, courses, assignments, and progress tracking, persisting structured relational data in a containerized PostgreSQL Database Layer behind an Nginx HTTPS reverse proxy.",
      ],
      specs: [
        ["Frontend Layer", "Next.js + React + Tailwind CSS"],
        ["Backend Layer", "Node.js + Express.js + TS"],
        ["Infra & DB", "PostgreSQL + Docker + Nginx EC2"],
      ],
      stackDetails: [
        ["Languages", "TypeScript"],
        ["Frameworks", "Next.js, React, Express.js, Tailwind CSS"],
        ["Infrastructure", "AWS EC2, Docker Compose, Nginx HTTPS"],
        ["Integrations", "KAEL OAuth, YouTube Data API, Rumble Token API"],
      ],
    },
    decisions: [
      "Because YouTube and Rumble expose fundamentally different APIs, the team combined YouTube Data API bulk playlist queries with an authenticated access-token pipeline to retrieve account-specific uploaded videos from Rumble automatically.",
      "Isolating the Next.js frontend, Express backend, and PostgreSQL database inside separate Docker Compose containers behind Nginx on AWS EC2 kept service boundaries clean and HTTPS routing straightforward.",
    ],
    product: [
      "Launched to production on August 8, 2026 (started June 1, 2026) at blackbox.devclubxnst.com for university students, educators, and academic communities.",
      "Includes centralized learning resources, course management, assignment submission tracking, student progress analytics, at-risk identification, and personalized dashboards.",
    ],
    results: [
      "Running in production at blackbox.devclubxnst.com with 150 users reported in the project showcase submission (till Dec 2027).",
      "Source code carries no public open-source license (private repository); formal synthetic load benchmarks and open-source contributor stats are not published.",
    ],
    future: [
      "Continue refining student progress analytics and proactive at-risk learner signals across university cohorts.",
      "Expand course resource pipelines and automated engagement reporting for educators and academic communities.",
    ],
    evidence: "https://blackbox.devclubxnst.com/",
    change: "Authenticated Rumble & YouTube video aggregation pipeline",
  },
  Kizuna: {
    contributors: ["skxm03"],
    team: [
      {
        name: "Saksham Saini",
        contribution: "Creator & Full-stack Engineer · Batch 2029",
        github: "skxm03",
        linkedin: "saksham-saini-011b86310",
        portfolio: "https://github.com/skxm03",
      },
    ],
    metrics: [
      ["3", "isolated Go services"],
      ["< 300 MB", "backend RAM footprint"],
      ["509 KB", "initial JS (165 KB gz)"],
      ["10–40", "k6 room load targets"],
      ["10 s", "refresh grace window"],
      ["RFC 5545", "native .ics invites"],
    ],
    context: [
      "Teams and organizers usually have to juggle multiple apps just to run a single meeting: one tool to schedule and send calendar invites, another for the video call, and a separate doc to write down agendas and action items.",
      "Existing video suites often force heavy client bundles, Google Calendar OAuth lock-in, or bloated interfaces for small teams, remote collaborators, and community organizers.",
    ],
    research: [
      "Offloading heavy WebRTC SFU media to LiveKit Cloud allowed three compact Go services (api, meeting, realtime) to handle OIDC PKCE auth, host approval gates, webhook-driven room cleanup, and Redis-synced WebSockets under 300 MB of RAM.",
      "Splitting the frontend (Vercel) and backend (AWS EC2 VPS) across subdomains exposed strict __Host-/__Secure- cookie scoping requirements, CORS preflight nuances, and concurrent-tab refresh-token races.",
    ],
    objectives: {
      summary: [
        "Bring instant and scheduled meetings, calendar invitations, host-controlled video calls, live chat, and meeting notes into one calm Japanese editorial workspace.",
        "Deliver interactive Gmail RSVP cards over plain SMTP without requiring Google Calendar API OAuth scopes.",
      ],
      goals: [
        "RFC 5545 .ics (METHOD:REQUEST) multipart SMTP invitations with zero Calendar API lock-in",
        "Breach-detecting refresh token rotation with PostgreSQL optimistic locking and a 10s grace window",
        "Automatic abandoned-room cleanup via LiveKit webhooks paired with a PostgreSQL grace-period sweeper",
      ],
    },
    solution: [
      "Users sign in once via Kael OIDC (OAuth 2.0 + PKCE S256 + RS256 JWKS), start instant rooms or schedule meetings with automatic .ics email invites, check mic/camera/speakers in a pre-join lobby, and join LiveKit WebRTC calls.",
      "Hosts moderate via Admit/Deny approval lobbies, participant muting, and screen-share permissions, while Redis Pub/Sub WebSockets drive live chat alongside per-room Markdown notes and a paginated past-meetings archive.",
    ],
    engineering: {
      summary: [
        "Browser (React 19, React Router v7, Tailwind CSS v4, Vite, Axios, LiveKit Client SDK, Lucide React on Vercel at kizuna.devclubxnst.com) connects via Nginx Reverse Proxy (TLS + CORS, Certbot HTTPS) to three isolated Go services (api, meeting, realtime) on an AWS EC2 Ubuntu VPS.",
        "api and meeting share PostgreSQL 16 (pgx/v5) for users, rotating sessions, meetings, join requests, invitations, and webhook deduplication; meeting and realtime coordinate through Redis 7 (go-redis/v9 + gorilla/websocket); media connects directly to LiveKit Cloud SFU; CI/CD builds via GitHub Actions and GHCR over SSH.",
      ],
      specs: [
        ["Frontend (Vercel)", "React 19 + Vite + LiveKit SDK"],
        ["Go Services (EC2)", "api + meeting + realtime"],
        ["Data & Edge", "PostgreSQL 16 + Redis 7 + Nginx"],
      ],
      stackDetails: [
        ["Languages", "Go, JavaScript (JSX), SQL, HTML, CSS"],
        ["Backend & Data", "pgx/v5, go-redis/v9, gorilla/websocket, GHCR"],
        [
          "Auth & Cookies",
          "Kael OIDC PKCE, __Host-access_token, __Secure-refresh_token",
        ],
        [
          "Integrations",
          "LiveKit Cloud SFU & Webhooks, RFC 5322/5545 SMTP, GCal links",
        ],
      ],
    },
    decisions: [
      "Using PostgreSQL optimistic locking (rotation_counter) with a 10-second grace window lets concurrent tab refreshes succeed cleanly while reuse outside the window revokes the entire session family.",
      "In realtime, routing WebSocket control close frames through a single writePump goroutine with a WaitGroup-backed SIGTERM drain fixed concurrent write races during SSH deploys; lazy-loading the room workspace deferred the 646 KB LiveKit SDK chunk and cut initial JS from 1.28 MB to 509 KB (165 KB gzipped).",
    ],
    product: [
      "Launched to production on December 29, 2026 (started November 3, 2026) at kizuna.devclubxnst.com with open-source Go & React codebase at github.com/skxm03/Kizuna.",
      "End-to-end internal testing completed across Kael OIDC sign-in, scheduled .ics invites, LiveKit video/screen sharing, host approval lobbies, and real-time chat.",
    ],
    results: [
      "Measured Vite production build reduced initial JS bundle from 1.28 MB to 509 KB (165 KB gzipped); repository ships a k6 HTTP + WebSocket load suite (tests/load/meeting-load.js) targeting 10, 25, and 40 concurrent room participants plus cross-service recovery suites (tests/reliability/).",
      "As of Dec 30, 2026 (1 contributor, 22 commits), formal production VPS latency benchmarks, user-pilot time-savings metrics, and public analytics tracking have not been collected yet.",
    ],
    future: [
      "Near-term: upgrade local Markdown notes to real-time collaborative multi-user editing synced across participants, and expose Prometheus /metrics + Grafana dashboards/alerts across api, meeting, and realtime.",
      "Long-term: introduce opt-in GenAI in-room meeting agents that transcribe discussions with host permission, draft structured Minutes of Meeting (decisions, owners, action items), and enable search across past meetings.",
    ],
    evidence: "https://github.com/skxm03/Kizuna",
    change: "RFC 5545 .ics SMTP invites & 10s rotation grace window",
  },
  Trace: {
    contributors: ["4bhiy23"],
    team: [
      {
        name: "Abhimanyu",
        contribution: "Creator & Full-stack Engineer · Batch 2029",
        github: "4bhiy23",
      },
    ],
    metrics: [
      ["6", "canvas formats"],
      ["3", "Turborepo packages"],
      ["Yjs", "CRDT + Hocuspocus"],
      ["IndexedDB", "offline draft cache"],
      ["RBAC", "server-enforced roles"],
      ["OpenAPI 3.1", "Swagger /api/docs"],
    ],
    context: [
      "Software engineers, students, and product teams constantly split technical planning across disconnected tools—Markdown specs in one app, database ERDs in another, and architecture or UML diagrams in generic whiteboards.",
      "Those diagrams quickly drift out of sync with the actual design, lack fine-grained team permissions, and are painful to co-edit in real time or share cleanly with stakeholders.",
    ],
    research: [
      "Building two-way synchronization between the Mermaid visual diagram renderer and the code editor proved challenging because Mermaid is designed for one-way text-to-diagram rendering.",
      "Mapping visual edits back to exact positions in the source code without breaking formatting or causing sync loops required custom offset-preserving parsing and targeted range updates.",
    ],
    objectives: {
      summary: [
        "Unify Markdown docs, interactive DBML schemas, Architecture diagrams, Flowcharts, and UML Class & Sequence diagrams inside structured workspaces and projects.",
        "Support live multi-user CRDT co-editing, offline-resilient IndexedDB caching, server-enforced workspace/project RBAC, and one-click public read-only sharing.",
      ],
      goals: [
        "Single shared contract layer (@trace/shared) preventing route, Zod, and RBAC drift",
        "Unified Yjs + Hocuspocus room model across 6 canvas formats with ephemeral DBML drag awareness",
        "Tactile ResizeObserver-driven SVG torn-paper notebook design system with full keyboard navigation",
      ],
    },
    solution: [
      "Users create workspaces, invite teammates via Resend email with owner, admin, explicit per-project editor grants, or viewer roles, and spin up independent canvases for six engineering formats.",
      "Each canvas runs in its own PostgreSQL-backed Yjs/Hocuspocus room with read-only viewer enforcement on the server, automatic IndexedDB offline recovery, and toggleable public read-only links for canvases or entire projects.",
    ],
    engineering: {
      summary: [
        "pnpm + Turborepo monorepo split into apps/web (Next.js 16 App Router, React 19, Tailwind CSS 4, TanStack Query, CodeMirror 6, @xyflow/react, Mermaid, @dbml/core, idb on Vercel), apps/server (Express 5 REST API + Hocuspocus WebSocket server, Drizzle ORM, Pino, Swagger UI Express on DevClub's VPS), and packages/shared (@trace/shared Zod schemas and RBAC helpers).",
        "Standard API calls proxy through Next.js (/api rewrite) to Express 5 RBAC middleware and PostgreSQL 16; live edits upgrade over /api/collaboration to Hocuspocus with session/access checks and IndexedDB offline reconciliation.",
      ],
      specs: [
        ["Frontend (Vercel)", "Next.js 16 + CodeMirror 6 + Flow"],
        ["Realtime Server", "Express 5 + Yjs + Hocuspocus"],
        ["Storage & Auth", "PostgreSQL 16 + Drizzle + Kael OIDC"],
      ],
      stackDetails: [
        ["Languages", "TypeScript, SQL"],
        [
          "Diagram & Editor",
          "CodeMirror 6, @xyflow/react, Mermaid, @dbml/core, idb",
        ],
        [
          "Backend & API",
          "Express 5, Drizzle ORM, Zod, Pino, OpenAPI 3.1 / Swagger",
        ],
        [
          "Integrations",
          "Kael OIDC (with backchannel logout), Resend Email API",
        ],
      ],
    },
    decisions: [
      "Sharing one Yjs/Hocuspocus room lifecycle across all six canvas formats—including ephemeral awareness for live DBML table drag previews before committing layout positions—avoided duplicating sync engines.",
      "Replacing brittle CSS raster filters with a ResizeObserver-driven SVG generator created deterministic deckled torn-paper masks and hand-inked strokes across UI controls in both light and dark modes.",
    ],
    product: [
      "Live MVP at trace.devclubxnst.com (started October 3, 2026) with six engineering canvas formats, interactive DBML dragging, email invitations, project archiving/restoration, and one-click public sharing.",
      "API contracts are auto-documented via OpenAPI 3.1 / Swagger UI at /api/openapi.json and /api/docs.",
    ],
    results: [
      "Ships unified CRDT synchronization, @trace/shared contract layer, custom torn-paper SVG engine, offline IndexedDB recovery, and server-enforced RBAC under devclub-nstru/Trace.",
      "Repository carries no public open-source license (private); controlled multi-instance chaos and latency benchmarks are not yet published.",
    ],
    future: [
      "Planned roadmap includes explicit append-only canvas version history (immutable snapshots on manual Save with Yjs owner/admin restore), canvas tags/nested subfolders, and PNG/SVG/Markdown/SQL export.",
      "Further milestones cover inline comments and review threads on diagram nodes or doc sections, plus a Redis pub/sub adapter for horizontal multi-instance Hocuspocus scaling.",
    ],
    evidence: "https://trace.devclubxnst.com",
    change: "Workspace keyboard navigation and UML picker",
    commit: "fde33c5c9cf07af59350e1eee01f83f0f9f91767",
  },
  synora: {
    contributors: ["khanakjain511"],
    team: [
      {
        name: "Khanak Jain",
        contribution: "Sole Contributor & Full-stack Developer · Batch 2029",
        github: "khanakjain511",
      },
    ],
    metrics: [
      ["In Dev", "local demo workflow"],
      ["2 apps", "Next.js + Express"],
      ["Port 4000", "API + Socket.IO"],
      ["PostgreSQL", "Drizzle ORM (5433)"],
      ["Zod", "payload validation"],
      ["Real-time", "team chat & alerts"],
    ],
    context: [
      "Finding suitable projects and compatible collaborators, coordinating join requests, and tracking open team positions and capacity are often fragmented across informal chats and spreadsheets.",
      "Builders and students looking to form project teams lack a unified workspace to showcase skills, filter opportunities, review applications, and communicate in real time.",
    ],
    research: [
      "Coordinating real-time team messaging, live workspace updates, and application notifications alongside relational team-capacity and join-request state in PostgreSQL required tightly aligned API and WebSocket lifecycles.",
      "Co-locating Express and Socket.IO on port 4000, validating payloads with Zod schemas, and persisting structured membership state via Drizzle ORM kept state consistent across live updates.",
    ],
    objectives: {
      summary: [
        "Centralize project and teammate discovery with search and filtering, structured project creation with open positions and capacity tracking, and owner join-request reviews.",
        "Keep direct and project-based team messaging plus application/message notifications together inside one modular workspace.",
      ],
      goals: [
        "Searchable project and builder discovery with skill, preferred-role, and portfolio profiles",
        "Structured position/status management, owner join-request review, and team capacity tracking",
        "Real-time direct and project team chat with Socket.IO workspace and application notifications",
      ],
    },
    solution: [
      "Users browse projects and teammate profiles using search and filters, maintain profiles with skills and social links, and create or edit projects with position and status controls.",
      "Project owners review incoming join requests, update team capacity, and collaborate with accepted members immediately through direct and project team channels over Socket.IO.",
    ],
    engineering: {
      summary: [
        "Modular pnpm monorepo on Node.js 24+ separating apps/web (Next.js interface, Tailwind CSS styles, reusable UI components on port 3000) from apps/api/src/platform (Express API, Zod schemas, Socket.IO events, workspace persistence on port 4000 via NEXT_PUBLIC_SOCKET_URL).",
        "PostgreSQL runs locally via Docker Compose on 127.0.0.1:5433 and is managed through Drizzle ORM.",
      ],
      specs: [
        ["Frontend (3000)", "Next.js + TypeScript + Tailwind"],
        ["Backend & WS (4000)", "Express + Zod + Socket.IO"],
        ["Database (5433)", "PostgreSQL + Drizzle ORM"],
      ],
      stackDetails: [
        ["Languages", "JavaScript, TypeScript, CSS, SQL"],
        [
          "Frameworks",
          "Next.js, Tailwind CSS, Express, Zod, Socket.IO, Drizzle ORM",
        ],
        ["Local Runtime", "Node.js 24+, pnpm monorepo, Docker Compose (5433)"],
        ["Pending Auth", "Local sample profile selector (OAuth/auth pending)"],
      ],
    },
    decisions: [
      "Co-locating Express and Socket.IO on port 4000 unified HTTP mutations with real-time broadcast emission and avoided local split-origin WebSocket configuration complexity during initial development.",
      "Shipping a local profile selector with sample profiles and projects enabled immediate end-to-end validation of team-formation and messaging workflows prior to production deployment.",
    ],
    product: [
      "In development since September 27, 2026 under devclub-nstru/synora, running locally as a demonstration workflow with sample profiles and projects.",
      "Full account authentication, OAuth, Cloudinary image uploads, and production deployment are not yet integrated.",
    ],
    results: [
      "Implements discovery search/filters, project position and capacity management, join request owner reviews, builder profiles, and Socket.IO direct/team chat + notifications locally.",
      "Not yet deployed publicly; user adoption, engagement, and production performance metrics are not yet applicable.",
    ],
    future: [
      "Planned work noted in the repository includes full account authentication replacing the local profile selector demonstration workflow.",
      "Subsequent milestones cover OAuth integration, Cloudinary image uploads, and production cloud deployment.",
    ],
    evidence: "https://github.com/devclub-nstru/synora",
    change: "Co-located Express + Socket.IO workspace & Drizzle persistence",
  },
  canvasflow: {
    contributors: ["thedittya471"],
    team: [
      {
        name: "Dittya Maity",
        contribution: "Creator & Full-stack Engineer · Batch 2029",
        github: "thedittya471",
        linkedin: "dittya-maity25150",
        portfolio: "https://dittya.dev/",
      },
    ],
    metrics: [
      ["112", "registered accounts"],
      ["1,036", "form responses"],
      ["5 processes", "Turborepo monorepo"],
      ["202 Async", "claim-token uploads"],
      ["/api/v1", "REST + signed webhooks"],
      ["Menti", "QR live polls & quizzes"],
    ],
    context: [
      "People who collect answers often—such as club leads, event organizers, and teachers—usually build forms as one long vertical list where conditional branching quickly becomes impossible to trace.",
      "The workflow is also split across separate tools for form creation, response analysis, and live audience polls, while single-owner accounts break team access when members leave.",
    ],
    research: [
      "Preventing duplicate submissions without dropping valid responses under double clicks, network retries, and simultaneous requests required idempotency keys alongside careful transaction design.",
      "Separating business rules into a framework-independent services package shared by the API and BullMQ worker—while isolating Menti WebSockets into its own service—kept the form API fast and stateless.",
    ],
    objectives: {
      summary: [
        "Make form logic visible on an open canvas alongside team RBAC workspaces, response charts, CSV/Google Sheets export, a developer REST/webhook API, and Menti QR live sessions.",
        "Guarantee reliability via permanent field IDs, optimistic editor conflict checks, idempotent submissions, and asynchronous background uploads.",
      ],
      goals: [
        "Canvas-first React Flow + outline builder with visual conditional branching rules",
        "202 claim-token async file uploads claimed atomically inside PostgreSQL answer transactions",
        "Graceful degradation when Redis is unavailable by falling back to PostgreSQL + in-process limits",
      ],
    },
    solution: [
      "Authors arrange questions visually on a canvas or outline, group them into pages with branching rules, publish short links (with optional account gates, close dates, and one-response limits), and analyze charts or sync Google Sheets.",
      "Team workspaces preserve shared access with activity logs, while Menti lets live event audiences scan a QR code to join polls, word clouds, and quizzes from their phones.",
    ],
    engineering: {
      summary: [
        "Turborepo + pnpm monorepo running five application processes in Docker containers on AWS EC2 behind Nginx: Web (Next.js 16, React 19, Tailwind CSS v4, Radix UI, React Flow, TanStack Query, React Hook Form, Recharts, Motion), API (Express 5 + tRPC 11 + Zod + /api/v1), Worker (BullMQ for Cloudinary uploads, cleanup, and Google Sheets sync), Menti (Express + Socket.io + Mongoose/MongoDB), and a Menti PPTX-to-slides worker.",
        "PostgreSQL (Drizzle ORM) stores users, workspaces, forms, and responses; Redis handles caching, rate limits, and BullMQ queues; CI runs typechecks, Vitest tests, Docker Hub pushes, and SSH deploys via GitHub Actions.",
      ],
      specs: [
        ["Web & Builder", "Next.js 16 + React Flow + tRPC 11"],
        ["API & Workers", "Express 5 + BullMQ + Redis"],
        ["Data & Live", "PostgreSQL + MongoDB + Socket.io"],
      ],
      stackDetails: [
        ["Languages", "TypeScript, JavaScript, SQL"],
        [
          "Libraries",
          "Radix UI, React Hook Form, Recharts, Motion, Winston, Vitest",
        ],
        ["Infra & Media", "Docker, Nginx, AWS EC2, Cloudinary, GitHub Actions"],
        [
          "Integrations",
          "Kael OIDC, Google Sheets API, SMTP, /api/v1 + Webhooks",
        ],
      ],
    },
    decisions: [
      "Returning a 202 claim token immediately on upload lets respondents submit without waiting on Cloudinary, while the PostgreSQL transaction claims files atomically and durably records Menti cleanup on account deletion so tasks survive Redis or worker failures.",
      "Version conflict checks stop two editors from silently overwriting each other, and permanent field IDs let authors reword live questions without invalidating earlier responses; if Redis goes down, form reads fall back to PostgreSQL and rate limits run in-process.",
    ],
    product: [
      "In production at canvasflow.devclubxnst.com (started June 19, launched September 10, 2026) serving students, clubs, teachers, and developers.",
      "Combines visual form mapping, branching rules, response analytics, team RBAC, /api/v1 webhooks, and Menti QR live presentations in one workspace.",
    ],
    results: [
      "Recorded 112 registered accounts between September 14 and December 30, 2026, and collected 1,036 form responses between September 16 and December 30, 2026.",
      "Repository carries no public open-source license (private); the trade-off of extra infrastructure (PostgreSQL, Redis, BullMQ worker, MongoDB Menti service) was chosen deliberately for reliability.",
    ],
    future: [
      "Planned unshipped features include custom form themes with custom colors and logos, plus a template gallery for creating forms from ready-made designs.",
      "Upcoming response tooling adds email alerts for new submissions and a triaged response inbox with statuses and tags.",
    ],
    evidence: "https://canvasflow.devclubxnst.com/",
    change: "Claim-token async uploads & idempotent form submissions",
  },
  "re-Streamline": {
    contributors: ["itzshikharofficial12"],
    team: [
      {
        name: "Shikhar Srivastava",
        contribution: "Creator & Primary Maintainer · Batch 2029",
        github: "itzshikharofficial12",
        linkedin: "itzshikhar12",
        portfolio: "https://shikhars-portfolio-six.vercel.app",
      },
    ],
    metrics: [
      ["6", "concurrent 720p30 streams"],
      ["300", "simulated HLS viewers"],
      ["320 ms", "p95 playlist latency"],
      ["355 ms", "p95 chat delivery"],
      ["40 PRs", "merged in repository"],
      ["16 users", "Dec 2026 launch"],
    ],
    context: [
      "Live streaming often requires complex software like OBS, intricate technical configurations, and multiple disconnected tools, creating barriers for creators who simply want to broadcast.",
      "Streamline brings browser-native broadcasting, channel management, scheduling, adaptive playback, chat moderation, and VOD recordings into one accessible ecosystem.",
    ],
    research: [
      "Maintaining accurate live stream status during network interruptions, browser crashes, and publisher disconnections failed when relying on client-side events alone, which could not distinguish brief dropouts from ended broadcasts.",
      "Implementing an API-based MediaMTX health synchronization mechanism polling active streams every 2 seconds with a 15-second reconnection grace period prevented premature stream termination.",
    ],
    objectives: {
      summary: [
        "Eliminate OBS setup friction with direct browser WebRTC/WHIP broadcasting while preserving RTMP ingest support.",
        "Deliver adaptive multi-bitrate HLS video with signed private playback, Redis Pub/Sub live chat, and automatic MinIO VOD archiving.",
      ],
      goals: [
        "Unified MediaMTX ingestion supporting browser WebRTC/WHIP and external RTMP",
        "Automated FFmpeg adaptive HLS transcoding served through Nginx with signed private URLs",
        "Background workers handling stream health, transcoding, recording uploads, analytics, and batched chat",
      ],
    },
    solution: [
      "Creators set up channels, configure schedules, and go live from the browser studio (or OBS); MediaMTX ingests the feed, FFmpeg encodes adaptive HLS tiers served over Nginx, and MinIO stores recordings and assets.",
      "A dedicated Socket.IO service manages live chat, presence, and notifications via Redis Pub/Sub alongside integrated creator moderation and analytics.",
    ],
    engineering: {
      summary: [
        "Modular service-oriented Turborepo + pnpm stack running in Docker Compose behind Caddy automatic HTTPS on Linux: Next.js 14 + React + TanStack Query + Radix UI + Video.js + HLS.js + LiveKit client, communicating with a Node.js 24 + Express.js API (Prisma ORM, Zod, JOSE, Argon2) backed by PostgreSQL 16 and Redis 7 (ioredis).",
        "MediaMTX handles WebRTC/WHIP and RTMP ingest, FFmpeg generates adaptive HLS variants for Nginx delivery, MinIO (S3-compatible) archives VODs, and Socket.IO + Redis Pub/Sub drive real-time chat and notifications.",
      ],
      specs: [
        ["Media Pipeline", "MediaMTX + FFmpeg + Nginx HLS"],
        ["App & Realtime", "Next.js 14 + Express + Socket.IO"],
        ["Storage & Edge", "PostgreSQL 16 + Redis 7 + MinIO + Caddy"],
      ],
      stackDetails: [
        ["Languages", "TypeScript, JavaScript, SQL"],
        [
          "Video & Realtime",
          "WebRTC/WHIP, RTMP, HLS.js, Video.js, LiveKit, ioredis",
        ],
        [
          "Security & Ops",
          "JOSE, Argon2, Signed HLS URLs, Docker Compose, Caddy",
        ],
        [
          "Integrations",
          "MediaMTX API, LiveKit Webhooks, S3/MinIO, SMTP, Sentry",
        ],
      ],
    },
    decisions: [
      "Polling MediaMTX health every 2 seconds with a 15-second reconnection grace window stabilized live broadcast status across temporary publisher drops and browser crashes.",
      "Batching chat persistence and running transcoding and MinIO recording uploads in background processes prevented real-time chat or VOD archival from saturating the main API.",
    ],
    product: [
      "MVP launched on December 28, 2026 (started September 6, 2026) at streamline.devclubxnst.com with public repo at devclub-nstru/re-Streamline.",
      "Watch the recorded demo video walkthrough below or inspect LOAD_TESTING.md in the repository.",
    ],
    results: [
      "Load tested Dec 13, 2026 (single MacBook, 8 GB Docker Desktop VM, FFmpeg/k6/Socket.IO): sustained 6 concurrent 720p30 RTMP streams, 300 simulated HLS viewers, and 200 chat users—9.1 GB delivered across 33,933 requests (~440 Mbps), 320 ms p95 playlist latency, 355 ms p95 chat delivery, 898/898 chat messages persisted, <10% CPU on API/Redis/PostgreSQL/realtime.",
      "As of Dec 30, 2026, production holds 16 registered users (1 creator, 16 sign-ups in 30 days), 1 live broadcast, and 2 replays; 40 merged PRs in public repo (currently no open-source license).",
    ],
    future: [
      "Security & Creator roadmap: two-factor authentication, trust & safety workflows, advanced camera layouts/scenes, starting-soon screens, and replay comments, clips, chapters, and thumbnail previews.",
      "Platform & Meetings roadmap: redesigned Explore/Browse discovery, TURN relay, end-to-end encryption, raise-hand controls, mobile QA, transparency reports, and data-retention automation.",
    ],
    evidence:
      "https://github.com/devclub-nstru/re-Streamline/blob/main/docs/development/LOAD_TESTING.md",
    change: "Recording and moderation screens",
    commit: "66c194d43ab55481ae58aa2af13ab060fad4b6fd",
  },
  cadence: {
    contributors: ["ABUDIYAAAA", "skxm03"],
    team: [
      {
        name: "Nimit Sharma",
        contribution: "Backend & UX · Batch 2029",
        github: "ABUDIYAAAA",
        linkedin: "nimit-sharma-004343273",
      },
      {
        name: "Saksham Saini",
        contribution: "Frontend & Backend · Batch 2029",
        github: "skxm03",
        linkedin: "saksham-saini-011b86310",
        portfolio: "https://github.com/skxm03",
      },
    ],
    metrics: [
      ["600", "reported fest users"],
      ["6 days", "Oct 25 – Oct 31 build"],
      ["Go + Next.js", "full-stack split"],
      ["PostgreSQL", "primary event store"],
      ["Redis", "VPS cache layer"],
      ["MVP", "V3 planned next"],
    ],
    context: [
      "College fests and student events typically spread operational tasks across disconnected forms and manual coordination.",
      "Cadence is tuned specifically toward college fests, helping club leads and event organizers manage fest operations in one centralized portal.",
    ],
    research: [
      "Scoping the MVP strictly around core fest CRUD workflows allowed the two-person team to build and ship from October 25 to October 31, 2026 in six days.",
      "Pairing Next.js with a GoLang backend and PostgreSQL + Redis on a VPS kept deployment lightweight for campus event peaks.",
    ],
    objectives: {
      summary: [
        "Manage all college fest operations in one place through intuitive online workflows.",
        "Deliver fast Create, Read, Update, and Delete fest management backed by Go, PostgreSQL, and Redis.",
      ],
      goals: [
        "Intuitive fest management portal tuned for college fests and student clubs",
        "Complete fest lifecycle CRUD workflows (Create, Read, Update, Delete)",
        "Containerized Next.js, GoLang, PostgreSQL, and Redis deployment on VPS",
      ],
    },
    solution: [
      "Organizers and club leads manage fest entries, schedules, and operational workflows from a single Next.js + Tailwind CSS web interface.",
      "Requests flow directly from the client through the GoLang API to PostgreSQL and Redis on the VPS.",
    ],
    engineering: {
      summary: [
        "Client -> API -> PostgreSQL architecture: a Next.js, TypeScript, and Tailwind CSS frontend communicates with a GoLang API backend.",
        "PostgreSQL stores persistent fest data alongside a Redis cache running inside Docker containers on a VPS with no external third-party API integrations.",
      ],
      specs: [
        ["Frontend", "Next.js + TypeScript + Tailwind"],
        ["Backend", "GoLang API"],
        ["Infra & DB", "PostgreSQL + Redis + Docker"],
      ],
      stackDetails: [
        ["Languages", "GoLang, TypeScript, SQL"],
        ["Frameworks", "Next.js, Tailwind CSS"],
        ["Database & Infra", "PostgreSQL and Redis on VPS (Docker)"],
        ["Integrations", "Standalone (no external integrations)"],
      ],
    },
    decisions: [
      "Keeping the architecture focused (Client -> Go API -> PostgreSQL + Redis) without external API dependencies enabled a 6-day ship timeline for October campus events.",
      "Focusing on core fest CRUD workflows left advanced multi-integration orchestration for the upcoming V3 release.",
    ],
    product: [
      "Live MVP deployed at cadence.devclubxnst.com with source hosted at github.com/ABUDIYAAAA/cadence.",
      "Built for college students, club leads, and event organizers to coordinate fest operations in one place.",
    ],
    results: [
      "Showcase entry reports 600 users and engagement tied to campus Hacktoberfest operations (0 stars, 2 contributors, 0 merged external PRs as of Dec 31, 2026).",
      "Repository carries no public open-source license (private); formal automated load benchmarks are not published.",
    ],
    future: [
      "V3 is planned on the roadmap to expand beyond core MVP fest CRUD workflows.",
      "Future iterations can introduce richer event workflows and reproducible performance benchmarks.",
    ],
    evidence: "https://cadence.devclubxnst.com",
    change: "Go API + PostgreSQL fest CRUD workflow",
  },
  Kompile: {
    contributors: ["sarthak-gupta229"],
    team: [
      {
        name: "Sarthak Gupta",
        contribution: "Creator & Maintainer · Batch 2029",
        github: "sarthak-gupta229",
        linkedin: "sarthak-gupta-58b7793b9",
        portfolio: "https://www.sarthak229.me",
      },
    ],
    metrics: [
      ["27", "registered users"],
      ["470 ms", "p95 backend latency"],
      ["100%", "160-req benchmark pass"],
      ["73 PRs", "3 contributors · MIT"],
      ["56%", "leaderboard active"],
      ["4 platforms", "LC · CF · GFG · GitHub"],
    ],
    context: [
      "Students and aspiring software engineers struggle to manage coding preparation across multiple platforms—progress, practice questions, contest schedules, and achievements stay scattered across LeetCode, Codeforces, GeeksforGeeks, and GitHub.",
      "Without a structured approach to interview preparation or a central place to showcase their coding journey, staying consistent and spotting weak areas is hard.",
    ],
    research: [
      "Early builds suffered slow server response times caused by inefficient MongoDB queries, repeated external platform API calls, and frequent data synchronization.",
      "Optimizing MongoDB queries and indexing, introducing Redis caching for frequently accessed data, offloading syncs to BullMQ, and enforcing rate limits resolved server responsiveness bottlenecks.",
    ],
    objectives: {
      summary: [
        "Centralize coding profiles, structured DSA practice sheets, company-specific interview questions, contest calendars, collaborative coding rooms, and leaderboards.",
        "Keep cross-platform stats fresh and dashboards fast despite external rate limits and latency.",
      ],
      goals: [
        "Unified profile aggregation across LeetCode, GitHub, Codeforces, GeeksforGeeks, and CLIST",
        "Topic-wise DSA sheets, company interview prep, daily goals, coding rooms, and global rankings",
        "Indexed MongoDB persistence paired with Redis caching, rate limiting, and BullMQ background jobs",
      ],
    },
    solution: [
      "Users sign in with Google OAuth, link their coding handles to sync stats automatically into a unified public profile, follow structured DSA sheets and daily goals, practice company-specific questions, and compete in coding rooms and leaderboards.",
      "Upcoming contests sync via the CLIST API while Resend powers transactional email notifications.",
    ],
    engineering: {
      summary: [
        "Three-tier architecture with a React.js, JavaScript, Vite, Tailwind CSS, Shadcn UI, Framer Motion, and React Hot Toast frontend hosted on Vercel, communicating over REST APIs with a Node.js/Express backend on Render.",
        "MongoDB + Mongoose store user profiles, coding statistics, and practice progress; JWT handles auth; Redis caches hot data; BullMQ + Node-cron run scheduled updates and automatic retries; Docker containerizes deployment.",
      ],
      specs: [
        ["Frontend (Vercel)", "React + Vite + Shadcn UI"],
        ["Backend (Render)", "Node.js + Express + BullMQ"],
        ["Data & Cache", "MongoDB + Mongoose + Redis"],
      ],
      stackDetails: [
        ["Languages", "JavaScript"],
        [
          "Libraries",
          "React, Express, Tailwind CSS, Cheerio, Node-cron, Framer Motion",
        ],
        ["APIs", "LeetCode & GitHub GraphQL, Codeforces, GeeksforGeeks, CLIST"],
        ["Auth & Mail", "Google OAuth, JWT, Resend Email API, Docker"],
      ],
    },
    decisions: [
      "Moving external GraphQL/REST platform aggregation (LeetCode, GitHub, Codeforces, GeeksforGeeks) into BullMQ background queues with automatic retries decoupled user page speed from third-party API latency.",
      "Combining MongoDB indexing with Redis caching and endpoint rate limiting kept Render p95 latency bounded under concurrent requests.",
    ],
    product: [
      "Completed and live at www.kompile.tech (started May 1, launched December 1, 2026) under the MIT open-source license.",
      "Watch the walkthrough demo video below covering unified profiles, DSA sheets, coding rooms, contest tracking, and leaderboards.",
    ],
    results: [
      "Verified MongoDB records as of Dec 30, 2026: 27 registered users (12 new in Dec), 15/27 (56%) on the global leaderboard, 6 synced coding profiles, and 76 question completions by 3 solvers in Dec; production benchmark recorded 470 ms p95 latency at 4 concurrent requests (100% across 160 requests).",
      "MIT open-source repository has 3+ GitHub stars, 3 contributors, and 73 pull requests; codebase is also adopted by the Learner Career Council of Newton School of Technology for their DSA platform.",
    ],
    future: [
      "Future development focuses on AI-powered practice recommendations, mock interviews, and personalized learning roadmaps.",
      "Upcoming releases also add automated contest reminders and support for additional coding platforms.",
    ],
    evidence: "https://github.com/sarthak-gupta229/Kompile",
    change: "MongoDB indexing, Redis caching & BullMQ background sync",
  },
} satisfies Record<string, CaseStudy>;
