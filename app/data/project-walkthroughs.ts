import type { Project } from "./projects";

type Step = [art: Project["art"], label: string, description: string];

export const walkthroughs: Record<Project["repo"], [Step, Step, Step]> = {
  component_library: [
    [
      "layers",
      "Preview & Tune",
      "Open Dither or Meet Team inside the live studio, adjust spring damping, blur radii, or layout props interactively, and inspect the exact TSX source generated alongside the canvas.",
    ],
    [
      "code",
      "Install Cleanly",
      "Run the DevClub CLI or shadcn registry command to copy component files directly into your local UI folder while resolving peer motion or WebGL dependencies via components.json aliases.",
    ],
    [
      "monitor",
      "Verify Parity",
      "Exercise the installed component with mouse drag, touchscreen swipes, keyboard arrow keys, and reduced-motion preferences enabled to confirm identical state transitions.",
    ],
  ],
  Async_node: [
    [
      "ticket",
      "Receive Event",
      "Capture an incoming GitHub issue webhook or scheduled BullMQ cron tick, validating typed payload fields cleanly before handing context into downstream execution nodes.",
    ],
    [
      "branch",
      "Execute & Route",
      "Run chained HTTP requests and AI reasoning calls across OpenAI, Anthropic, or Groq providers; if a step fails, inspect persisted per-node request inputs and responses in PostgreSQL.",
    ],
    [
      "monitor",
      "Audit Outcomes",
      "Watch live Socket.IO status transitions across the React Flow canvas, then cross-check durable execution logs to confirm issue labels and Slack/email deliveries succeeded separately.",
    ],
  ],
  blackbox: [
    [
      "academy",
      "Sign In & Browse",
      "Authenticate through KAEL OAuth into the Next.js student portal, where courses, notes, documents, and aggregated YouTube and Rumble lectures live in one organized feed.",
    ],
    [
      "layers",
      "Track Assignments",
      "Review module coursework, access synchronized video playlists pulled via authenticated APIs, and submit assignments directly against course deadlines.",
    ],
    [
      "chart",
      "Spot At-Risk Gaps",
      "Surface engagement metrics and progress dashboards stored in PostgreSQL so educators can identify students falling behind early and offer proactive academic support.",
    ],
  ],
  Kizuna: [
    [
      "ticket",
      "Schedule & Invite",
      "Create an instant room or schedule a future meeting; the Go api service dispatches multipart SMTP mail with RFC 5545 .ics invites so Gmail renders native RSVP cards without OAuth scopes.",
    ],
    [
      "meeting",
      "Pre-Join & Call",
      "Test camera, live mic level, and speaker routing in the pre-join lobby, then join a LiveKit Cloud SFU call with active-speaker rings, screen sharing, and host Admit/Deny controls.",
    ],
    [
      "monitor",
      "Chat & Archive",
      "Coordinate via Redis Pub/Sub WebSocket chat and persistent Markdown meeting notes; when everyone leaves, LiveKit webhooks and a PostgreSQL sweeper archive the session cleanly.",
    ],
  ],
  Trace: [
    [
      "layers",
      "Organize Canvas",
      "Structure workspaces and projects with server-enforced RBAC roles, spinning up dedicated canvases for Markdown specs, DBML schemas, Architecture, Flowcharts, or UML diagrams.",
    ],
    [
      "diagram",
      "Co-Edit Live",
      "Connect to per-canvas Yjs + Hocuspocus rooms backed by PostgreSQL; co-edit code and Mermaid diagrams with two-way offset-preserving sync or drag DBML tables live via ephemeral awareness.",
    ],
    [
      "wave",
      "Recover & Share",
      "Keep editing seamlessly across network drops with local IndexedDB caching, then publish one-click read-only public links for individual canvases or entire projects.",
    ],
  ],
  synora: [
    [
      "collab",
      "Discover & Pitch",
      "Filter active student projects and skill-tagged profiles inside the Next.js workspace, or publish a new project with open positions and team capacity limits.",
    ],
    [
      "branch",
      "Review Requests",
      "Submit join requests for open roles while project owners review applications, update team capacity, and persist structured membership state in PostgreSQL via Drizzle ORM.",
    ],
    [
      "wave",
      "Chat in Real Time",
      "Coordinate directly or inside project team channels powered by Socket.IO co-located on port 4000, receiving instant live updates for applications and messages.",
    ],
  ],
  canvasflow: [
    [
      "formflow",
      "Map & Branch",
      "Place questions as cards on the React Flow canvas, group them into pages, and wire conditional branching rules backed by permanent field IDs and editor conflict checks.",
    ],
    [
      "flow",
      "Submit Async",
      "Publish a short link with idempotency keys; file uploads receive immediate 202 claim tokens and flow through BullMQ workers to Cloudinary while answers commit atomically in PostgreSQL.",
    ],
    [
      "chart",
      "Analyse & Poll",
      "Inspect response charts, CSV exports, and synced Google Sheets in the Responses tab, or launch a Menti live presentation room where audiences vote via QR code over Socket.io.",
    ],
  ],
  "re-Streamline": [
    [
      "stream",
      "Browser or OBS",
      "Go live directly from the browser studio using WebRTC/WHIP without external software, or push an OBS RTMP feed—MediaMTX terminates both ingest paths uniformly.",
    ],
    [
      "layers",
      "Encode & Sync",
      "FFmpeg transcodes live streams into adaptive HLS delivered over Nginx with signed private URLs, while 2-second MediaMTX health polling and a 15-second grace period guard against drops.",
    ],
    [
      "monitor",
      "Moderate & VOD",
      "Run scalable Redis Pub/Sub + Socket.IO chat with creator moderation tools during the stream, while background jobs flush completed broadcasts into MinIO S3 storage for replay.",
    ],
  ],
  cadence: [
    [
      "fest",
      "Create Fest Flow",
      "Set up college fest events and operational details inside the Next.js and Tailwind CSS organizer interface tailored for student clubs and campus leads.",
    ],
    [
      "flow",
      "Sync Go API",
      "Dispatch fest creation, updates, and schedule queries through the Go backend service backed by PostgreSQL persistence and Redis caching on the VPS.",
    ],
    [
      "chart",
      "Run Campus Event",
      "Coordinate live fest operations across student participants and organizers—tested during Hacktoberfest campus events ahead of the planned V3 expansion.",
    ],
  ],
  Kompile: [
    [
      "arena",
      "Sync Profiles",
      "Connect LeetCode, Codeforces, GeeksforGeeks, and GitHub handles; BullMQ background workers fetch GraphQL and REST stats into MongoDB with Redis caching to cut API latency.",
    ],
    [
      "code",
      "Practice & Compete",
      "Follow topic-wise DSA sheets, solve company-specific interview problems, track upcoming CLIST contests, and join collaborative coding rooms with peers.",
    ],
    [
      "chart",
      "Climb Rankings",
      "Track daily completion streaks and compare progress on the global leaderboard alongside a unified public coding profile showcasing achievements and projects.",
    ],
  ],
};
