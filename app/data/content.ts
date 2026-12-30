import { organization, contact, projects, discord } from "./club";
import { campusOrganization as campusProjects } from "./projects";
import type { Shortcut } from "@/app/components/ui/icons";

export const github = organization;

const newsletter = "https://devclubnstru.substack.com/";
const dojo = campusProjects + "/open-source-dojo";
const email = "mailto:" + contact + "?subject=Joining%20DevClub%20NST%20RU";

export const left: Shortcut[] = [
  "About",
  "Projects",
  "Events",
  "Resources",
  "Terminal",
];
export const right: Shortcut[] = [
  "Community",
  "Newsletter",
  "Cloud",
  "FAQ",
  "Trash",
];
export const shortcuts = [...left, ...right];

export const sections: Record<
  Exclude<Shortcut, "Trash">,
  { description: string; links?: [string, string][] }
> = {
  About: {
    description:
      "We’re students at Newton School of Technology, Rishihood University. We build open-source tools together, review each other’s code and help new contributors get started.",
    links: [["Meet the club on GitHub", github]],
  },
  Projects: {
    description: "Browse the code behind student projects.",
    links: [
      ...projects.map(({ name, repo }): [string, string] => [
        name,
        organization + "/" + repo,
      ]),
      ["Open Source Tracker", campusProjects + "/Open-Source-Tracker-NST"],
      ["Tekron · Festival check-in", campusProjects + "/tekron-2.0-APK"],
      ["Cluster Watch · CPU monitoring", campusProjects + "/cluster-watch"],
      ["All repositories", github + "?tab=repositories"],
    ],
  },
  Events: {
    description:
      "Explore campus hackathons, masterclasses and community sessions on the DevClub calendar.",
    links: [
      [
        "Ask about events",
        "mailto:" + contact + "?subject=Upcoming%20DevClub%20events",
      ],
    ],
  },
  Resources: {
    description:
      "Explore Git, frontend, backend and DevOps guides with practical exercises from DevClub, campus projects and official documentation.",
    links: [
      ["Open Source Dojo", dojo],
      ["GitHub Skills", "https://skills.github.com/"],
      ["Club repositories", github],
    ],
  },
  Terminal: {
    description:
      "Query DevClub projects, members, events, resources, newsletter issues and FAQs from an interactive terminal.",
    links: [["CLI documentation", github]],
  },
  Community: {
    description:
      "Studying at NST × RU? Email the team with your year, what you’re learning and a project you’d like to work on. You can also start contributing on GitHub.",
    links: [
      ["Ask to join DevClub", email],
      ["Join Discord", discord],
      ["Try a first contribution", dojo],
    ],
  },
  Newsletter: {
    description:
      "Read about the decisions behind the software we build, the trade-offs we made and what broke along the way.",
    links: [["Read DevClub on Substack", newsletter]],
  },
  Cloud: {
    description:
      "Shared cloud storage, deployments and infrastructure tools maintained by DevClub.",
    links: [["Meet the club on GitHub", github]],
  },
  FAQ: {
    description: "Wondering where to start?",
    links: [["Contact the club", email]],
  },
};
