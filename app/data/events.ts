export type ClubEvent = {
  title: string;
  start: string;
  end?: string;
  kind: "Hackathon" | "Masterclass" | "Community";
  venue: string;
  time?: string;
  details: string;
  link?: [string, string];
};

export const events: ClubEvent[] = [
  {
    title: "Hacktoberfest Hack Day",
    start: "2026-10-31",
    kind: "Hackathon",
    venue: "Rishihood University, Sonipat",
    details:
      "More than 250 teams spent 12 hours building overnight. The Sonipat edition focused on open-source AI and experimenting with open-weight models.",
    link: [
      "MLH event listing",
      "https://events.mlh.com/events/15017-hacktoberfest-hack-day-sonipat-x-rishihood-university",
    ],
  },
  {
    title: "Blackbox bootcamp Q&A",
    start: "2026-09-04",
    kind: "Community",
    venue: "Mini Auditorium",
    time: "8 pm",
    details:
      "An introduction to DevClub’s ten-week bootcamp. Students could ask how to choose a learning path on Blackbox and turn each module into a hands-on project.",
  },
  {
    title: "Codespire Hackathon · Phase 2",
    start: "2026-05-15",
    end: "2026-05-17",
    kind: "Hackathon",
    venue: "Online",
    time: "4 pm start and deadline",
    details:
      "Teams of three to five chose one engineering problem and submitted a working prototype or demo for review by Codespire Solutions India.",
  },
  {
    title: "Building AI agents",
    start: "2026-02-03",
    kind: "Masterclass",
    venue: "Mini Auditorium",
    time: "6:30–8:30 pm",
    details:
      "Yogesh Huja led the Intel × Gignaati Innovation Masterclass on designing, orchestrating and deploying AI agents. Presented by Cosanostra and DevClub.",
  },
  {
    title: "GENIAL & DCODE awards",
    start: "2025-10-10",
    kind: "Masterclass",
    venue: "A314, Mini Auditorium",
    time: "6–7 pm",
    details:
      "A session on generative entrepreneurship, innovation and leadership, followed by the DCODE hackathon prize distribution.",
  },
  {
    title: "DCODE open discussion",
    start: "2025-10-05",
    kind: "Community",
    venue: "Main Auditorium",
    time: "4–6 pm",
    details:
      "A panel with Łukasz Górnicki, Tanmay and Siddharth gave hackathon participants a chance to ask questions after the overnight build.",
  },
  {
    title: "DCODE 2025",
    start: "2025-10-04",
    end: "2025-10-05",
    kind: "Hackathon",
    venue: "Main Auditorium kickoff",
    time: "4 pm kickoff",
    details:
      "Łukasz Górnicki opened the hackathon. Teams built for 16 hours, from 5 pm to 9 am, before the first round of evaluations on Sunday.",
  },
];

const campusClock = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Kolkata",
});
export const campusToday = () => campusClock.format(new Date());
export const onDay = (event: ClubEvent, day: string) =>
  event.start <= day && day <= (event.end ?? event.start);

export function formatDate(
  day: string,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  },
) {
  return new Date(day).toLocaleDateString("en-GB", {
    ...options,
    timeZone: "UTC",
  });
}
