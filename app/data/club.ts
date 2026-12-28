export const organization = "https://github.com/devclub-nstru";
export const contact = "softwaredevg.club@rishihood.edu.in";
export const discord = "https://discord.com/invite/F2a9ceq7ss";
export const communityGuide = organization + "#-join-devclub-community";

export const productPillars = [
  {
    icon: "Campus",
    title: "Build for campus",
    description:
      "Start with a problem students can show you, like a slow check-in queue at a festival. Try a small fix and ask the people using it what changed.",
  },
  {
    icon: "Community",
    title: "Review code together",
    description:
      "Share a draft with a teammate. Ask them to try an unexpected input or trace how data moves through the feature.",
  },
  {
    icon: "Resources",
    title: "Design for more people",
    description:
      "Test a component in a narrow window, navigate it with a keyboard and check that it works with reduced motion.",
  },
  {
    icon: "Projects",
    title: "Work in public",
    description:
      "Link the issue to your pull request. Include a short example so the next contributor can understand and test your change.",
  },
] as const;

export const showcaseSets = [
  {
    leftTitle: "Tools we build with",
    leftItems: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Motion",
      "Supabase",
      "Playwright",
      "GitHub",
    ],
    rightTitle: "Club and campus projects",
    rightItems: [
      "DevClub UI",
      "Async Node",
      "YASML",
      "Open Source Tracker",
      "Tekron Check-in",
      "Cluster Watch",
      "Open Source Dojo",
      "Campus Tools",
    ],
  },
  {
    leftTitle: "Stack & infrastructure",
    leftItems: [
      "Vercel",
      "Docker",
      "Node.js",
      "PostgreSQL",
      "TypeScript",
      "Next.js",
      "Playwright",
      "GitHub",
    ],
    rightTitle: "Campus projects and libraries",
    rightItems: [
      "DevClub UI",
      "Open Source Dojo",
      "Async Node",
      "Open Source Tracker",
      "Cluster Watch",
      "YASML",
      "Tekron Check-in",
      "Campus Tools",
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
      "Introduce yourself in Discord or email the club with your year, what you’re learning and a project you’d like to explore. You can use the introduction builder above.",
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
    border: "border-[#8652ac]",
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
    border: "border-teal-700",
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
    border: "border-blue-700",
  },
] as const;
