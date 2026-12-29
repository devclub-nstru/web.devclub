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
];
