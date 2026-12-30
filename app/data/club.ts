export const organization = "https://github.com/devclub-nstru";
export const contact = "softwaredevg.club@rishihood.edu.in";
export const discord = "https://discord.com/invite/F2a9ceq7ss";
export const communityGuide = organization + "#-join-devclub-community";

export const showcaseSets = [
  {
    title: "Tools we build with",
    tools: [
      ["TypeScript", "https://www.typescriptlang.org/docs/"],
      ["Next.js", "https://nextjs.org/docs"],
      ["Rust", "https://doc.rust-lang.org/"],
      ["GraphQL", "https://graphql.org/learn/"],
      ["Turborepo", "https://turborepo.com/docs"],
      ["Playwright", "https://playwright.dev/docs/intro"],
    ],
  },
  {
    title: "Stack & infrastructure",
    tools: [
      ["Kubernetes", "https://kubernetes.io/docs/"],
      ["Docker", "https://docs.docker.com/"],
      ["PostgreSQL", "https://www.postgresql.org/docs/"],
      ["Redis", "https://redis.io/docs/"],
      ["Terraform", "https://developer.hashicorp.com/terraform/docs"],
      ["Cloudflare", "https://developers.cloudflare.com/"],
    ],
  },
] as const;

export const sprintSteps = [
  {
    title: "Pick an issue",
    description: "Describe the problem and agree on what a fix should do.",
    stage: "Issue",
    example: "One ticket, two scans",
    detail:
      "A volunteer taps Check in twice on a slow connection. The attendance count goes up by two.",
    result: "Count each ticket once",
  },
  {
    title: "Build and review",
    description: "Open a draft pull request and ask a teammate to test it.",
    stage: "Pull request",
    example: "Guard against repeat scans",
    detail:
      "Disable the button while the request runs. On the server, accept only one check-in per ticket.",
    result: "Test with a second scan",
  },
  {
    title: "Ship and document",
    description: "Merge the change and explain what users can expect.",
    stage: "Release notes",
    example: "A clearer check-in screen",
    detail:
      "Volunteers now see “Already checked in” on a repeat scan. The attendance count stays the same.",
    result: "Two scans, one attendee",
  },
] as const;

export const newcomerQuestions = [
  {
    question: "How do I join DevClub?",
    answer:
      "Introduce yourself in Discord or email the club with your year, what you’re learning and a project you’d like to explore.",
  },
  {
    question: "Where can I find the next workshop?",
    answer:
      "Check Discord for announcements or use the events link in the campus section to ask the team about dates and preparation.",
  },
  {
    question: "Do I need prior open-source experience?",
    answer:
      "No. Start by running a project locally and following its README. If a step is missing, a documentation fix can be your first pull request.",
  },
  {
    question: "What kind of products can I help build?",
    answer:
      "Try a React component in DevClub UI, explore workflow automation in Async Node or experiment with JavaScript state in YASML.",
  },
  {
    question: "Can I contribute without writing code?",
    answer:
      "Yes. Test a feature on your phone, suggest clearer wording or share a design. Include a screenshot and describe what you expected to happen.",
  },
  {
    question: "Where should I ask for help?",
    answer:
      "Share the issue link in Discord with the steps you tried and where you got stuck. Leave out passwords, API keys and personal details.",
  },
] as const;

export const projects = [
  {
    name: "DevClub UI",
    repo: "component_library",
    exercise:
      "Follow the README to launch the studio. Pick a component and compare its keyboard and pointer interactions.",
    title: "Build an animated interface",
    description:
      "Try the checklist, then open DevClub UI to customize React components and copy the code into a Next.js project.",
    tags: ["TypeScript", "React", "Tailwind CSS"],
    action: "Open the studio",
    url: "https://ui.devclubxnst.com/",
    color: "bg-[#8652ac]",
  },
  {
    name: "Async Node",
    repo: "Async_node",
    exercise:
      "Start with the README and trace a workflow from its trigger to the final action. Use a sample event without personal data.",
    title: "Connect events to actions",
    description:
      "Async Node connects webhooks and scheduled tasks. Step through a sample workflow that labels an issue and alerts the team.",
    tags: ["Workflows", "Webhooks", "Cron"],
    action: "Read the README",
    url: organization + "/Async_node#readme",
    color: "bg-teal-700",
  },
  {
    name: "YASML",
    repo: "YASML_experimental",
    exercise:
      "Read the design proposal and sketch how a state change could reach two subscribers.",
    title: "Keep views in sync",
    description:
      "YASML is a state management prototype. Its README points to Repplix for later work. Try the counter to see two views share one value.",
    tags: ["JavaScript", "State management"],
    action: "Browse issues",
    url: organization + "/YASML_experimental/issues",
    color: "bg-blue-700",
  },
] as const;
