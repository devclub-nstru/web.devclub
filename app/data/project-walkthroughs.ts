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
  Trace: [
    [
      "layers",
      "Structure Workspace",
      "Group related API Markdown specs and Mermaid architecture canvases under one project workspace so technical writing and system diagrams share the same review context.",
    ],
    [
      "diagram",
      "Co-edit Live",
      "Open identical canvases across two browser clients connected over Hocuspocus and Yjs; reorder sequence diagram calls and observe sub-second CRDT synchronization and live cursors.",
    ],
    [
      "wave",
      "Recover Drafts",
      "Disconnect one browser mid-edit while IndexedDB preserves local account-scoped changes; upon reconnection, compare divergent versions cleanly and re-verify active room permissions.",
    ],
  ],
  "re-Streamline": [
    [
      "stream",
      "Unified Ingest",
      "Stream straight from browser WebRTC camera/microphone capture or push an external OBS RTMP feed—MediaMTX terminates both protocols seamlessly into one standardized source stream.",
    ],
    [
      "layers",
      "Adaptive Encode",
      "FFmpeg encodes synchronized 720p, 480p, and 360p HLS variant playlists served via nginx so viewers on constrained hostel Wi-Fi downgrade cleanly without buffering stalls.",
    ],
    [
      "monitor",
      "Moderate & Replay",
      "Monitor decoupled real-time WebSocket chat with creator timeout actions during the broadcast, then verify automatic VOD archiving inside MinIO or S3 object storage.",
    ],
  ],
  rippleX: [
    [
      "state",
      "Initialize Signal",
      "Declare an atomic reactive store with ripple(0) outside React tree wrappers and bind distant components directly via useRipple() so state changes propagate only where read.",
    ],
    [
      "wave",
      "Emit Async Work",
      "Trigger a named action via emit() handled by useRippleEffect(); buttons enter loading states immediately across subscribers while decoupled async handlers resolve cleanly.",
    ],
    [
      "monitor",
      "Snapshot Reads",
      "Combine reactive subscriptions in display components with non-subscribing .peek() reads inside event handlers and Immer draft mutations without unnecessary re-render cascades.",
    ],
  ],
  "DeskBuddy-Client": [
    [
      "layers",
      "Batch Distribute",
      "Upload a validated student attendee CSV inside the organizer portal to generate unique QR entry passes and deliver credentials automatically via email prior to the event.",
    ],
    [
      "scan",
      "Full-Screen Scan",
      "Switch to the active event stage on a phone using the chrome-free HTML5 QR camera scanner UI—purpose-built so volunteers frame student codes smoothly without sidebar clutter.",
    ],
    [
      "ticket",
      "Audit Checkpoints",
      "Review real-time checkpoint records back on the organizer dashboard, catching duplicate scans, invalid stage selections, or camera permission prompts immediately.",
    ],
  ],
  "DCODE-Smaple-Repo": [
    [
      "branch",
      "Fork & Sync",
      "Fork the club repository cleanly under your GitHub account, sync upstream main first, and create an isolated topic branch so unrelated history never leaks into your first PR.",
    ],
    [
      "code",
      "Format Entry",
      "Append a single structured Markdown line under the README roster section, then inspect the rendered profile hyperlink locally to catch mismatched handles early.",
    ],
    [
      "diagram",
      "Review & Merge",
      "Verify the pull request diff isolates strictly your entry line, push requested review adjustments to the same branch, and archive a clean merged open source milestone.",
    ],
  ],
  YASML_experimental: [
    [
      "state",
      "Model Slices",
      "Separate domain slices such as user profile and shopping cart cleanly with automatic TypeScript inference while registering each store inside one shared coordinator.",
    ],
    [
      "branch",
      "Dispatch Actions",
      "Invoke typed named actions on a specific slice so subscribed cart badges re-render immediately while unrelated profile subscribers stay completely idle.",
    ],
    [
      "monitor",
      "Inspect Timeline",
      "Connect the experimental developer-tools bridge to inspect action names alongside before/after state snapshots—comparing research findings that evolved downstream into Repplix.",
    ],
  ],
  "Open-Source-Tracker-NST": [
    [
      "branch",
      "Ingest GitHub",
      "Trigger the 15-minute Kubernetes CronJob collector against the GitHub Search API to pull public student pull requests and issues separately into the Valkey REST store.",
    ],
    [
      "layers",
      "Filter Quality",
      "Apply qualification criteria stripping out empty documentation spam, unmerged drafts, and duplicate submissions while giving admins an override screen for edge cases.",
    ],
    [
      "chart",
      "Rank Standings",
      "Serve multi-slice SSR leaderboard pages directly from cached Valkey standings cleanly decoupled from scraping jitter, letting contributors inspect per-PR point breakdowns.",
    ],
  ],
  "tekron-2.0-APK": [
    [
      "ticket",
      "Arrive Ready",
      "Invited attendees sign into React Native before reaching venue gates—maintaining offline access to their QR entry pass and festival map even prior to gate approval.",
    ],
    [
      "scan",
      "Role-Guarded Gate",
      "Gate admins scan tickets through isolated Express + Prisma PostgreSQL controllers, flipping participant admission status while catching repeat check-ins instantaneously.",
    ],
    [
      "layers",
      "Live Lifecycle",
      "Unlock personalized competition schedules and real-time broadcasts immediately after admission, then transition cleanly to a dedicated post-event wrap-up mode when Tekron concludes.",
    ],
  ],
  "cluster-watch": [
    [
      "monitor",
      "Attribute Capacity",
      "Scan public Kubernetes CPU consumption grouped by owner bucket across cluster nodes, while gating detailed container logs and metrics cleanly behind 6-digit OTP email sign-in.",
    ],
    [
      "wave",
      "Preserve Edits",
      "Draft new compute allocation requests within your 2-core reserved / 4-core burst limits cleanly; smart DOM diffing skips unchanged nodes so 30s live polls never wipe typed inputs.",
    ],
    [
      "chart",
      "Compare Rollups",
      "Inspect SQLite 1-minute sample rollups retained across 8 days beside 30-day hourly aggregates to diagnose brief workload spikes that disappear inside coarse averages.",
    ],
  ],
  "open-source-dojo": [
    [
      "branch",
      "Git Foundations",
      "Complete Quests 1–3 sequentially—shipping a contributor entry, glossary item, and custom SVG avatar—to master fork workflows, upstream syncing, and branch hygiene.",
    ],
    [
      "code",
      "Test & Type",
      "Tackle Quests 4–5 by adding regression tests for existing utilities before implementing a cleanly typed, documented Python module paired with isolated pytest assertions.",
    ],
    [
      "diagram",
      "Fix & Link",
      "In Quest 6, reproduce an assigned repository bug, submit both code fix and regression test after early bot branch checks pass, and close the upstream issue natively via PR linkage.",
    ],
  ],
};
