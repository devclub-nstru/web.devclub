type CaseStudy = {
  contributors: string[];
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
  };
  decisions: readonly [string, string];
  product: readonly [string, string];
  results: readonly [string, string];
  future: readonly [string, string];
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
      ["1", "entry per contributor"],
      ["GitHub", "fork & PR flow"],
      ["Markdown", "zero setup cost"],
      ["PR #17+", "merged history"],
      ["0", "runtime prerequisites"],
    ],
    context: [
      "First-time student contributors trying open source often hit three simultaneous blockers before shipping one line: configuring local runtimes, understanding unfamiliar codebases, and learning Git branching etiquette.",
      "When a setup script fails, beginners cannot tell whether their Git branch is broken or the local environment is missing a tool.",
    ],
    research: [
      "Tracing early campus workshop merges showed that isolating Git mechanics (forking, branching, committing cleanly, and responding to PR reviews) from compiler tooling dramatically raises first-PR completion.",
      "Inspecting existing merged entries (#17, #88) also highlights real maintenance patterns like spotting repeated lines or broken GitHub handle links during review.",
    ],
    objectives: {
      summary: [
        "Provide an approachable, zero-setup repository where every student can open, review, and merge an authentic open source pull request safely.",
        "Teach clean single-line diffs, fork synchronization, and responsive review iteration without compiler barriers.",
      ],
      goals: [
        "Zero local build dependencies—editable directly via Git or GitHub workflow",
        "Strict one-contributor-per-diff discipline to keep merge conflicts localized",
        "Authentic maintainer review loop verifying handle links and formatting",
      ],
    },
    solution: [
      "Contributors fork the club repository, create a dedicated feature branch, append their name and verified GitHub profile link under the README roster, and submit a pull request.",
      "Maintainers inspect the rendered Markdown diff alongside profile URLs so learners experience every step of upstream collaboration.",
    ],
    engineering: {
      summary: [
        "Markdown tables and lists serve as a transparent structured dataset trackable directly through standard Git diffs and GitHub's preview renderer.",
        "Every merged entry preserves clean commit authorship and traceable PR history on main without external CI database overhead.",
      ],
      specs: [
        ["Data Format", "Structured Markdown"],
        ["VCS Workflow", "Fork -> Branch -> PR"],
        ["Verification", "Diff & Handle Review"],
      ],
    },
    decisions: [
      "Asking 100 students to append at the end of one file invites merge conflicts whenever multiple PRs open together; scoped single-line formatting makes resolving adjacent conflicts straightforward for newcomers.",
      "Spotting duplicate entries in historical merges proved why maintainers must click rendered profile links rather than approving diffs by formatting alone.",
    ],
    product: [
      "Locate the contributor roster section in the repository README, inspect how surrounding links are formatted, and preview your entry before committing.",
      "Each merged pull request remains visible in GitHub history as a concrete, shareable first open source milestone.",
    ],
    results: [
      "Merged pull requests spanning #17 through #88 demonstrate active cohort onboarding and public review history across student batches.",
      "Because duplicate entries exist in earlier cohorts, raw line counts would overstate unique contributors without deduplicating handles.",
    ],
    future: [
      "Automated hygiene checks keep large beginner repositories welcoming without slowing mentors down.",
      "Adding a lightweight GitHub Action to check duplicate URLs, mismatched handles, and trailing formatting will surface actionable self-fix hints on new PRs.",
    ],
    change: "First contribution merged in PR #17",
    commit: "5aa8d3261523a38bccb070937ea1f315388f4fc8",
  },
  YASML_experimental: {
    contributors: ["vedpawar2254", "KatalKavya96"],
    metrics: [
      ["7", "design goals"],
      ["1", "experimental core"],
      ["DevTools", "early trace UI"],
      ["Modular", "namespaced slices"],
      ["Strict TS", "inferred hooks"],
      ["Research", "pre-Repplix spike"],
    ],
    context: [
      "Minimal hook-based stores eliminate boilerplate quickly, yet make cross-slice state mutations hard to trace during complex bugs. Traditional action-heavy libraries aid time-travel debugging, yet demand verbose reducers for minor toggles.",
      "DevClub engineers initiated YASML as a clean design spike to explore whether concise React stores could still preserve Redux-caliber action inspection.",
    ],
    research: [
      "The proposal explicitly weighs Zustand's effortless selector hooks against Redux's structured action timeline, while investigating whether server cache synchronization belongs inside client stores or cleanly beside them.",
      "Prototyping the first DevTools bridge highlighted the tension between isolated per-slice subscriptions and reconstructing one canonical global event log.",
    ],
    objectives: {
      summary: [
        "Preserve strict TypeScript inference directly from store definitions with zero manual generic annotations across components.",
        "Support framework-agnostic store cores, selective component re-renders, modular namespaces, and inspectable action histories.",
      ],
      goals: [
        "Automatic TypeScript return-type inference for actions and selectors",
        "Namespaced store registry feeding one unified action timeline inspector",
        "Experimental async action lifecycle and middleware extension points",
      ],
    },
    solution: [
      "Pair declarative store slices with explicitly named action handlers registered through a central coordinator for developer-tools inspection.",
      "Direct ongoing production work toward Repplix while keeping YASML cleanly documented as an interactive architecture reference.",
    ],
    engineering: {
      summary: [
        "The codebase houses the initial TypeScript core slice container, a counter sandbox, and the foundational DevTools trace bridge.",
        "Extended goals around server caching, persistence adapters, and middleware chains remain architectural blueprints documented in the README specification.",
      ],
      specs: [
        ["Core Engine", "TypeScript Store Core"],
        ["Debugging", "Action DevTools Bridge"],
        ["Status", "Experimental Spike"],
      ],
    },
    decisions: [
      "Allowing components to subscribe directly to leaf slices optimizes render performance, yet scatters mutation history unless actions register through one shared dispatcher.",
      "Recording the early DevTools commit preserved concrete trace experiments even after active productization pivoted into Repplix.",
    ],
    product: [
      "Test the embedded counter below to trace how an action click advances store state predictably and updates serialized JSON state in real time.",
      "Treat repository modules as architectural R&D illustrating scoped design exploration before committing to downstream library APIs.",
    ],
    results: [
      "Seven explicit architectural goals, core prototypes, and initial DevTools hooks are preserved cleanly in repository history.",
      "The README transparently directs active contributors toward Repplix, without claiming unfinished middleware features shipped here.",
    ],
    future: [
      "Action timelines only prove valuable when async and sync transitions interleave deterministically under inspection.",
      "Evaluating successor engines requires replaying interleaved optimistic mutations and asserting state snapshot equivalence against the central log.",
    ],
    change: "Early developer-tools implementation",
    commit: "a770cb02342d115676d3cdcd9a9c8ebcc1491687",
  },
  "Open-Source-Tracker-NST": {
    contributors: ["saiudayagiri", "Dreamstick9", "yats0x7", "shub-nova"],
    metrics: [
      ["15 min", "CronJob sync"],
      ["2", "PR & issue feeds"],
      ["Valkey", "REST-backed store"],
      ["k8s", "in-cluster worker"],
      ["Anti-spam", "PR quality rules"],
      ["Admin UI", "manual overrides"],
    ],
    context: [
      "Counting raw GitHub commit counts or trivial README edits turns an open source leaderboard into noise within days. Students need transparent rules explaining what qualifies and why fresh merges sometimes lag.",
      "Operational reliability matters just as much: a campus dashboard looks healthy at first glance even days after its background scraper silently stalls.",
    ],
    research: [
      "Comparing GitHub Search API collection against cluster deployment notes surfaced two hidden pitfalls: scheduled GitHub Actions workflows drifted heavily on free tiers, and homepage SSR caching could go stale silently.",
      "Moving sync execution into a dedicated Kubernetes CronJob backed by Valkey separated scraping limits cleanly from user page latency.",
    ],
    objectives: {
      summary: [
        "Aggregate campus pull requests and issues transparently while staying well within public GitHub Search API rate quotas.",
        "Exclude spam or duplicate PRs automatically before ranking contributors, with clear administrative override tools.",
      ],
      goals: [
        "Reliable 15-minute Kubernetes CronJob ingestion decoupled from GitHub Actions jitter",
        "Qualification rules distinguishing meaningful merged PRs from spam noise",
        "Persistent Valkey storage accessed cleanly across web and admin views",
      ],
    },
    solution: [
      "Ingest GitHub activity periodically in a cluster worker, score eligible merged pull requests against quality filters, and write ranked standings into Valkey.",
      "Render public leaderboards directly from cached standings while exposing admin endpoints to exclude invalid entries.",
    ],
    engineering: {
      summary: [
        "Backend collectors query GitHub Search API endpoints under controlled intervals and persist normalized records inside Valkey via a REST proxy.",
        "Cluster CronJobs refresh datasets every 15 minutes independently of web SSR traffic, while homepage rendering fetches across multiple coordinated slices cleanly.",
      ],
      specs: [
        ["Data Source", "GitHub Search API"],
        ["Scheduling", "Kubernetes 15m CronJob"],
        ["State Store", "Valkey + REST Proxy"],
      ],
    },
    decisions: [
      "GitHub Actions cron triggers frequently delayed or skipped execution windows; migrating collection onto an internal Kubernetes CronJob restored deterministic 15-minute sync cycles.",
      "Investigating a stale homepage regression also led to explicit server-side rendering across three primary views whenever cache assumptions changed.",
    ],
    product: [
      "Contributors filter standings, inspect which merged pull requests earned points, and audit issue vs PR breakdowns side by side.",
      "Administrators review flagged submissions cleanly and adjust exclusions without editing database rows manually.",
    ],
    results: [
      "Production campus manifests document active 15-minute Kubernetes CronJob cadence and live Valkey leaderboard storage.",
      "This interval measures scheduled job cadence rather than GitHub search indexing latency; aggregate spam-rejection counts remain internal.",
    ],
    future: [
      "Students trust leaderboards most when data freshness and exclusion rationale are directly inspectable on screen.",
      "Planned telemetry exposes the exact last-synced timestamp in the header alongside per-PR exclusion badges explaining why an item was skipped.",
    ],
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
      ["QR", "instant gate scan"],
      ["2", "admission states"],
      ["React Native", "iOS & Android APK"],
      ["Prisma", "PostgreSQL models"],
      ["Post-event", "wrap-up mode"],
    ],
    context: [
      "During a college tech fest welcoming hundreds of attendees simultaneously, gate volunteers need fast, unambiguous pass scanning while students waiting in line need offline-ready QR passes and venue maps.",
      "Exposing organizer controls to attendees or locking pre-arrival schedules behind approval gates slows down registration desks across the campus.",
    ],
    research: [
      "Reviewing role guides clarified two distinct attendee phases: invited users holding a QR pass prior to check-in vs admitted participants unlocked into event rooms.",
      "Designing explicitly around those states prevented hiding the campus map and QR ticket at the exact moment a student reaches the main gate.",
    ],
    objectives: {
      summary: [
        "Deliver role-tailored mobile experiences cleanly separated across participants, gate admins, and festival super-admins.",
        "Support full festival lifecycles—from pre-arrival QR readiness and instant entry validation to live schedules and post-event closure.",
      ],
      goals: [
        "Role-guarded Express API controllers separating participant reads from admin mutations",
        "Pre-approval pass & campus map availability to avoid gate check-in deadlocks",
        "Dedicated post-event wrap-up view replacing stale schedules once events conclude",
      ],
    },
    solution: [
      "Invited attendees sign into React Native to access their digital QR entry pass and campus map immediately before arriving.",
      "Admins scan the ticket at the gate, flip the participant admission state inside PostgreSQL via Prisma, and unlock personalized session schedules and real-time announcements.",
    ],
    engineering: {
      summary: [
        "The cross-platform React Native client communicates with a Node.js and Express backend backed by PostgreSQL tables modeled through Prisma.",
        "Route guards inspect authenticated role tokens across three tiers so super-admin broadcasts, admin scanners, and attendee feeds remain isolated.",
      ],
      specs: [
        ["Mobile App", "React Native APK"],
        ["Backend API", "Node.js + Express"],
        ["Database", "PostgreSQL + Prisma"],
      ],
    },
    decisions: [
      "Locking the entire app until gate approval meant participants in line couldn't even pull up their QR ticket or find hall directions; separating the pass screen solved the circular dependency.",
      "Adding a formal post-event screen later ensured attendees reopening the app after the festival didn't see expired session timers.",
    ],
    product: [
      "Attendees show their crisp QR ticket at entry, switch seamlessly into personalized competition timings once scanned, and receive instant organizer alerts.",
      "Admins switch rapidly between continuous camera scanning and duplicate-scan warnings without dropping frame rates.",
    ],
    results: [
      "Documentation confirms coverage for three permission tiers, two admission lifecycle states, and the post-festival conclusion flow in production builds.",
      "Verified APK scanner flows and role routing shipped in source; peak scans-per-minute telemetry at physical venue gates is not published.",
    ],
    future: [
      "Multi-day festival apps face their hardest edge cases around late approvals, repeat scans, and connectivity drops at outdoor gates.",
      "Dry-run rehearsals can stress-test rapid duplicate QR scans, offline token caching, and graceful state transitions into post-event archives.",
    ],
    change: "Post-event conclusion screen",
    commit: "9a6d6443c7389c57a0b6f19d2de3168e3911cb21",
  },
  "cluster-watch": {
    contributors: ["saiudayagiri"],
    metrics: [
      ["2", "campus user guides"],
      ["6 digits", "email OTP login"],
      ["2 cores", "reserved per student"],
      ["4 cores", "burst CPU ceiling"],
      ["30 d", "SQLite rollups"],
      ["30 s", "live poll cadence"],
    ],
    context: [
      "Global cluster graphs can spike to 95% CPU without giving students any clue whose training script or misconfigured container is saturating shared campus hardware.",
      "At the same time, exposing granular pod logs across every user account compromises privacy and breaks clean workspace isolation.",
    ],
    research: [
      "Investigating the campus cluster guide highlighted a subtle UX failure alongside privacy boundaries: periodic 30-second DOM refreshes wiped out in-progress compute request inputs while users were mid-sentence.",
      "Preserving local interactive form state across background metric polls became just as critical as accurate Kubernetes resource attribution.",
    ],
    objectives: {
      summary: [
        "Visualize shared campus Kubernetes CPU consumption clearly by owner bucket while keeping individual container internals strictly scoped to signed-in owners.",
        "Store compact time-series samples locally so students can compare sudden spikes against longer 30-day usage trends without resetting open forms.",
      ],
      goals: [
        "Owner-grouped live CPU visibility with institutional 6-digit OTP access for deep pod views",
        "Dual-retention telemetry: 1-minute samples for 8 days plus 30-day hourly aggregates",
        "Non-destructive background UI polling preserving open accordions and form drafts",
      ],
    },
    solution: [
      "Authenticate members with 6-digit institutional email codes, display cluster-wide owner buckets on the shared overview, and unlock private namespace history, quota usage, and compute request forms per user.",
      "Record one lightweight SQLite bucket sample every minute alongside clean live UI updates every 30 seconds.",
    ],
    engineering: {
      summary: [
        "Cluster collectors aggregate Kubernetes node and namespace metrics by owner label, mapping provisioned student namespaces to clear 2-core / 4 GiB reservations and 4-core / 8 GiB burst limits.",
        "SQLite stores 1-minute bucket rollups for eight days and hourly history for thirty days, while frontend diffing pauses DOM replacement inside focused input controls.",
      ],
      specs: [
        ["Telemetry", "Kubernetes Metrics API"],
        ["Time Series", "SQLite (1m & 1h buckets)"],
        ["Auth & Quotas", "Email OTP + k8s Limits"],
      ],
    },
    decisions: [
      "Blindly replacing full HTML fragments every 30 seconds discarded half-typed compute request forms and collapsed open pod drawers; differential updates skip unchanged sections cleanly.",
      "Partitioning private pod inspection behind OTP sign-in preserves accountability on shared clusters without exposing neighboring users' env details.",
    ],
    product: [
      "Inspect public cluster CPU bars to spot busy periods, sign in to audit your own pod resource limits, and switch cleanly between 1-hour and 30-day time horizons.",
      "Submit or edit compute allocation requests uninterrupted while background telemetry continues streaming live.",
    ],
    results: [
      "Provisioned student namespaces enforce 2 reserved CPU cores / 4 GiB RAM with 4-core / 8 GiB ceilings, backed by dual-resolution SQLite retention.",
      "Commit history verifies the non-destructive refresh patch eliminating form wipes; field survey error counts before vs after the fix are unreported.",
    ],
    future: [
      "Resilient admin tools require automated checks verifying state survival across polling cycles.",
      "Next Playwright coverage fills partial compute forms across three live refresh ticks, asserting intact input values, cursor focus, and scroll offsets.",
    ],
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
      ["6", "progressive quests"],
      ["1", "PR per quest"],
      ["Python", "bug-fix capstone"],
      ["Auto-bot", "branch feedback"],
      ["Fork sync", "upstream workflow"],
      ["SVG + Tests", "multi-skill track"],
    ],
    context: [
      "Opening a meaningful pull request in a real software project combines Git branching, upstream syncing, test suites, naming conventions, and iterative review—too many hurdles to debug from a vague red CI X.",
      "Beginners frequently waste hours pushing extra commits onto wrong base branches while automated bots complain about unrelated upstream diffs.",
    ],
    research: [
      "Inspecting historical Dojo quest submissions exposed the top beginner pitfall: targeting an unintended base branch pulled dozens of unrelated repository files into a first PR.",
      "Validating branch targeting BEFORE inspecting quest file contents gives learners one clear, calm instruction instead of twenty false file errors.",
    ],
    objectives: {
      summary: [
        "Sequence open source mastery across six concrete, progressively technical pull requests from Markdown edits and SVGs up to typed Python implementations and bug fixes.",
        "Teach students to read automated review feedback and push follow-up fixes cleanly to the same active branch.",
      ],
      goals: [
        "Zero-ambiguity quest progression bridging non-code edits to Python unit testing",
        "Deterministic review bot validating branch bases before file rules",
        "Linked worked PR examples (#6 through #16) demonstrating clean diffs",
      ],
    },
    solution: [
      "Learners progress step-by-step: Quests 1–3 build Git fluency via contributor lists, glossary docs, and SVG avatars; Quests 4–6 introduce existing tests, typed Python functions, and real issue bug fixes.",
      "The grading bot evaluates each PR asynchronously, comments actionable remediation links directly in GitHub, and auto-merges compliant submissions.",
    ],
    engineering: {
      summary: [
        "An upstream repository coordinates quest directories while GitHub Actions trigger Python verification scripts against student forks and PR targets.",
        "Checks inspect base branch pointers, file allowlists, strict Python type signatures, docstrings, and pytest coverage per quest number.",
      ],
      specs: [
        ["Curriculum", "6 Guided Git Quests"],
        ["Automation", "GitHub Actions + Python"],
        ["Verification", "Branch + Pytest Rules"],
      ],
    },
    decisions: [
      "Running file-path validators against a mis-targeted PR flooded students with noisy diffs they never created; aborting early with an explicit branch-fix guide eliminated the confusion.",
      "Requiring students to update their existing PR instead of closing and reopening taught clean amend/commit iteration under real code review.",
    ],
    product: [
      "Compare Quest 1's naming checklist beside Quest 6's bug-fix issue workflow, fork the repository cleanly, and watch automated bot comments guide each iteration.",
      "Merging Quest 6 closes the assigned bug issue natively through PR commit linkage.",
    ],
    results: [
      "Repository documentation links canonical merged pull requests for every quest stage (#6 through #16), proving full end-to-end bot automation.",
      "Worked PR examples confirm curriculum completeness; longitudinal pass-rate statistics across entire student cohorts are not tracked publicly.",
    ],
    future: [
      "Actionable automation turns first-time errors into quick, confident fixes rather than abandoned forks.",
      "Collecting anonymized revision counts between first failure and final merge per quest will pinpoint any remaining ambiguous bot instructions.",
    ],
    change: "Branch validation and linked bot feedback",
    commit: "8e224da570fdcce1ab5f9aa264c0e8bbd7f2acbc",
  },
} satisfies Record<string, CaseStudy>;
