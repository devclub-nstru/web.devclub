import type { Portrait } from "@/app/components/panels/member-avatar";
import type { Project } from "./projects";

export type PersonalProject = {
  name: string;
  summary: string;
  art: Project["art"];
  status: "Scoped" | "Concept" | "Partially built";
  stack: string;
  milestone: string;
  repo?: string;
  live?: string;
};
export const batches = ["2024-2028", "2025-2029"] as const;
export type Batch = (typeof batches)[number];

export type Member = {
  name: string;
  nickname: string;
  batch: Batch;
  role?: "Mavens" | "Associates";
  focus: string;
  avatar?: string;
  portrait: Portrait;
  github?: string;
  linkedin?: string;
  email?: string;
  overview: [string, string];
  projects: PersonalProject[];
};
export const members: readonly Member[] = [
  {
    name: "Nimit Sharma",
    nickname: "bacha",
    batch: "2025-2029",
    role: "Mavens",
    focus: "Distributed storage",
    avatar: "/members/nimit-sharma.png",
    portrait: {
      hair: "fringe",
      tone: "honey",
      accessory: "none",
      accent: "#e8e3d9",
      mustache: true,
      sleepy: true,
    },
    overview: [
      "Nimit works on what happens after a database says a write succeeded. If a server goes down a moment later, the next machine in charge still needs to have that data.",
      "Kario explores agreement across machines. Ferro approaches the problem through a Redis-compatible store, where even deciding what to evict changes how the system behaves under pressure.",
    ],
    projects: [
      {
        name: "Kario",
        summary:
          "A distributed key-value store that uses Raft to keep writes consistent across machines.",
        art: "layers",
        status: "Scoped",
        stack: "Go",
        milestone:
          "Demonstrate leader election, majority-committed writes and restart catch-up in a multi-node test cluster.",
      },
      {
        name: "Ferro",
        summary:
          "A Redis-compatible store with automatic expiry, persistence and failover.",
        art: "state",
        status: "Scoped",
        stack: "Go",
        milestone: "Demonstrate persistence recovery and primary failover.",
      },
    ],
  },
  {
    name: "Abhimanyu",
    nickname: "dotted",
    batch: "2025-2029",
    role: "Mavens",
    focus: "Real-time backends",
    avatar: "/members/abhimanyu.png",
    portrait: {
      hair: "waves",
      tone: "maple",
      accessory: "glasses",
      accent: "#df4b4b",
    },
    github: "4bhiy23",
    overview: [
      "Abhimanyu designs backends for moments when several things happen at once. A conversation might span two servers, or two buyers might reach for the last item in stock.",
      "Across chat, inventory and research tools, the interesting question is what a user sees when two parts of a system disagree. Tether is a good place to start.",
    ],
    projects: [
      {
        name: "Tether",
        summary:
          "A chat app that delivers messages even when the sender and recipient connect to different servers.",
        art: "flow",
        status: "Scoped",
        stack: "React · TypeScript · Node.js · Socket.IO",
        milestone:
          "Demonstrate cross-instance message delivery with an integration test covering the Redis Pub/Sub path.",
        repo: "Tether",
      },
      {
        name: "Order and Inventory Backend",
        summary:
          "Reserves scarce stock, releases abandoned carts and handles repeated payment notifications.",
        art: "scan",
        status: "Scoped",
        stack: "Node.js · TypeScript · Express.js · PostgreSQL",
        milestone:
          "Demonstrate concurrent stock reservation, abandoned-cart release and idempotent webhook handling.",
      },
      {
        name: "Hybrid Search RAG",
        summary:
          "Searches academic papers by both exact terms and meaning to answer research questions.",
        art: "monitor",
        status: "Scoped",
        stack:
          "OpenSearch or PostgreSQL full-text search · a vector database · Redis · LLMs",
        milestone:
          "Demonstrate an end-to-end hybrid retrieval flow with query rewriting, reranking and caching.",
      },
    ],
  },
  {
    name: "Sarthak Gupta",
    nickname: "retry bhai",
    batch: "2025-2029",
    role: "Mavens",
    focus: "Reliability",
    avatar: "/members/sarthak-gupta.png",
    portrait: {
      hair: "side",
      tone: "peach",
      accessory: "glasses",
      accent: "#292d38",
      mustache: true,
    },
    github: "sarthak-gupta229",
    linkedin: "sarthak-gupta-58b7793b9",
    email: "sggupta281@gmail.com",
    overview: [
      "Sarthak builds simulations that make failures easier to see. Feed a burst of requests into RateLab and the goal is to watch exactly where each algorithm draws the line.",
      "QueueLab takes the same approach to background jobs. Relay brings those lessons into a chat system where a dropped connection should never turn one message into two.",
    ],
    projects: [
      {
        name: "Relay",
        summary:
          "Keeps chat history and presence in sync across multiple servers and offline sessions.",
        art: "branch",
        status: "Scoped",
        stack: "Next.js · TypeScript · Tailwind CSS · Node.js",
        milestone:
          "Demonstrate cross-instance delivery, offline history and duplicate prevention across the three-instance topology.",
      },
      {
        name: "RateLab",
        summary:
          "Replays traffic bursts to compare five ways of limiting requests.",
        art: "chart",
        status: "Scoped",
        stack: "Next.js · TypeScript · Tailwind CSS · Node.js",
        milestone:
          "Compare all five algorithms under repeatable traffic patterns, including distributed mode.",
      },
      {
        name: "QueueLab",
        summary:
          "Simulates unreliable notification providers to show when jobs retry, recover or stop.",
        art: "layers",
        status: "Scoped",
        stack: "Next.js · TypeScript · Tailwind CSS · Node.js",
        milestone:
          "Demonstrate lease recovery, retry policy, dead-letter handling and live queue visibility.",
      },
    ],
  },
  {
    name: "Shikhar Srivastava",
    nickname: "pan masala",
    batch: "2025-2029",
    role: "Associates",
    focus: "Backend & ML",
    avatar: "/members/shikhar-srivastava.png",
    portrait: {
      hair: "fringe",
      tone: "honey",
      accessory: "beard",
      accent: "#76d8b7",
    },
    github: "itzshikharofficial12",
    linkedin: "itzshikhar12",
    email: "itzshikharofficial@gmail.com",
    overview: [
      "Shikhar starts with familiar campus problems. What happens when everyone books a seat at the same time, or a popular link suddenly brings in a crowd?",
      "His projects pair user-facing services with ways to measure them. The ML pipeline extends that habit to experiments by keeping track of what went into each prediction.",
    ],
    projects: [
      {
        name: "Chat Service",
        summary:
          "A backend for busy college channels with quick history retrieval after reconnecting.",
        art: "flow",
        status: "Scoped",
        stack: "TypeScript · Node.js · Socket.IO · BullMQ",
        milestone:
          "Demonstrate reliable reconnect and fast message-history retrieval for a busy group channel.",
      },
      {
        name: "URL Shortener with Analytics",
        summary:
          "Keeps popular links fast while recording click analytics separately.",
        art: "branch",
        status: "Scoped",
        stack: "Go · Chi · PostgreSQL · Redis",
        milestone:
          "Demonstrate the redirect path under a burst-load test and record link analytics.",
      },
      {
        name: "SeatBooking System",
        summary:
          "Coordinates competing reservations for a limited set of festival seats.",
        art: "ticket",
        status: "Scoped",
        stack: "Next.js · React · Prisma · JWT",
        milestone: "Demonstrate concurrent booking without overselling seats.",
      },
      {
        name: "ML Pipeline",
        summary:
          "Turns a messy dataset into repeatable training runs and a prediction API.",
        art: "chart",
        status: "Scoped",
        stack: "Python · scikit-learn · Pandas · FastAPI",
        milestone:
          "Demonstrate a reproducible training pipeline and a working prediction API.",
      },
    ],
  },
  {
    name: "Saksham Saini",
    nickname: "❤️ nimit",
    batch: "2025-2029",
    role: "Mavens",
    focus: "Real-time media",
    avatar: "/members/saksham-saini.png",
    portrait: {
      hair: "fringe",
      tone: "honey",
      accessory: "glasses",
      accent: "#e8e7df",
    },
    overview: [
      "Saksham explores how people stay connected as a conversation grows from a small group into a university-wide network.",
      "Chat at Scale focuses on finding recent messages after a reconnect. Circle looks at the live side of communication and how a media server can forward a call to multiple people.",
    ],
    projects: [
      {
        name: "Chat at Scale",
        summary:
          "A messaging design for a university of 50,000 students with independently scalable services.",
        art: "branch",
        status: "Scoped",
        stack: "Go · Apache Cassandra or ScyllaDB for messages",
        milestone:
          "Demonstrate a first vertical slice covering stateless reconnect and query-oriented recent-history retrieval.",
      },
      {
        name: "Circle",
        summary:
          "A group calling concept that forwards video through a shared media server.",
        art: "stream",
        status: "Concept",
        stack: "Go · WebSockets · WebRTC · SFU architecture",
        milestone:
          "Demonstrate a multi-participant call through an SFU-based media path.",
      },
    ],
  },
  {
    name: "Dittya Maity",
    nickname: "claude",
    batch: "2025-2029",
    role: "Associates",
    focus: "Developer tools",
    avatar: "/members/dittya-maity.png",
    portrait: {
      hair: "side",
      tone: "maple",
      accessory: "glasses",
      accent: "#2d323e",
      mustache: true,
    },
    github: "thedittya471",
    linkedin: "dittya-maity25150",
    email: "dittyamaity@gmail.com",
    overview: [
      "Dittya builds tools for the two sides of a code change. One helps a developer work through an idea in the browser. The other helps a reviewer make sense of the result.",
      "Both depend on keeping the right context close at hand, from the files open in an editor to the surrounding code that explains a pull request.",
    ],
    projects: [
      {
        name: "AI PR Reviewer",
        summary:
          "Uses surrounding repository context to suggest specific changes on pull requests.",
        art: "code",
        status: "Scoped",
        stack: "TypeScript · Next.js · PostgreSQL · Pinecone",
        milestone:
          "Demonstrate the end-to-end pull-request review flow with contextual findings and safe handling of secrets.",
        repo: "Orvix----Code-Reviewer",
      },
      {
        name: "Web Code Editor / IDE",
        summary:
          "A browser workspace for editing files, saving changes and previewing projects.",
        art: "monitor",
        status: "Scoped",
        stack: "Next.js · TypeScript · Inngest · Convex",
        milestone:
          "Demonstrate the editor MVP with file management, persistence and a safe preview path where feasible.",
        repo: "DevLoom",
      },
    ],
  },
  {
    name: "Sayed Al Amaan Zaidi",
    nickname: "kohinoor",
    batch: "2025-2029",
    role: "Mavens",
    focus: "Execution & networking",
    avatar: "/members/sayed-al-amaan-zaidi.png",
    portrait: {
      hair: "thin",
      tone: "maple",
      accessory: "beard",
      accent: "#2d2a32",
    },
    github: "amaan1114",
    linkedin: "amaan-zaidi-1214801b9",
    email: "amaan.zaidi05@gmail.com",
    overview: [
      "Amaan works on infrastructure for learning to code. In Arbiter, a submission travels from source text to a verdict, with each program running in an isolated environment.",
      "The next design question is where work should run. His load balancer concept explores how to choose a healthy server when requests arrive faster than one machine can handle.",
    ],
    projects: [
      {
        name: "Arbiter",
        summary:
          "Runs code submissions in an isolated environment and checks results against test cases.",
        art: "code",
        status: "Partially built",
        stack: "Node.js · TypeScript · Docker · PostgreSQL",
        milestone:
          "Prototype an asynchronous judge-worker path and document or demonstrate one stronger sandbox-isolation option.",
        repo: "Arbiter",
      },
      {
        name: "Load Balancer Service",
        summary:
          "A reverse proxy concept for directing requests to healthy backend servers.",
        art: "flow",
        status: "Concept",
        stack: "",
        milestone:
          "Demonstrate a reverse-proxy MVP with backend selection and health-check behavior.",
      },
    ],
  },
  {
    name: "Khanak Jain",
    nickname: "kanakfromdevclub",
    batch: "2025-2029",
    role: "Associates",
    focus: "Applied AI & storage",
    avatar: "/members/khanak-jain.png",
    portrait: {
      hair: "bob",
      tone: "honey",
      accessory: "hoops",
      accent: "#26334d",
      long: true,
      lashes: true,
    },
    github: "khanakjain511",
    linkedin: "khanakjain0511",
    email: "khanakjain511@gmail.com",
    overview: [
      "Khanak explores how students share files, find answers and meet collaborators. Each project begins with something that gets difficult when a group grows.",
      "DocChat connects answers to the documents they came from. Synora connects people to project ideas and gives a new team somewhere to continue the conversation.",
    ],
    projects: [
      {
        name: "File Sharing Service",
        summary:
          "A shared drive for streaming large uploads and managing access to folders and files.",
        art: "layers",
        status: "Scoped",
        stack: "Go · Chi · PostgreSQL · Redis",
        milestone:
          "Demonstrate streamed file transfer without buffering the whole file in application memory.",
      },
      {
        name: "DocChat",
        summary:
          "Answers questions from uploaded documents and points back to supporting passages.",
        art: "scan",
        status: "Scoped",
        stack: "FastAPI · PostgreSQL · Redis",
        milestone:
          "Demonstrate citation-linked answers and a reliable not-found response for unsupported questions.",
      },
      {
        name: "Synora",
        summary:
          "Helps students pitch projects, apply to teams and stay in touch after matching.",
        art: "wave",
        status: "Scoped",
        stack: "Socket.IO · JWT-based authentication",
        milestone:
          "Demonstrate registration, profiles, project listings, applications and team formation with persistent chat.",
        repo: "Synora",
      },
    ],
  },
  {
    name: "Yatharth Khandelwal",
    nickname: "kuchupuchu",
    batch: "2025-2029",
    role: "Mavens",
    focus: "Systems & interfaces",
    avatar: "/members/yatharth-khandelwal.png",
    portrait: {
      hair: "side",
      tone: "honey",
      accessory: "headphones",
      accent: "#9f8bff",
    },
    github: "Heyykrishnna",
    linkedin: "khandelwalyatharth",
    email: "khandelwalyatharth39@gmail.com",
    overview: [
      "Yatharth works across Rust services and the interfaces people use to understand them. Ferrum follows a program through execution, while Codaryn maps the structure of a repository.",
      "That interest in connected systems also shows up in Tantu, where tasks, notes and calendars share a workspace, and in an identity service designed for reuse across applications.",
    ],
    projects: [
      {
        name: "Ferrum",
        summary:
          "A Rust execution engine for compiling, running and judging submitted programs.",
        art: "code",
        status: "Partially built",
        stack: "Rust · Axum · Tokio · PostgreSQL",
        milestone:
          "Demonstrate the submission-to-execution path with infrastructure hardening in place.",
        repo: "Ferrum",
      },
      {
        name: "Auth Rust Service",
        summary:
          "A shared identity service for account access, verification and session management.",
        art: "state",
        status: "Partially built",
        stack: "Rust · Axum · Tokio · SvelteKit 5",
        milestone:
          "Demonstrate the core authentication flows on the Kubernetes-based deployment, with security improvements applied.",
        repo: "signet",
      },
      {
        name: "Codaryn",
        summary:
          "Reconstructs the architecture of a codebase by tracing relationships in its source files.",
        art: "diagram",
        status: "Partially built",
        stack: "TypeScript · Node.js · Next.js · React",
        milestone:
          "Demonstrate repository analysis with improved performance, scalability and operational readiness.",
        repo: "codaryn",
      },
      {
        name: "Tantu",
        summary:
          "A collaborative workspace that brings tasks, calendars, notes and files together.",
        art: "monitor",
        status: "Partially built",
        stack: "TypeScript · Node.js 24 · Next.js 16 · React 19",
        milestone:
          "Demonstrate the core workspace with hardened Google and Microsoft integrations.",
        repo: "tantu",
      },
    ],
  },
  {
    name: "Arpit Chhimpa",
    nickname: "cache me outside",
    batch: "2025-2029",
    role: "Associates",
    focus: "Edge & caching",
    avatar: "/members/arpit-chhimpa.png",
    portrait: {
      hair: "crop",
      tone: "honey",
      accessory: "glasses",
      accent: "#ff8f70",
    },
    overview: [
      "Arpit focuses on what happens in the milliseconds before a request ever touches the origin database. Smart cache keys and stale-while-revalidate policies keep campus apps responsive under traffic spikes.",
      "EdgeCache explores targeted cache invalidation at the proxy tier, while PingMesh tracks regional latency and node health in real time.",
    ],
    projects: [
      {
        name: "EdgeCache",
        summary:
          "A reverse-proxy caching layer with surrogate-key invalidation and stale-while-revalidate headers.",
        art: "cluster",
        status: "Scoped",
        stack: "Go · Redis · HTTP/2",
        milestone:
          "Demonstrate tag-based cache purges under concurrent read traffic without thundering-herd origin hits.",
      },
      {
        name: "PingMesh",
        summary:
          "Distributed health probes that measure handshake time, jitter and endpoint availability.",
        art: "mesh",
        status: "Scoped",
        stack: "Rust · Tokio · Prometheus",
        milestone:
          "Collect synthetic checks across worker nodes and surface p95 latency regressions.",
      },
    ],
  },
  {
    name: "Aryan Vibhuti",
    nickname: "supreme dictator",
    batch: "2024-2028",
    focus: "Data pipelines",
    avatar: "/members/aryan-vibhuti.png",
    portrait: {
      hair: "crop",
      tone: "honey",
      accessory: "glasses",
      accent: "#b8c246",
      beard: true,
    },
    overview: [
      "Aryan works on moving high-volume event streams safely from producers to analytics tables without dropping records or breaking downstream schemas.",
      "StreamIngest focuses on batched throughput and backpressure, while SchemaGuard validates payload evolution before changes reach production.",
    ],
    projects: [
      {
        name: "StreamIngest",
        summary:
          "A batched telemetry ingestion pipeline that buffers events under bursts before writing columnar partitions.",
        art: "flow",
        status: "Scoped",
        stack: "Go · Kafka · ClickHouse",
        milestone:
          "Demonstrate backpressure handling and replayable topic offsets across simulated collector restarts.",
      },
      {
        name: "SchemaGuard",
        summary:
          "Checks event producers and database migrations for breaking field changes in CI.",
        art: "vault",
        status: "Scoped",
        stack: "TypeScript · PostgreSQL · JSON Schema",
        milestone:
          "Flag incompatible payload mutations with line-level diffs before merge.",
      },
    ],
  },
  {
    name: "Bhavya Saini",
    nickname: "excited atom",
    batch: "2025-2029",
    role: "Associates",
    focus: "Search & ranking",
    avatar: "/members/bhavya-saini.png",
    portrait: {
      hair: "waves",
      tone: "peach",
      accessory: "freckles",
      accent: "#8c9eff",
      long: true,
      lashes: true,
    },
    overview: [
      "Bhavya explores how students actually search for answers across messy lecture slides, PDFs and codebase notes when exact keywords fall short.",
      "CampusIndex pairs lexical matching with vector embeddings, and RankBench measures whether a ranking change genuinely improves top results.",
    ],
    projects: [
      {
        name: "CampusIndex",
        summary:
          "A course-notes search engine blending BM25 keyword filters with dense semantic retrieval.",
        art: "scan",
        status: "Scoped",
        stack: "Python · FastAPI · PostgreSQL · Qdrant",
        milestone:
          "Return highlight snippets with page citations across indexed lab handouts.",
      },
      {
        name: "RankBench",
        summary:
          "An offline evaluation harness scoring retrieval pipelines against labeled campus query sets.",
        art: "chart",
        status: "Scoped",
        stack: "Python · TypeScript · Next.js",
        milestone:
          "Compare nDCG and recall metrics side by side across two chunking strategies.",
      },
    ],
  },
  {
    name: "Devishi Grover",
    nickname: "pixel perfect",
    batch: "2025-2029",
    role: "Associates",
    focus: "Design systems",
    avatar: "/members/devishi-grover.png",
    portrait: {
      hair: "bob",
      tone: "peach",
      accessory: "glasses",
      accent: "#f48fb1",
      long: true,
      lashes: true,
    },
    overview: [
      "Devishi cares about the bridge between visual craft and keyboard-accessible primitives so interfaces stay consistent as projects grow.",
      "TokenStudio translates palette decisions into CSS variables with contrast validation, while FormCraft standardizes accessible multi-step inputs.",
    ],
    projects: [
      {
        name: "TokenStudio",
        summary:
          "An interactive design-token editor that checks WCAG contrast pairs and exports CSS themes.",
        art: "canvas",
        status: "Scoped",
        stack: "TypeScript · React · Tailwind CSS",
        milestone:
          "Preview light and dark surface contrast ratios live and export ready-to-paste CSS theme blocks.",
      },
      {
        name: "FormCraft",
        summary:
          "Composable accessible form primitives supporting step validation, field descriptions and screen-reader announcements.",
        art: "layers",
        status: "Scoped",
        stack: "React · Base UI · TypeScript",
        milestone:
          "Demonstrate full keyboard navigation and error recovery across a three-step registration flow.",
      },
    ],
  },
  {
    name: "Kapish Garg",
    nickname: "splitwise ceo",
    batch: "2025-2029",
    role: "Associates",
    focus: "Backend & reliability",
    avatar: "/members/kapish-garg.png",
    portrait: {
      hair: "fringe",
      tone: "honey",
      accessory: "beard",
      accent: "#ffbe55",
    },
    overview: [
      "Kapish builds financial and webhook workflows where every penny and every delivery attempt must stay auditable even when external services fail.",
      "SplitLedger enforces immutable double-entry records, while WebhookRelay tracks signed deliveries across retries.",
    ],
    projects: [
      {
        name: "SplitLedger",
        summary:
          "An immutable double-entry ledger for tracking club budgets, reimbursements and event expenses.",
        art: "vault",
        status: "Scoped",
        stack: "Go · PostgreSQL · Docker",
        milestone:
          "Guarantee balanced debit-credit transactions with idempotent settlement keys.",
      },
      {
        name: "WebhookRelay",
        summary:
          "Dispatches HMAC-signed webhooks with exponential backoff, delivery logs and manual replay.",
        art: "branch",
        status: "Scoped",
        stack: "Node.js · TypeScript · BullMQ · Redis",
        milestone:
          "Inspect failed deliveries, verify signatures and replay paused endpoints.",
      },
    ],
  },
  {
    name: "Kevish Sewliya",
    nickname: "Mr. BSupreme",
    batch: "2024-2028",
    focus: "Real-time & sync",
    avatar: "/members/kevish-sewliya.png",
    portrait: {
      hair: "crop",
      tone: "maple",
      accessory: "none",
      accent: "#222733",
    },
    overview: [
      "Kevish works on collaborative browser applications that stay responsive even on flaky hostel Wi-Fi and reconcile concurrent edits once reconnected.",
      "CRDTBoard merges simultaneous canvas moves without locks, while PresenceHub broadcasts low-latency room state.",
    ],
    projects: [
      {
        name: "CRDTBoard",
        summary:
          "A multiplayer sticky-note board that keeps edits working offline and merges conflicts automatically.",
        art: "canvas",
        status: "Scoped",
        stack: "TypeScript · Yjs · WebSockets · React",
        milestone:
          "Demonstrate offline edits from two tabs converging identically after reconnecting.",
      },
      {
        name: "PresenceHub",
        summary:
          "An ephemeral cursor and room-roster fanout server built for collaborative web tools.",
        art: "mesh",
        status: "Concept",
        stack: "Go · WebSockets · Redis",
        milestone:
          "Broadcast batched cursor frames across active room subscribers with clean disconnect cleanup.",
      },
    ],
  },
  {
    name: "Kushagar Garg",
    nickname: "opensorcerer",
    batch: "2025-2029",
    role: "Mavens",
    focus: "Cloud & containers",
    avatar: "/members/kushagar-garg.png",
    portrait: {
      hair: "fringe",
      tone: "maple",
      accessory: "glasses",
      accent: "#e8eae6",
    },
    overview: [
      "Kushagar builds developer infrastructure that turns manual server setups into reproducible container workflows for student teams.",
      "PodPulse summarizes namespace health without noisy alerts, and PreviewBox spins up disposable environments for every pull request.",
    ],
    projects: [
      {
        name: "PodPulse",
        summary:
          "A compact dashboard highlighting container restarts, resource limits and recent pod events by namespace.",
        art: "cluster",
        status: "Scoped",
        stack: "Go · Kubernetes · React · TypeScript",
        milestone:
          "Stream live pod status changes without dropping active filter selections.",
      },
      {
        name: "PreviewBox",
        summary:
          "Provisions isolated pull-request preview routes on campus servers with automatic branch teardown.",
        art: "code",
        status: "Scoped",
        stack: "Docker · Caddy · Node.js",
        milestone:
          "Deploy a branch container on webhook push and remove its route when merged.",
      },
    ],
  },
  {
    name: "Piyush Yadav",
    nickname: "third floor",
    batch: "2024-2028",
    focus: "Motion & UI",
    avatar: "/members/piyush-yadav.png",
    portrait: {
      hair: "crop",
      tone: "maple",
      accessory: "beard",
      accent: "#b5b8bd",
    },
    github: "PiyushY111",
    overview: [
      "Piyush works on interactive interfaces where spring physics, interruption handling and GPU shaders make complex controls feel effortless.",
      "MotionKit packages interruptible components tuned for reduced motion, while ShaderLab makes GLSL parameters tangible in the browser.",
    ],
    projects: [
      {
        name: "MotionKit",
        summary:
          "A set of interruptible React UI transitions tested across pointer, keyboard and reduced-motion modes.",
        art: "canvas",
        status: "Scoped",
        stack: "React · TypeScript · Motion · Tailwind CSS",
        milestone:
          "Demonstrate smooth mid-flight reversal on drawers and tabs without layout shift.",
      },
      {
        name: "ShaderLab",
        summary:
          "A WebGL playground for tuning procedural gradients, noise fields and dithering uniforms live.",
        art: "wave",
        status: "Scoped",
        stack: "TypeScript · WebGL · Next.js",
        milestone:
          "Export clean shader presets and React wrapper snippets directly from slider controls.",
      },
    ],
  },
  {
    name: "Rajdeep Sanyal",
    nickname: "pookie dictator",
    batch: "2024-2028",
    focus: "Database internals",
    avatar: "/members/rajdeep-sanyal.png",
    portrait: {
      hair: "waves",
      tone: "maple",
      accessory: "glasses",
      accent: "#e8e7e2",
      mustache: true,
    },
    overview: [
      "Rajdeep digs under query planners and storage engines to see how bytes move on disk when keys split, compact and recover.",
      "BTreeInspector turns page splits into interactive steps, while LogStore explores append-only segmented persistence in Rust.",
    ],
    projects: [
      {
        name: "BTreeInspector",
        summary:
          "Visualizes B+ tree inserts, node splits and range scans directly in the browser.",
        art: "diagram",
        status: "Scoped",
        stack: "Rust · WebAssembly · TypeScript",
        milestone:
          "Step forward and backward through balanced page splits for arbitrary insert sequences.",
      },
      {
        name: "LogStore",
        summary:
          "An append-only segmented key-value log engine with CRC verification and background compaction.",
        art: "state",
        status: "Scoped",
        stack: "Rust · Tokio",
        milestone:
          "Recover the in-memory index cleanly from log segments after an abrupt shutdown.",
      },
    ],
  },
  {
    name: "Shreyansh Agrawal",
    nickname: "raining tubelight",
    batch: "2025-2029",
    role: "Mavens",
    focus: "API infrastructure",
    avatar: "/members/shreyansh-agrawal.png",
    portrait: {
      hair: "fringe",
      tone: "honey",
      accessory: "glasses",
      accent: "#5cc8ff",
    },
    overview: [
      "Shreyansh focuses on the edge rules, auth checks and trace headers that sit in front of internal microservices.",
      "Gatekeeper enforces per-tenant quotas with minimal overhead, while TraceProxy makes slow upstream hops easy to pinpoint in staging.",
    ],
    projects: [
      {
        name: "Gatekeeper",
        summary:
          "An API gateway enforcing JWT validation, sliding-window rate limits and structured audit logs.",
        art: "vault",
        status: "Scoped",
        stack: "Go · Redis · PostgreSQL",
        milestone:
          "Enforce per-route burst quotas atomically with Redis scripts and surface Retry-After headers.",
      },
      {
        name: "TraceProxy",
        summary:
          "A lightweight proxy capturing HTTP span timings and controllable latency fault injection.",
        art: "monitor",
        status: "Scoped",
        stack: "Go · OpenTelemetry · React",
        milestone:
          "Simulate upstream timeouts safely while inspecting distributed trace waterfalls.",
      },
    ],
  },
  {
    name: "Shubham Rao",
    nickname: "404 Not Found",
    batch: "2025-2029",
    role: "Mavens",
    focus: "DevOps & observability",
    avatar: "/members/shubham-rao.png",
    portrait: {
      hair: "waves",
      tone: "peach",
      accessory: "none",
      accent: "#e7e9e1",
    },
    overview: [
      "Shubham works on keeping student deployments predictable after launch day by pairing crisp metrics with clear incident visibility.",
      "ClusterWatchUI groups workloads by maintainer, while MetricFlow keeps lightweight time-series rollups easy to self-host.",
    ],
    projects: [
      {
        name: "ClusterWatchUI",
        summary:
          "A clean cluster health board grouping running services, quotas and alerts by student owner.",
        art: "cluster",
        status: "Scoped",
        stack: "TypeScript · Next.js · Valkey",
        milestone:
          "Preserve unsaved compute requests while live node metrics refresh in the background.",
      },
      {
        name: "MetricFlow",
        summary:
          "A single-binary metrics scraper with compact time-series rollups and threshold alerts.",
        art: "chart",
        status: "Scoped",
        stack: "Go · Prometheus · SQLite",
        milestone:
          "Scrape sample endpoints on a fixed schedule and render 24-hour percentile charts.",
      },
    ],
  },
  {
    name: "Subrat Kumar",
    nickname: "logitech",
    batch: "2025-2029",
    role: "Associates",
    focus: "Applied ML & vision",
    avatar: "/members/subrat-kumar.png",
    portrait: {
      hair: "waves",
      tone: "maple",
      accessory: "glasses",
      accent: "#6be5c8",
    },
    overview: [
      "Subrat builds practical ML workflows that turn noisy campus photos and ungraded prompt experiments into structured, testable outputs.",
      "NoteLens extracts diagrams and equations from whiteboard snapshots, while EvalGrid tracks accuracy against regression suites.",
    ],
    projects: [
      {
        name: "NoteLens",
        summary:
          "Extracts clean Markdown notes and LaTeX equations from skewed whiteboard and notebook photos.",
        art: "scan",
        status: "Scoped",
        stack: "Python · FastAPI · PyTorch · React",
        milestone:
          "Perspective-correct sample board photos and output editable equation blocks.",
      },
      {
        name: "EvalGrid",
        summary:
          "Compares prompt and model revisions across golden datasets with latency and cost budgets.",
        art: "monitor",
        status: "Scoped",
        stack: "Python · DuckDB · TypeScript",
        milestone:
          "Run a repeatable evaluation suite and highlight per-case regressions cleanly.",
      },
    ],
  },
  {
    name: "Swastik Mishra",
    nickname: "antigravity coder",
    batch: "2025-2029",
    role: "Associates",
    focus: "Networking & queues",
    avatar: "/members/swastik-mishra.png",
    portrait: {
      hair: "side",
      tone: "peach",
      accessory: "headphones",
      accent: "#f28482",
    },
    overview: [
      "Swastik explores custom transport protocols, message framing and peer discovery from the socket layer up.",
      "BrokerLite implements partitioned queues over raw TCP, while PeerLink investigates WebRTC data channels for fast local file transfers.",
    ],
    projects: [
      {
        name: "BrokerLite",
        summary:
          "A partitioned message queue over TCP with explicit consumer ACKs and offset checkpoints.",
        art: "flow",
        status: "Scoped",
        stack: "Rust · Tokio · TCP",
        milestone:
          "Demonstrate at-least-once delivery across consumer disconnects and partition recovery.",
      },
      {
        name: "PeerLink",
        summary:
          "Streams files directly between two campus browsers over WebRTC with NAT path diagnostics.",
        art: "mesh",
        status: "Concept",
        stack: "Go · WebRTC · ICE/STUN",
        milestone:
          "Transfer chunks directly between two peers with integrity hashes and connection stats.",
      },
    ],
  },
  {
    name: "Vansh Jain",
    nickname: "prod on friday",
    batch: "2025-2029",
    role: "Associates",
    focus: "Full-stack web",
    avatar: "/members/vansh-jain.png",
    portrait: {
      hair: "quiff",
      tone: "honey",
      accessory: "freckles",
      accent: "#a88bfa",
    },
    overview: [
      "Vansh builds end-to-end campus web tools that replace scattered spreadsheets with reliable workflows for organizers and teams.",
      "EventDesk coordinates hackathon registration and gate check-ins, while LabReserve prevents double-booked hardware kits.",
    ],
    projects: [
      {
        name: "EventDesk",
        summary:
          "A hackathon registration and QR check-in platform built for smooth auditorium entry queues.",
        art: "ticket",
        status: "Scoped",
        stack: "Next.js · TypeScript · PostgreSQL · Prisma",
        milestone:
          "Issue signed QR passes and reconcile offline volunteer scans without duplicate entries.",
      },
      {
        name: "LabReserve",
        summary:
          "Tracks club microcontrollers, cables and test devices with conflict-free lending windows.",
        art: "layers",
        status: "Scoped",
        stack: "React · Node.js · PostgreSQL",
        milestone:
          "Prevent overlapping equipment reservations and send overdue return reminders.",
      },
    ],
  },
  {
    name: "Yuvansh Juneja",
    nickname: "dj localhost",
    batch: "2025-2029",
    role: "Associates",
    focus: "Media & audio tools",
    avatar: "/members/yuvansh-juneja.png",
    portrait: {
      hair: "side",
      tone: "honey",
      accessory: "none",
      accent: "#72d6ff",
      mustache: true,
    },
    overview: [
      "Yuvansh builds low-latency media utilities in the browser, turning Web Audio and WebCodecs APIs into lightweight creative tools.",
      "BeatSync keeps shared listening rooms aligned across clocks, while ClipCut trims project demo videos without heavy uploads.",
    ],
    projects: [
      {
        name: "BeatSync",
        summary:
          "Synchronizes shared audio playback across browsers in the same study room using clock-offset estimation.",
        art: "stream",
        status: "Scoped",
        stack: "TypeScript · Web Audio API · WebSockets",
        milestone:
          "Keep play/pause and seek positions aligned within tens of milliseconds across connected tabs.",
      },
      {
        name: "ClipCut",
        summary:
          "A browser-based video trimmer for cutting and compressing crisp project demos client-side.",
        art: "wave",
        status: "Scoped",
        stack: "React · WebCodecs · TypeScript",
        milestone:
          "Trim sample screen recordings in-browser and export compact MP4 clips without a backend encoder.",
      },
    ],
  },
];
