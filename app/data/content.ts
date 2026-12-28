import { organization, contact, projects, discord } from "./club";
import type { Shortcut } from "@/app/components/ui/icons";

export const github = organization;
const campusProjects = "https://github.com/nst-sdc";
const newsletter = "https://devclubnstru.substack.com/";
const dojo = campusProjects + "/open-source-dojo";
const email = "mailto:" + contact + "?subject=Joining%20DevClub%20NST%20RU";

export const left: Shortcut[] = ["About", "Projects", "Events", "Resources"];
export const right: Shortcut[] = [
  "Community",
  "Newsletter",
  "Campus",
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
      "We’re a student developer community at Newton School of Technology, Rishihood University. We learn together by building open-source software, reviewing each other’s work and sharing what we discover.",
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
      ["Cluster Watch · GPU monitoring", campusProjects + "/cluster-watch"],
      ["All repositories", github + "?tab=repositories"],
    ],
  },
  Events: {
    description:
      "We host coding workshops and hackathons on campus. No upcoming dates are listed here yet. Ask the club about the next session.",
    links: [
      [
        "Ask about events",
        "mailto:" + contact + "?subject=Upcoming%20DevClub%20events",
      ],
    ],
  },
  Resources: {
    description:
      "New to open source? Practice your first pull request in the club’s Dojo, then try a real issue.",
    links: [
      ["Open Source Dojo", dojo],
      ["GitHub Skills", "https://skills.github.com/"],
      ["Club repositories", github],
    ],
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
  Campus: {
    description:
      "Find us at Newton School of Technology, Rishihood University in Sonipat, Haryana.",
    links: [["Rishihood University", "https://rishihood.edu.in/"]],
  },
  FAQ: {
    description: "Wondering where to start?",
    links: [["Contact the club", email]],
  },
};
