type CaseStudy = {
  contributors: string[];
  metrics: [string, string][];
  context: string;
  research: string;
  objectives: string;
  solution: string;
  engineering: string;
  decisions: string;
  product: string;
  results: string;
  future: string;
  change: string;
  commit: string;
};

export const studies = {
  component_library: {
    contributors: ["Heyykrishnna", "PiyushY111", "thedittya471", "4bhiy23"],
    metrics: [
      ["18", "catalog categories"],
      ["2", "install paths"],
      ["3", "carousel inputs"],
    ],
    context:
      "A developer can admire a polished animation and still have no idea how to integrate it. The hard part is getting the source, dependencies and interaction states into an existing application together.",
    research:
      "The component studio exposes the same component three ways. Its preview shows the behavior, its controls isolate the inputs and its source shows exactly what a developer will own. Meet Team is a useful example because pointer movement alone can’t explain its keyboard behavior.",
    objectives:
      "Make a component editable after installation. Keep interactions usable on a touchscreen, from a keyboard and with reduced motion enabled.",
    solution:
      "Choose an example, adjust its props and install it with either the DevClub CLI or the shadcn registry. Both paths put the implementation in the receiving project.",
    engineering:
      "React and TypeScript define each component’s interface. Tailwind handles layout, while Motion and GSAP handle movement. Some effects use WebGL, so each registry entry also needs to specify its own dependencies.",
    decisions:
      "A carousel driven entirely by cursor position would exclude touch and keyboard users. Meet Team combines a damped spring with touch dragging, explicit keyboard selection and a reduced-motion mode.",
    product:
      "Open a gallery item, change a control and compare the rendered result with its source. The local checklist below illustrates immediate feedback when a task changes state.",
    results:
      "The README groups its catalog into 18 categories ranging from buttons to date controls. Meet Team documents pointer, touch and keyboard operation. These are coverage measures. Installation counts and time saved are unknown.",
    future:
      "An installation is only useful if the copied component still behaves like the preview. A useful follow-up would install representative components into a clean app and compare their keyboard and reduced-motion behavior.",
    change: "Meet Team carousel and accessibility controls",
    commit: "acaa0b37b179d3492da9d3a844756cd2707d9d5c",
  },
  Async_node: {
    contributors: ["amaan1114", "khanakjain511", "akshay26-ui", "harshilv17"],
    metrics: [
      ["3", "AI providers"],
      ["2", "trigger types"],
      ["2", "notification channels"],
    ],
    context:
      "A notification that never arrives could mean a webhook was missed, a request failed or a message was rejected. A person operating the workflow needs to see which step ran.",
    research:
      "The README pairs its node catalog with execution history and per-node logs. Reading the two together reveals two distinct tasks. First define the sequence, then diagnose a particular run.",
    objectives:
      "Let someone connect services visually and inspect the outcome of each action. The same workflow engine needs to serve scheduled work and incoming webhooks on a self-hosted installation.",
    solution:
      "Represent each operation as a node. Start from a webhook or a schedule, fetch data over HTTP, process it and deliver the result to Slack or email.",
    engineering:
      "React Flow supplies the canvas inside Next.js. Express serves the API, Drizzle connects it to PostgreSQL, and BullMQ uses Redis for scheduled work. Socket.IO sends execution updates to the browser.",
    decisions:
      "A live animation alone loses its value when the operator closes the tab. The design pairs live updates with a history of executions and individual node logs so a failed step can be investigated later.",
    product:
      "Trigger the sample issue below. Follow it from opening to labeling and team notification. The preview simulates the sequence locally and sends no messages.",
    results:
      "The documented node set connects OpenAI, Anthropic and Groq to the same workflow builder. Email and Slack provide two delivery paths. The repository gives no production run count or success rate.",
    future:
      "The status of an individual step matters more during debugging than a single success badge. A useful next test would interrupt delivery, retry it and check for duplicate notifications.",
    change: "Workflow documentation revision",
    commit: "fb93f196e2996477e8109de0de9d2e27b7dc8e5d",
  },
  Trace: {
    contributors: ["4bhiy23", "sarthak-gupta229"],
    metrics: [
      ["6", "canvas formats"],
      ["30 s", "access recheck"],
      ["2 s", "max save debounce"],
    ],
    context:
      "An architecture drawing can become stale while the accompanying document is still being edited. Shared work gets harder when one author loses connectivity or a viewer’s access changes mid-session.",
    research:
      "The collaboration guide describes three copies of a draft worth comparing. The active room holds live edits, IndexedDB protects local work and PostgreSQL stores a revision. Each copy solves a different failure case.",
    objectives:
      "Keep prose and diagrams editable side by side. Preserve edits through a disconnect and enforce viewer permissions even when a collaboration session is already open.",
    solution:
      "Give each canvas a collaboration room and a local draft. On reconnect, merge compatible changes or show both versions when a revision conflict requires a choice.",
    engineering:
      "CodeMirror 6 hosts Markdown and five diagram formats. Hocuspocus connects clients through Yjs. The server persists the document state, draft and revision together, and the browser separates cached drafts by account and canvas.",
    decisions:
      "Access can change after a socket opens. Trace rechecks permissions every 30 seconds. When drafts diverge, the editor offers a side-by-side choice so the author can inspect both versions before discarding one.",
    product:
      "Write an endpoint description in Markdown, open a sequence diagram beside it and change the order of calls. A second editor can follow the update using shared cursors.",
    results:
      "All six canvas formats share the collaboration layer. The documented save policy caps its debounce at two seconds. That setting describes when a save is scheduled, not a measured network latency.",
    future:
      "Recovery is part of editing. A follow-up test could disconnect two writers on the same canvas, reconnect them in reverse order and compare the recovered text and diagram.",
    change: "Workspace keyboard navigation and UML picker",
    commit: "fde33c5c9cf07af59350e1eee01f83f0f9f91767",
  },
  "re-Streamline": {
    contributors: ["itzshikharofficial12"],
    metrics: [
      ["6", "concurrent streams"],
      ["300", "HLS viewers"],
      ["200", "chat users"],
    ],
    context:
      "A creator needs a low-friction way to start a broadcast. Viewers need playback that tolerates changes in bandwidth, and moderators need a separate way to handle the conversation.",
    research:
      "The architecture diagram traces two entry paths. A browser sends WebRTC while OBS sends RTMP. Both need to reach the same player and produce a replay after the live session ends.",
    objectives:
      "Keep the creator in the browser when possible, support existing encoders and deliver multiple playback qualities. Treat chat and moderation as part of the live experience.",
    solution:
      "Accept either input through MediaMTX and convert the feed into a common set of HLS renditions. Use that output for live playback and retain recordings for replay.",
    engineering:
      "FFmpeg produces 720p, 480p and 360p video. An nginx origin serves HLS, and MinIO or S3 holds replays. The realtime service handles conversation separately from video delivery.",
    decisions:
      "Encoding several qualities costs compute but gives constrained viewers a smaller stream. Keeping moderation and recordings in the creator studio also gives operators access to both during a broadcast.",
    product:
      "A creator selects camera and microphone or connects OBS. Viewers watch the adaptive stream and join chat. A moderator can review messages, and a recording remains available after the broadcast.",
    results:
      "The pre-launch README reports six concurrent streams, 300 HLS viewers and 200 chat users in testing on one laptop. Those figures describe a local load test. They do not establish production capacity or audience size.",
    future:
      "Media delivery and chat need separate measurements. The published roadmap includes screen sharing, replay comments and clips. Retesting the same workload after those additions would make the comparison meaningful.",
    change: "Recording and moderation screens",
    commit: "66c194d43ab55481ae58aa2af13ab060fad4b6fd",
  },
  rippleX: {
    contributors: ["RISHIK92", "vedpawar2254"],
    metrics: [
      ["5", "core functions"],
      ["2", "signal read modes"],
      ["0.0.10", "release in history"],
    ],
    context:
      "A button and a distant counter may need the same value. Async actions add another question for both views to answer together. Is the operation still pending, or did it fail?",
    research:
      "The README’s counter increments after a delay and disables the button while it waits. Its user-loading example separates the request event from the component displaying the result.",
    objectives:
      "Expose small typed signals, support React subscriptions and let a component request work without knowing which handler performs it.",
    solution:
      "Create a signal with ripple, subscribe with useRipple and emit a named event when an action occurs. A handler can update several signals in response.",
    engineering:
      "A signal exposes its current value and a peek method for reading without subscribing. The on and emit functions pair listeners with publishers. useRippleEffect handles asynchronous events with loading and error state.",
    decisions:
      "Reading for a calculation and reading to update a view have different consequences. An explicit peek keeps a one-off read separate from a subscription. The project also added Immer support for updates.",
    product:
      "In the counter example, start the asynchronous increment. The button reflects the pending operation before the displayed number changes. A second subscribed component reads the same store.",
    results:
      "The reference documents five core functions. Release history records Immer support before version 0.0.10. The examples demonstrate behavior but provide no comparative render-time measurements.",
    future:
      "Small APIs still need clear subscription boundaries. A useful benchmark would count renders when two components observe different signals and only one value changes.",
    change: "Immer support",
    commit: "b735d84da25c5382b38f3dfd0bd7773fae17fac8",
  },
  "DeskBuddy-Client": {
    contributors: ["3ncryptor", "vedpawar2254"],
    metrics: [
      ["2", "sign-in options"],
      ["CSV", "roster import"],
      ["QR", "camera check-in"],
    ],
    context:
      "Sending student passes and checking them at a busy desk are different jobs. The same organizer may prepare a roster on a laptop and then scan passes from a phone.",
    research:
      "The usage guide separates sending codes from scanning them. The mobile layout change in the commit history highlights a practical constraint. Navigation competes with the camera for screen space.",
    objectives:
      "Support roster import, deliver codes by email and make the current check-in stage easy to reach on a phone. The scanner depends on camera access.",
    solution:
      "Sign in, select a stage and use the camera to read a student’s code. A separate CSV upload handles distribution before students arrive.",
    engineering:
      "React and Vite power the client. Firebase provides Google and email sign-in, React Router separates screens and the HTML5 QR scanner connects the browser to the camera.",
    decisions:
      "The scan screens had different mobile layouts. A refactor unified them and removed the mobile sidebar and hamburger menu, leaving more of the display available to the scanner.",
    product:
      "An organizer uploads a CSV to distribute passes. At the desk, the volunteer opens the appropriate stage and presents the student’s QR code to the camera.",
    results:
      "The client documents two authentication paths and supports both distribution and scanning. The mobile refactor is visible in the code history. No queue-time or attendance figures are published.",
    future:
      "The camera is the main control at the desk. A field test should record time to first scan, permission failures and how often a volunteer selects the wrong stage.",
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
