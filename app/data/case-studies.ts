type CaseStudy = {
  contributors: string[];
  metrics: [string, string][];
  context: string | readonly [string, string];
  research: string | readonly [string, string];
  objectives:
    | string
    | {
        summary: readonly [string, string];
        goals: readonly string[];
      };
  solution: string | readonly [string, string];
  engineering:
    | string
    | {
        summary: readonly [string, string];
        specs: readonly [string, string][];
      };
  decisions: string | readonly [string, string];
  product: string | readonly [string, string];
  results: string | readonly [string, string];
  future: string | readonly [string, string];
  change: string;
  commit: string;
};

export const studies = {
  component_library: {
    contributors: ["Heyykrishnna", "PiyushY111", "thedittya471", "4bhiy23"],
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
    },
    decisions: [
      "A carousel driven exclusively by pointer coordinates excludes screen-reader users, switch devices, and phone browsers. Instead of building separate mobile and desktop components, Meet Team binds pointer drag velocity, discrete arrow/Enter selection, and reduced-motion instant settles to a single state index.",
      "Separating shader and heavy animation dependencies per registry manifest also prevents importing GSAP or WebGL code into bundle paths that only install lightweight primitives.",
    ],
    product: [
      "Open a gallery showcase item, tweak live props in the studio inspector, and diff the live DOM behavior directly beside its underlying source code.",
      "The embedded interactive demo below mirrors the studio pattern locally, demonstrating instant optimistic feedback and calm transition settles without mutating remote state.",
    ],
    results: [
      "The studio documents 18 distinct component categories spanning navigation rails, bento grids, magnetic actions, text reveals, and WebGL backgrounds, alongside CLI and registry install commands.",
      "Meet Team documents full pointer, touch, and keyboard parity with explicit reduced-motion fallbacks. Aggregate external install telemetry and bundle-size savings across downstream repos remain uncollected.",
    ],
    future: [
      "A component copy is only reliable when it compiles cleanly inside diverse starter templates with different path aliases and React versions.",
      "Planned validation runs an automated CLI smoke test that scaffolds each registry entry into a blank Next.js + Tailwind v4 starter and executes Playwright focus, drag, and reduced-motion assertions.",
    ],
    change: "Meet Team carousel and accessibility controls",
    commit: "acaa0b37b179d3492da9d3a844756cd2707d9d5c",
  },
  Async_node: {
    contributors: ["amaan1114", "khanakjain511", "akshay26-ui", "harshilv17"],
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
    change: "Workflow documentation revision",
    commit: "fb93f196e2996477e8109de0de9d2e27b7dc8e5d",
  },
  Trace: {
    contributors: ["4bhiy23", "sarthak-gupta229"],
    metrics: [
      ["6", "canvas formats"],
      ["30 s", "access recheck"],
      ["2 s", "max save debounce"],
      ["Yjs", "CRDT merge engine"],
      ["IndexedDB", "offline draft cache"],
      ["PostgreSQL", "canonical snapshots"],
    ],
    context: [
      "Architecture diagrams drift behind reality the moment they live inside a separate drawing tool from API notes and RFC specs. Editing becomes even fragiler during unstable hostel Wi-Fi or when collaborator permissions change mid-session.",
      "Engineering teams need a workspace where Markdown prose and technical diagrams co-evolve in one document model without dropping edits on disconnect.",
    ],
    research: [
      "Studying Trace's persistence design reveals three cleanly layered copies of user state: the live Yjs document room for sub-second cursor collaboration, per-account IndexedDB storage for offline survival, and PostgreSQL revision rows for durable snapshots.",
      "Keeping the local browser draft isolated by both account ID and canvas ID prevents leaked content when users switch GitHub profiles on shared lab machines.",
    ],
    objectives: {
      summary: [
        "Co-locate technical Markdown specifications with live Mermaid, UML, flowchart, and database schema canvases inside one unified workspace.",
        "Guarantee zero lost keystrokes across sudden network drops while strictly enforcing server-side role revocation on active WebSocket sessions.",
      ],
      goals: [
        "Multi-format CodeMirror 6 + Mermaid editing backed by conflict-free CRDT merges",
        "Automatic offline local draft caching keyed cleanly by user and canvas",
        "Periodic session permission validation with explicit side-by-side divergence recovery",
      ],
    },
    solution: [
      "Organize workspaces hierarchically into projects and individual canvases, pairing prose sections beside diagram panes backed by shared Yjs documents.",
      "When connectivity drops, edits queue safely in IndexedDB; upon reconnection, non-conflicting deltas merge automatically while incompatible revision divergences present an explicit resolution view.",
    ],
    engineering: {
      summary: [
        "CodeMirror 6 drives syntax-highlighted Markdown and five diagram DSLs inside Next.js, synchronized over Hocuspocus WebSocket servers speaking the Yjs CRDT protocol.",
        "Server handlers batch persisted state transitions up to a 2-second debounce ceiling before writing canonical binary updates and searchable revision snapshots into PostgreSQL.",
      ],
      specs: [
        ["Editor", "CodeMirror 6 + Mermaid"],
        ["Realtime Sync", "Yjs + Hocuspocus CRDT"],
        ["Durability", "IndexedDB + PostgreSQL"],
      ],
    },
    decisions: [
      "WebSocket tokens validated only at handshake leave a revoked editor connected indefinitely until the tab refreshes. Trace polls access permissions every 30 seconds on active rooms and drops unauthorized writers cleanly.",
      "When long offline edits conflict structurally with server revisions, forcing a blind silent overwrite risks deleting work; surfacing a manual diff comparison lets authors preserve the exact diagram intent.",
    ],
    product: [
      "Draft an API endpoint specification in Markdown on the left pane while re-ordering calls inside a live Mermaid sequence diagram beside it.",
      "Opening the same canvas across two sessions shows presence cursors, instant keystroke propagation, and keyboard-accessible UML shape selection.",
    ],
    results: [
      "All six canvas formats share a single unified CRDT synchronization layer and bounded 2-second persistence debounce across client and server.",
      "Keyboard navigation improvements shipped cleanly alongside the UML picker. Controlled packet-loss partition benchmarks and p99 merge times across large 50-editor rooms are not yet published.",
    ],
    future: [
      "Offline conflict recovery needs repeatable chaos validation under asymmetric reconnect timing.",
      "Upcoming verification scripts simulate two editors diverging offline on overlapping UML nodes, reconnecting in reverse order, and asserting bit-identical CRDT convergence.",
    ],
    change: "Workspace keyboard navigation and UML picker",
    commit: "fde33c5c9cf07af59350e1eee01f83f0f9f91767",
  },
  "re-Streamline": {
    contributors: ["itzshikharofficial12"],
    metrics: [
      ["6", "concurrent streams"],
      ["300", "HLS viewers"],
      ["200", "chat users"],
      ["3 tiers", "720p / 480p / 360p"],
      ["WebRTC + RTMP", "dual ingest"],
      ["S3 / MinIO", "VOD replay store"],
    ],
    context: [
      "Campus workshops and hackathons often need spontaneous live broadcasting directly from a laptop browser alongside high-bitrate OBS setups, without forcing attendees into third-party accounts.",
      "Delivering stable playback across crowded hostel networks requires adaptive bitrates, low-latency live chat, and immediate replay archival once the session finishes.",
    ],
    research: [
      "Reviewing the media pipeline highlighted two distinct ingestion shapes: low-latency WHIP/WebRTC directly from browser `getUserMedia` capture and traditional RTMP streams pushed by OBS Studio.",
      "Normalizing both ingest protocols inside MediaMTX before transcoding prevents maintaining duplicate segmenters, auth webhooks, or player logic downstream.",
    ],
    objectives: {
      summary: [
        "Eliminate native broadcaster install friction for quick demos while preserving full RTMP encoder support for studio campus events.",
        "Deliver adaptive multi-bitrate HLS video with integrated real-time moderation and automatic VOD replay retention.",
      ],
      goals: [
        "Single MediaMTX ingest gateway unifying browser WebRTC and OBS RTMP feeds",
        "Automated FFmpeg transcoding ladder (720p, 480p, 360p) served via nginx HLS",
        "Decoupled WebSocket chat and moderator controls alongside S3/MinIO replay storage",
      ],
    },
    solution: [
      "StreamLine terminates both browser WebRTC and RTMP ingest through MediaMTX, feeds live tracks into FFmpeg adaptive ladders, and publishes HLS manifests through an nginx origin edge.",
      "Once a stream concludes, segmented recordings flush to MinIO or S3 object storage for instant replay playback while creator studios retain full chat transcripts.",
    ],
    engineering: {
      summary: [
        "MediaMTX orchestrates protocol translation and stream health hooks; FFmpeg workers generate synchronized 720p, 480p, and 360p HLS variant playlists without stalling keyframe boundaries.",
        "Video distribution runs independently from the chat service so spikes in live message volume or moderator timeouts never interrupt chunk delivery.",
      ],
      specs: [
        ["Media Ingest", "MediaMTX (WebRTC / RTMP)"],
        ["Transcoding", "FFmpeg 720p/480p/360p HLS"],
        ["Chat & VOD", "WebSockets + MinIO / S3"],
      ],
    },
    decisions: [
      "Transcoding three bitrate renditions demands noticeable CPU headroom on single-node deployments, yet prevents viewers on congested cellular links from stalling endlessly on 720p source streams.",
      "Housing moderation controls and recording management inside the same creator dashboard keeps single-person event hosts from juggling multiple admin tabs mid-talk.",
    ],
    product: [
      "A presenter enters the studio, selects camera and microphone (or copies an RTMP stream key into OBS), and goes live with real-time bitrate telemetry.",
      "Viewers switch seamlessly between adaptive video qualities, participate in moderated live chat, and revisit the completed recording automatically afterwards.",
    ],
    results: [
      "Pre-launch laptop load testing in the repository documented 6 simultaneous ingest streams serving 300 adaptive HLS viewers and 200 concurrent chat participants.",
      "These local load metrics validate pipeline wiring on commodity hardware rather than predicting multi-region CDN production scaling limits.",
    ],
    future: [
      "Observing frame drops independently from WebSocket message queueing is critical before full campus-wide deployment.",
      "Roadmap milestones include dual-track screen-share compositing, time-synced replay chat playback, and automated clip extraction verified under identical stress tests.",
    ],
    change: "Recording and moderation screens",
    commit: "66c194d43ab55481ae58aa2af13ab060fad4b6fd",
  },
  rippleX: {
    contributors: ["RISHIK92", "vedpawar2254"],
    metrics: [
      ["5", "core primitives"],
      ["2", "read semantics"],
      ["0.0.10", "npm release"],
      ["Immer", "draft updates"],
      ["Async", "effect status"],
      ["0", "provider wrappers"],
    ],
    context: [
      "React component trees accumulate unnecessary Context providers and prop-drilled dispatch callbacks simply to synchronize a header indicator with a distant settings form.",
      "When those interactions trigger asynchronous fetches, UI code also ends up duplicating boilerplate flags for pending spinners, stale overwrites, and retryable error states.",
    ],
    research: [
      "Examining RippleX's reference examples reveals a dual communication pattern: atomic reactive signals (`ripple`) for fine-grained component subscriptions paired with a typed publish-subscribe event bus (`on`/`emit`) for decoupled coordination.",
      "Separating reactive `useRipple()` reads from non-subscribing `peek()` reads keeps side-effect callbacks from registering unwanted component re-renders.",
    ],
    objectives: {
      summary: [
        "Provide minimal, strictly typed reactive stores that work across distant React trees without wrapping root layouts in cascading Context Providers.",
        "Unify imperative event dispatching and declarative async loading/error tracking behind a compact 5-function surface.",
      ],
      goals: [
        "Tiny core API: ripple, useRipple, on, emit, and useRippleEffect",
        "Explicit separation between reactive subscription reads and non-tracking peek() snapshots",
        "First-class Immer immutable draft updates and built-in async status propagation",
      ],
    },
    solution: [
      "Initialize standalone domain signals with `ripple(initialValue)`, bind views selectively with `useRipple(signal)`, and coordinate cross-slice updates via typed `emit()` events.",
      "Use `useRippleEffect` to drive asynchronous requests with automatic loading transitions and clean error capture without manual `try/catch` React state boilerplate.",
    ],
    engineering: {
      summary: [
        "Each `ripple` container tracks fine-grained listener sets and notifies subscribed React hooks only when value identity transitions, supporting ergonomic mutable syntax via Immer drafts.",
        "Event handlers registered via `on()` read current snapshots via `.peek()` and coordinate multi-signal commits atomically.",
      ],
      specs: [
        ["Signals", "ripple() + useRipple()"],
        ["Event Bus", "Typed on() / emit()"],
        ["Async & State", "useRippleEffect + Immer"],
      ],
    },
    decisions: [
      "Implicit proxy tracking inside event callbacks can accidentally couple non-visual logging handlers to UI rerenders; enforcing explicit `.peek()` calls inside handlers keeps subscription graphs predictable.",
      "Integrating Immer before version 0.0.10 removed spread-operator boilerplate on nested objects without sacrificing structural sharing or TypeScript safety.",
    ],
    product: [
      "Trigger the delayed async counter example: the interactive button shifts immediately into a pending disabled state while sibling subscribed counters synchronize once the promise resolves.",
      "Event emissions decouple UI controls cleanly from business handlers while keeping TypeScript payload signatures verified across callers.",
    ],
    results: [
      "Documentation covers all five public primitives, asynchronous effect flows, and Immer draft updates tested up to v0.0.10.",
      "Examples validate functional synchronization across multiple components, while quantitative render-count benchmarks against Context/Zustand are not yet recorded.",
    ],
    future: [
      "Fine-grained signal stores live or die by isolation when unrelated keys churn rapidly.",
      "Next validation suites add synthetic React Profiler render benchmarks comparing selective signal updates against broad store selectors alongside SSR hydration checks.",
    ],
    change: "Immer support",
    commit: "b735d84da25c5382b38f3dfd0bd7773fae17fac8",
  },
  "DeskBuddy-Client": {
    contributors: ["3ncryptor", "vedpawar2254"],
    metrics: [
      ["2", "auth methods"],
      ["CSV", "bulk roster import"],
      ["QR", "live camera scan"],
      ["Multi-stage", "checkpoint routing"],
      ["Mobile-first", "unified scanner UI"],
      ["Email", "automated pass dispatch"],
    ],
    context: [
      "Coordinating campus orientation or coding contests involves two contrasting workflows: bulk-preparing hundreds of attendee QR passes on an organizer laptop, then validating them rapidly on volunteer phones at noisy entry gates.",
      "Cluttered navigation menus and fragmented mobile views previously slowed volunteers down every time a line formed at multiple registration stages.",
    ],
    research: [
      "Audit logs and commit history surfaced a core ergonomics bottleneck: desktop sidebars and nested hamburger drawers consumed nearly half the mobile viewport needed for stable QR framing.",
      "Separating pre-event CSV distribution screens cleanly from full-bleed stage check-in views keeps check-in volunteers focused solely on camera feedback.",
    ],
    objectives: {
      summary: [
        "Streamline end-to-end attendee check-in from CSV roster ingestion and email pass distribution to rapid multi-stage QR camera scanning.",
        "Make stage switching effortless on budget mobile browsers while guarding camera permission denials gracefully.",
      ],
      goals: [
        "Unified full-bleed mobile QR scanner layout free of chrome distractions",
        "Firebase authentication supporting Google Workspace and email credentials",
        "Clear separation between pre-event batch pass mailing and multi-stage gate validation",
      ],
    },
    solution: [
      "Organizers sign in, upload a verified student CSV to dispatch personalized QR codes via email, and assign volunteer checkpoints per session or meal stage.",
      "At the venue, volunteers open the active stage on their phone and receive instant decoded feedback against attendee status without navigating multi-step menus.",
    ],
    engineering: {
      summary: [
        "Built with React, TypeScript, and Vite for fast mobile bundle loads on campus Wi-Fi, using React Router to isolate admin distribution from scanner routes.",
        "Firebase Authentication handles identity and role sessions while the HTML5 QR scanning engine interfaces directly with device camera streams.",
      ],
      specs: [
        ["Frontend", "React + Vite + Router"],
        ["Identity", "Firebase (Google + Email)"],
        ["Scanning", "HTML5 QR Camera Stream"],
      ],
    },
    decisions: [
      "Early builds duplicated stage routes with mismatched mobile headers and hamburger navigation; consolidating all stage scanners into one unified chrome-free layout eliminated redundant code and maximized camera framing area.",
      "Deferring email pass generation to dedicated CSV batch screens avoids slowing down live gate scanners during peak check-in bursts.",
    ],
    product: [
      "Upload a test roster CSV to preview pass dispatch, then switch to any event checkpoint to scan QR credentials and observe instant duplicate or stage feedback.",
      "Permission-denial and unrecognized-code states surface actionable instructions cleanly instead of silently freezing the preview frame.",
    ],
    results: [
      "Supports end-to-end dual auth, bulk CSV import, stage-based QR verification, and the consolidated mobile scanner layout captured in repository history.",
      "Operational architecture and layout improvements are verified in source; live festival gate scan-per-minute metrics and offline queue telemetry are not published.",
    ],
    future: [
      "Campus auditorium basements frequently suffer intermittent connectivity right at check-in tables.",
      "Planned hardening adds IndexedDB offline pass caching with background sync reconciliation, haptic scan confirmations, and telemetry tracking time-to-first-scan.",
    ],
    change: "Unified mobile scanner layout",
    commit: "8cb6741af8c0d3175875ce247598eaacf7c683c4",
  },
  "DCODE-Smaple-Repo": {
    contributors: [
      "vedpawar2254",
      "kevish-dev",
      "AnuragChoubey-45",
      "Arpan-Kaur2006",
      "Kunal241207",
    ],
    metrics: [
      ["1", "shared README"],
      ["1", "profile per entry"],
      ["GitHub", "review workflow"],
    ],
    context:
      "A first-time contributor has to learn branches, diffs and review before they know a project’s code. Even a small bug can make it hard to tell whether the problem is Git or the implementation.",
    research:
      "The contributor list gives a newcomer a concrete example to compare against. The merge history also shows how a personal fork becomes a change in a shared repository.",
    objectives:
      "Give students a real contribution that can be reviewed without running an application. Keep the change small enough for someone else to inspect in one diff.",
    solution:
      "Invite each student to add a name and GitHub profile to the shared README and propose the edit from their fork.",
    engineering:
      "Markdown is the data format and Git records the change. A pull request places the proposed line next to its surrounding entries, and a merge adds it to the public list.",
    decisions:
      "Several people editing the same list can touch the same lines. Keeping a patch to one entry makes a conflict easier to resolve. Duplicate links in the list also show why a reviewer should open the profile.",
    product:
      "A contributor finds the list, adds one entry and previews the rendered link. The pull request becomes a permanent record of the edit and review.",
    results:
      "Merged requests including #17 and #88 show contributions reaching the shared list. A name count would be misleading because the file contains repeated entries and inconsistent profile links.",
    future:
      "A small exercise can still teach careful review. A Markdown check for repeated URLs and mismatched handles would make feedback more useful to the next cohort.",
    change: "First contribution merged in PR #17",
    commit: "5aa8d3261523a38bccb070937ea1f315388f4fc8",
  },
  YASML_experimental: {
    contributors: ["vedpawar2254", "KatalKavya96"],
    metrics: [
      ["7", "design goals"],
      ["1", "experimental core"],
      ["DevTools", "early prototype"],
    ],
    context:
      "A store with very little setup can make an update hard to trace. A more formal action model helps debugging but asks a developer to write more structure before the first interaction works.",
    research:
      "The proposal explicitly compares Zustand’s selective subscriptions with Redux’s action history. It also asks which responsibilities belong in the store when a request introduces caching and errors.",
    objectives:
      "Keep updates predictable, infer types from store definitions and let a view subscribe to only the value it needs. The proposal also calls for a framework-independent core.",
    solution:
      "Combine modular stores and named actions with a way to inspect transitions. The design extends that idea to middleware, server state and asynchronous work.",
    engineering:
      "The repository contains early core logic, an example and a basic developer-tools experiment. The README describes a broader design, including side effects and type inference, beyond what those commits establish.",
    decisions:
      "Fine-grained subscriptions make it harder to reconstruct a global sequence of changes. The proposal pairs selective reads with centralized tracing, and a commit records the first developer-tools implementation.",
    product:
      "The local counter illustrates the relationship between an action and its resulting state. It is a teaching example of the proposal. The original README directs further development to Repplix.",
    results:
      "Seven design goals are documented. The history shows a prototype and example, with no published benchmark or evidence that every proposed feature shipped.",
    future:
      "An inspector is only helpful if it tells a coherent story across stores. To evaluate a successor, replay a sequence of synchronous and asynchronous actions and compare the final states.",
    change: "Early developer-tools implementation",
    commit: "a770cb02342d115676d3cdcd9a9c8ebcc1491687",
  },
  "Open-Source-Tracker-NST": {
    contributors: ["saiudayagiri", "Dreamstick9", "yats0x7", "shub-nova"],
    metrics: [
      ["15 min", "refresh schedule"],
      ["2", "GitHub activity types"],
      ["Valkey", "cluster storage"],
    ],
    context:
      "Counting every GitHub action equally makes a leaderboard easy to distort. Students need a clear explanation of which contributions count and why an entry may take time to appear.",
    research:
      "The project guide distinguishes raw issues and pull requests from qualifying merged changes. Its deployment notes explain a second concern. A ranking can look plausible even after the import job has stopped.",
    objectives:
      "Collect public activity within GitHub’s request limits and filter spam before ranking. Give administrators a way to handle exceptions while keeping the dashboard readable.",
    solution:
      "Import issues and pull requests, screen submissions, then rank students by eligible merged pull requests. Refresh the underlying data separately from page views.",
    engineering:
      "The GitHub Search API supplies records. The campus deployment stores data in Valkey through a REST proxy. A Kubernetes CronJob refreshes the data on a 15-minute schedule.",
    decisions:
      "The repository reports that scheduled GitHub Actions did not run reliably for this deployment. The team moved the trigger into the cluster. A separate homepage error led to rendering three pages on request.",
    product:
      "A student checks their position, inspects recent contributions and compares a merged change with the ranking criteria. Administrators can investigate activity that should be excluded.",
    results:
      "The deployment documents a 15-minute refresh interval. That is the job schedule, not a guarantee about when GitHub will index a pull request. The share of spam removed is unreported.",
    future:
      "Freshness and fairness need separate checks. A useful extension would show the last successful import and a reason for each excluded contribution.",
    change: "Homepage rendering fix after a cache change",
    commit: "2ab4fc5e125e3499cfce388bc2a43b3a9b287a4b",
  },
  "tekron-2.0-APK": {
    contributors: [
      "CodeMaverick-143",
      "QuickHarsh",
      "ganesh3367",
      "kartikktripathi",
    ],
    metrics: [
      ["3", "account roles"],
      ["QR", "gate validation"],
      ["2", "participant access states"],
    ],
    context:
      "A festival attendee needs their pass and directions before entry. An organizer needs to verify that pass and decide whether to grant access. Showing both people the same controls makes the gate harder to operate.",
    research:
      "The role guide distinguishes an invited attendee waiting for approval from an approved participant. That distinction explains why the map and pass must remain available before the main dashboard opens.",
    objectives:
      "Restrict entry to invited accounts, keep scanning available to staff and reveal the participant schedule once access is approved. Account for the end of the festival too.",
    solution:
      "Separate participant, admin and super-admin experiences. A participant presents a QR code. Staff scan it, check eligibility and approve access to festival information.",
    engineering:
      "The React Native client communicates with a Node.js and Express backend. Prisma models the PostgreSQL data. The app uses authenticated accounts to determine which screens to show.",
    decisions:
      "An approval gate that hides everything would also hide the pass needed to enter. Tekron keeps the pass and map visible beforehand. A later revision added a dedicated post-event page.",
    product:
      "Before approval a participant sees their QR pass and venue map. Once admitted, the dashboard shows assignments and alerts. Staff use their own scanner and announcement tools.",
    results:
      "The guide covers three roles and two participant access states. The conclusion page gives the app an explicit state after the festival. The repository supplies no verified gate throughput.",
    future:
      "An event application has a lifecycle beyond check-in. A follow-up rehearsal could test repeated scans, late approvals and what a participant sees after the last session.",
    change: "Post-event conclusion screen",
    commit: "9a6d6443c7389c57a0b6f19d2de3168e3911cb21",
  },
  "cluster-watch": {
    contributors: ["saiudayagiri"],
    metrics: [
      ["2", "campus guides"],
      ["6 digits", "sign-in code"],
      ["2 cores", "student reservation"],
    ],
    context:
      "Cluster-wide totals can show a busy machine without explaining whose workload is consuming capacity. Students also need a way to investigate their own containers without exposing another person’s details.",
    research:
      "The student guide separates the shared view from owner-specific history. A change to the refresh logic records what happened when live totals updated while someone was typing a compute request.",
    objectives:
      "Make CPU demand visible by owner, protect detailed workload information and let people finish a form while the dashboard refreshes.",
    solution:
      "Group resource use into one bucket per owner. Show live totals across buckets, then let a member open their own profile to inspect history, pods and compute options.",
    engineering:
      "An institutional email code signs a member in. The dashboard groups Kubernetes resources by owner. Where provisioning is enabled, a student namespace receives a quota that distinguishes reserved resources from limits.",
    decisions:
      "Rebuilding the member area every 30 seconds discarded typed requests and collapsed open sections. The fix skips unchanged content and defers automatic replacement during interaction.",
    product:
      "A member compares live CPU levels, checks their own workloads and opens a compute request. The rest of the dashboard can keep updating while they work.",
    results:
      "The documented student quota reserves two cores and 4 GiB, with limits of four cores and 8 GiB. These are allocation settings. The refresh fix addresses lost input, though no measured error reduction is available.",
    future:
      "A fresh dashboard should preserve work in progress. A regression test could leave a partially filled request open for several update cycles and verify the values, focus and scroll position.",
    change: "Preserve form input during live refreshes",
    commit: "8b661ded25d695f263fb780dd79261aae9fea9ea",
  },
  "open-source-dojo": {
    contributors: [
      "saiudayagiri",
      "ArushSingla",
      "GauravRajput99",
      "aashish-kumar0",
      "CreativeCD",
    ],
    metrics: [
      ["6", "guided quests"],
      ["1", "pull request per quest"],
      ["Python", "final bug fix"],
    ],
    context:
      "A first pull request combines Git commands, branch choices, file conventions and review feedback. A generic failed check gives a beginner little information about which step to revisit.",
    research:
      "The quest table introduces one skill at a time. The bot’s history also shows a common source of confusing feedback. A wrong target branch can make unrelated files appear in a submission.",
    objectives:
      "Keep the first exercise accessible without writing code. Build up to tests and issue resolution, and give each learner a correction they can apply to the same pull request.",
    solution:
      "Start with a name, a glossary entry and an SVG avatar. Then test existing behavior, add a function with its test and fix an assigned bug.",
    engineering:
      "Students work in a fork and sync against upstream. The bot checks the target branch, file paths and quest rules. Its status links to the feedback on the pull request.",
    decisions:
      "A wrong base branch used to trigger reports about files a learner never touched. The bot now reports the branch problem first and explains how to correct it before evaluating the rest.",
    product:
      "Follow the worked first quest, open a pull request and read the automated response. Correct the existing branch if needed. The final quest links a code fix and its test to an issue.",
    results:
      "The README links a merged example for each of the six quests, from #6 for the first contribution to #16 for the planted bug. These examples demonstrate the route, without establishing a cohort completion rate.",
    future:
      "Feedback works best when it identifies the first actionable mistake. A useful next measure would be the number of revisions between an initial failed check and a successful merge for each quest.",
    change: "Branch validation and linked bot feedback",
    commit: "8e224da570fdcce1ab5f9aa264c0e8bbd7f2acbc",
  },
} satisfies Record<string, CaseStudy>;
