export const newsletterUrl = "https://devclubnstru.substack.com/";
export const newsletterFeedUrl = "https://devclubnstru.substack.com/feed";
export const newsletterSubscribeUrl =
  "https://devclubnstru.substack.com/subscribe";

export const newsletterCategories = [
  "Systems",
  "Architecture",
  "Infrastructure",
  "AI & Data",
  "Product",
] as const;

export type NewsletterCategory = (typeof newsletterCategories)[number];

export type NewsletterIssue = {
  id: string;
  issue: number;
  title: string;
  subtitle: string;
  category: NewsletterCategory;
  author: string;
  publishedAt: string;
  readingTime: string;
  coverImage: string;
  url: string;
  paragraphs: readonly string[];
};

export function formatIssueNumber(issue: number) {
  return String(issue).padStart(2, "0");
}

export function classifyNewsletterCategory(
  title: string,
  subtitle: string,
): NewsletterCategory {
  const haystack = `${title} ${subtitle}`.toLowerCase();
  if (
    haystack.includes("ai") ||
    haystack.includes("embedding") ||
    haystack.includes("geospatial") ||
    haystack.includes("uber") ||
    haystack.includes("agents")
  ) {
    return "AI & Data";
  }
  if (
    haystack.includes("kubernetes") ||
    haystack.includes("kyverno") ||
    haystack.includes("netflix") ||
    haystack.includes("chaos") ||
    haystack.includes("git") ||
    haystack.includes("monorepo")
  ) {
    return "Infrastructure";
  }
  if (
    haystack.includes("figma") ||
    haystack.includes("canvasflow") ||
    haystack.includes("docs") ||
    haystack.includes("forms")
  ) {
    return "Product";
  }
  if (
    haystack.includes("database") ||
    haystack.includes("transaction") ||
    haystack.includes("crdt") ||
    haystack.includes("sync")
  ) {
    return "Architecture";
  }
  return "Systems";
}

export const fallbackIssues: readonly NewsletterIssue[] = [
  {
    id: "how-mesh-vpns-work-wireguard-nat-traversal",
    issue: 12,
    title: "The Internet Within the Internet: How Mesh VPNs Actually Work",
    subtitle:
      "Why encrypting traffic between two computers is the easy part—and the systems engineering required to make scattered machines act like they share a single room.",
    category: "Systems",
    author: "DevClub NSTXRU",
    publishedAt: "2026-12-29",
    readingTime: "31 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!RlKb!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8f5a19e4-1a40-412a-93d6-761f5473bc89_1600x817.png",
    url: "https://devclubnstru.substack.com/p/how-mesh-vpns-work-wireguard-nat-traversal",
    paragraphs: [
      "Suppose you are sitting on restrictive hostel Wi-Fi, working on a laptop, and you need to query a PostgreSQL database running on a desktop back at home two cities away. Both machines are switched on. Both have healthy outbound internet access. Neither holds a public static IP address.",
      "Getting a direct, encrypted connection between those two machines sounds like it ought to be trivial. After all, the internet has been routing packets globally for decades. Yet if you try to point psql at your home desktop’s address, nothing happens. The two machines might as well sit on different planets.",
      "You can work around this by forwarding a port on your home router, renting a static IP, or standing up a central VPN server and routing every query through a third city. Each workaround buys reachability by giving up something important: security posture, administrative simplicity, or latency.",
      "Modern mesh VPNs—systems like Tailscale, NetBird, and ZeroTier—take a different stance. Instead of forcing every service onto the public internet or funneling all traffic through one choke point, they construct an overlay network: a private, encrypted virtual network layered cleanly on top of the messy public internet.",
    ],
  },
  {
    id: "hyperbolic-embeddings-curved-space",
    issue: 11,
    title: "Hyperbolic Embeddings",
    subtitle: "Why Some Networks Are Better Represented in Curved Space",
    category: "AI & Data",
    author: "DevClub NSTXRU",
    publishedAt: "2026-12-22",
    readingTime: "45 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!MhCs!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1136c59e-cc67-4852-b92a-94447ee6adaf_2048x1248.png",
    url: "https://devclubnstru.substack.com/p/hyperbolic-embeddings-curved-space",
    paragraphs: [
      "Here’s a search result I’d send back to the engineer who built it. I give a catalogue a fountain pen and ask which of two labels is its parent. The choices are “pen” and “stapler.” The system picks staplers. Its arithmetic is impeccable.",
      "I set up this little failure with three points and a ruler. The stapler is 0.219 units from the fountain pen. The pen is 0.300 units away. In a few pages we’ll measure the very same points again, without moving any of them, and “pen” will win. Both answers follow from their respective definitions of distance.",
      "An embedding gives each object an address made of numbers. A search system can compare those addresses instead of traversing the catalogue every time. That bargain leaves the engineer with a surprisingly consequential choice. What should count as a short trip between two addresses?",
      "Hierarchical networks grow exponentially with depth, while flat Euclidean space expands polynomially. Moving into negatively curved hyperbolic space gives trees the geometric room they actually need.",
    ],
  },
  {
    id: "any-ps5",
    issue: 10,
    title:
      "A PS5 Game Isn’t a PC Game. So How Can It Run on One Without Emulating the Console?",
    subtitle:
      "In October 2026, a contributor reported that the PS5 version of Dead Cells had reached its first area of gameplay on a Linux PC running AnyPS5.",
    category: "Systems",
    author: "DevClub NSTXRU",
    publishedAt: "2026-12-15",
    readingTime: "25 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!TzmA!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd764391d-f73e-42a5-83d5-ca8d2246ebf5_1536x1024.png",
    url: "https://devclubnstru.substack.com/p/any-ps5",
    paragraphs: [
      "In October 2026, a contributor reported that the PS5 version of Dead Cells had reached its first area of gameplay on a Linux PC running AnyPS5. It was an early bring-up, not a demonstration of a fully playable game, but it raises an interesting question: how does PS5 game code run on a PC without the PC emulating the entire console?",
      "AnyPS5 isn’t the only project working on this problem. SharpEmu, for example, reports that it can load real PS5 game executables, execute their CPU instructions natively and partially handle GPU functionality. What caught my attention about AnyPS5 was the route it takes to get there.",
      "AnyPS5 relinks a game’s executable into a format the host operating system can load, then provides replacement system libraries and translates the console’s graphics work for the PC.",
      "That involves several different areas of systems engineering: executable loading, binary linking, operating-system compatibility, GPU command processing and shader compilation.",
    ],
  },
  {
    id: "figma-multiplayer-crdt-architecture",
    issue: 9,
    title: "Why Figma Said No to Operational Transformation",
    subtitle:
      "How Figma made multiplayer editing feel instant with a server-ordered, CRDT-inspired sync protocol and a C++ editor that runs in the browser as WebAssembly and draws through WebGL.",
    category: "Product",
    author: "DevClub NSTXRU",
    publishedAt: "2026-12-08",
    readingTime: "21 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!M6FV!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8b8ff52e-136c-4a48-a2ff-74819b3f44b8_936x528.png",
    url: "https://devclubnstru.substack.com/p/figma-multiplayer-crdt-architecture",
    paragraphs: [
      "Imagine it’s the night before the college fest. Riya and Kabir are finishing the poster in Figma, each on their own laptop, both inside the same file.",
      "Riya grabs the “DevClub Fest” title and drags it to the left. At the same moment, Kabir selects that same title and changes its colour to orange.",
      "On both screens, the title ends up on the left and orange. Neither of them saw it jump back, and neither waited for a spinner. Riya’s cursor never lagged behind her mouse, even though her hostel Wi-Fi was doing what hostel Wi-Fi does.",
      "That experience rests on two engineering decisions. For syncing, Figma skipped operational transformation, the technique behind Google Docs, and built a simpler protocol around its own document model and its own server. For the editor, it wrote the core in C++ compiled to WebAssembly drawing through WebGL.",
    ],
  },
  {
    id: "kyverno-kubernetes-e2e-gate",
    issue: 8,
    title: "Kyverno Guards Kubernetes. Who Guards Kyverno?",
    subtitle:
      "A broken main branch, a wall of green checks, and the engineering idea behind a signal that people can trust",
    category: "Infrastructure",
    author: "DevClub NSTXRU",
    publishedAt: "2026-12-01",
    readingTime: "13 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!G7KS!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8d657dd7-7a9d-4ca4-bce1-6b192f73a643_900x336.png",
    url: "https://devclubnstru.substack.com/p/kyverno-kubernetes-e2e-gate",
    paragraphs: [
      "Imagine that you change a few lines in one of the largest open source projects in the Kubernetes world. You open a pull request. Every check turns green. A maintainer reads your code, approves it, and merges it.",
      "Everything seems normal. But the project was already broken before you arrived, and nothing on your screen told you.",
      "You did nothing wrong. The maintainer did nothing wrong. The tests that found the problem had done their job too. The result was simply in a place where nobody who merged code would see it.",
      "Why would a careful project work like that? Because finding a failure and showing a failure are two different jobs. A test can fail correctly, many times, and change nothing, if the result never reaches the person who makes the next decision.",
    ],
  },
  {
    id: "why-google-maps-lies-uber-h3",
    issue: 7,
    title: "Your Map Is Lying to You: How Uber Reimagined Geospatial Indexing",
    subtitle:
      "How Uber turned a geometric problem into a smarter way of organising geographical data.",
    category: "AI & Data",
    author: "DevClub NSTXRU",
    publishedAt: "2026-11-24",
    readingTime: "14 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!3CF9!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4904532b-0038-429d-aa0c-07b17440ac7c_1536x1024.png",
    url: "https://devclubnstru.substack.com/p/why-google-maps-lies-uber-h3",
    paragraphs: [
      "Imagine it’s raining. You’re running late, so you open Uber to book a ride.",
      "The estimated fare is higher than you expected. You check with a friend who lives a few streets away. They’re booking around the same time, but their experience looks completely different.",
      "Your first thought might be surge pricing. But behind that one number is a much bigger engineering question: how do you partition an entire spherical planet into cells that let matching engines reason cleanly about distance?",
      "Hexagonal spatial indexing in H3 gives every neighbor an equidistant center, avoiding the diagonal distortion that square grids introduce.",
    ],
  },
  {
    id: "why-google-docs-doesnt-wait-for-server",
    issue: 6,
    title: "Why Google Docs Doesn’t Wait for the Server",
    subtitle:
      "The engineering behind instant edits, real-time collaboration, and the illusion of zero latency.",
    category: "Product",
    author: "DevClub NSTXRU",
    publishedAt: "2026-11-17",
    readingTime: "15 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!dXjq!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F00f0f32e-e5a2-4129-9991-086e7ad2ef6f_932x308.png",
    url: "https://devclubnstru.substack.com/p/why-google-docs-doesnt-wait-for-server",
    paragraphs: [
      "You’re on a train, typing a report in a shared document. The signal drops to one bar, then to none. You keep typing anyway, and the words keep appearing on the screen as if you were sitting at your desk on fast Wi-Fi.",
      "Nothing about that feels like an achievement. You don’t think about it at all. But it depends on a decision made long before you opened the document: the server doesn’t get to be the first to hear about your keystrokes.",
      "Now imagine the alternative. Every letter you type travels to the server, gets checked and confirmed, and travels back before it appears on your screen. Typing stops feeling like writing and starts feeling like sending commands across town.",
      "Optimistic local mutation paired with operational transformation gives writers immediate keystroke feedback while converging all collaborators on one canonical history.",
    ],
  },
  {
    id: "anthropic-ran-out-of-git",
    issue: 5,
    title: "Anthropic Ran Out of Git",
    subtitle:
      "How a 100 GB monorepo and 25 million daily checkouts forced a rethink of source control.",
    category: "Infrastructure",
    author: "DevClub NSTXRU",
    publishedAt: "2026-11-10",
    readingTime: "19 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!i81i!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc5e4b57a-2c8c-4b4b-85a8-f00b84365c6d_1672x941.png",
    url: "https://devclubnstru.substack.com/p/anthropic-ran-out-of-git",
    paragraphs: [
      "For most of Git’s history, the interesting question was: how do we let developers collaborate safely across machines, branches, and time zones? Git answered that question exceptionally well. Every clone is a complete repository.",
      "But Anthropic’s engineering team recently confronted a different question: what happens when the clients are not primarily human developers, but thousands of online agents and CI jobs?",
      "In May 2026, Anthropic merged roughly 2,500 changes per day into its monorepo. By September, that number had exceeded 30,000 per day. Main-branch history approached 100 GB, and CI alone performed around 25 million checkouts per day.",
      "At that scale, operating Git looked less like distributed version control and more like an elaborate caching problem—prompting a custom server-coordinated virtualized source system.",
    ],
  },
  {
    id: "why-netflix-kills-its-own-servers",
    issue: 4,
    title: "Why Netflix Deliberately Kills Its Own Production Servers",
    subtitle:
      "Chaos Monkey, cascading failures, and the engineering idea behind systems that survive when things go wrong",
    category: "Infrastructure",
    author: "4BHI",
    publishedAt: "2026-11-03",
    readingTime: "16 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!18ec!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe12f0be9-76f8-486a-86c9-6ca01fb78697_2048x1109.png",
    url: "https://devclubnstru.substack.com/p/why-netflix-kills-its-own-servers",
    paragraphs: [
      "Imagine you’re watching Netflix on a Friday night. Millions of other people are doing the same thing. Everything seems normal.",
      "But somewhere inside the infrastructure supporting that experience, a program selects a perfectly healthy production server and terminates it.",
      "The server wasn’t malfunctioning. Netflix wasn’t under attack. The failure was deliberate.",
      "Instead of hoping failover code works during an unexpected outage at 3 a.m., Chaos Monkey exercises failure recovery during business hours when engineers are awake to harden weak assumptions.",
    ],
  },
  {
    id: "stripe-minions-ai-coding-agents",
    issue: 3,
    title:
      "How do you get AI agents to write code at scale, and actually trust the result?",
    subtitle: "The Engineering Behind Unattended AI Coding at Scale",
    category: "AI & Data",
    author: "DevClub NSTXRU",
    publishedAt: "2026-10-27",
    readingTime: "7 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!xOOe!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe6eab6aa-06a8-4476-b79a-96567179f44e_1657x798.png",
    url: "https://devclubnstru.substack.com/p/stripe-minions-ai-coding-agents",
    paragraphs: [
      "Generating a new application from scratch and changing a mature codebase are two very different problems. In a large repository, a function rarely exists in isolation; it depends on shared abstractions, database queries, service contracts, and tests accumulated over years.",
      "That is a particularly serious constraint at Stripe, where plausible looking code is never enough—every change must fit the existing system and pass deterministic validation.",
      "The real engineering challenge is letting unattended agents execute inside sandboxed, hermetic development environments with fast lint, typecheck, and targeted test feedback loops.",
      "With strict CI guardrails and scoped permissions, parallel agent runs turn idle review queues into reviewable, verifiable pull requests.",
    ],
  },
  {
    id: "canvas-flow",
    issue: 2,
    title:
      "Under the Hood of CanvasFlow: How We Built a Dual-Engine Platform for Forms and Live Sessions",
    subtitle:
      "A unified dual-engine platform for asynchronous structured forms and low-latency live classroom sessions.",
    category: "Product",
    author: "DevClub NSTXRU",
    publishedAt: "2026-10-24",
    readingTime: "11 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!1WdG!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F922f004c-ded7-4902-b05f-0dcc1222d82b_1448x1086.png",
    url: "https://devclubnstru.substack.com/p/canvas-flow",
    paragraphs: [
      "For us, the recurring pain point was the constant friction of juggling different interactive tools during workshops and training sessions. We found ourselves endlessly bouncing between Google Forms for collecting structured response data and Mentimeter for real-time engagement and quizzes.",
      "Managing limits, manually hacking data workflows together, and context-switching between separate interfaces got exhausting, fast.",
      "That friction sparked the idea for CanvasFlow, a unified, single-interface application designed to build forms, capture asynchronous responses, and run highly interactive live sessions.",
      "Separating the durable form-submission pipeline from the ephemeral WebSocket live-poll fanout keeps both modes fast and predictable.",
    ],
  },
  {
    id: "the-geographically-distributed-database",
    issue: 1,
    title:
      "The Geographically Distributed Database That Solved Distributed Transactions",
    subtitle:
      "How do you make a database work across continents without losing a single transaction?",
    category: "Architecture",
    author: "DevClub NSTXRU",
    publishedAt: "2026-10-20",
    readingTime: "29 min read",
    coverImage:
      "https://substackcdn.com/image/fetch/$s_!n8bE!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6e959f8f-ec2f-45b7-9931-2394181d9872_1774x887.png",
    url: "https://devclubnstru.substack.com/p/the-geographically-distributed-database",
    paragraphs: [
      "Before we get into CockroachDB, we need to talk about something that sounds a lot less exciting than it actually is: database transactions.",
      "Think about what a database does. At its simplest, it stores facts and lets applications read or change them. Your bank uses one to keep track of your money; an online store uses them to track orders and payments.",
      "The moment multiple machines across continents attempt concurrent reads and writes, single-node locking breaks down unless consensus protocols and hybrid logical clocks coordinate ordering.",
      "Combining Raft consensus ranges with serializable isolation gives multi-region services transactional correctness even when an entire data center drops offline.",
    ],
  },
];
