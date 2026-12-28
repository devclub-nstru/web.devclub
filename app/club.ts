export const organization = "https://github.com/devclub-nstru";
export const contact = "softwaredevg.club@rishihood.edu.in";
export const discord = "https://discord.com/invite/F2a9ceq7ss";
export const communityGuide = organization + "#-join-devclub-community";

export const projects = [
  {
    name: "DevClub UI",
    repo: "component_library",
    title: "Build an animated interface",
    description:
      "Try the checklist, then explore the club’s React components for Next.js. The studio lets you adjust the controls and inspect the source before adding a component to your project.",
    tags: ["TypeScript", "React", "Tailwind CSS"],
    action: "Open the studio",
    url: "https://ui.devclubxnst.com/",
    color: "bg-violet-700",
    border: "border-violet-700",
  },
  {
    name: "Async Node",
    repo: "Async_node",
    title: "Connect events to actions",
    description:
      "Async Node connects webhooks, schedules and third-party tools. Run a local example to see how a new issue could turn into a notification for a maintainer.",
    tags: ["Workflows", "Webhooks", "Cron"],
    action: "Read the README",
    url: organization + "/Async_node#readme",
    color: "bg-teal-700",
    border: "border-teal-700",
  },
  {
    name: "YASML",
    repo: "YASML_experimental",
    title: "Keep views in sync",
    description:
      "YASML is the club’s experimental JavaScript state management library. In this example, changing a single value updates both the counter and its state preview.",
    tags: ["JavaScript", "State management"],
    action: "Browse issues",
    url: organization + "/YASML_experimental/issues",
    color: "bg-blue-700",
    border: "border-blue-700",
  },
] as const;
