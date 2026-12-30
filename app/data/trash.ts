export type TrashIconKind =
  | "pdf"
  | "doc"
  | "folder"
  | "video"
  | "deck"
  | "canvas"
  | "calendar"
  | "mascot"
  | "locked";

export type TrashFileSection = "recent" | "archive";

export type TrashFile = {
  id: string;
  name: string;
  section: TrashFileSection;
  icon: TrashIconKind;
};

export const trashFiles: readonly TrashFile[] = [
  {
    id: "whitepaper-final",
    name: "Copy of pitch (2) - final FINAL.docx.pdf",
    section: "recent",
    icon: "pdf",
  },
  {
    id: "quick-calls-script",
    name: "quick calls script.txt",
    section: "recent",
    icon: "doc",
  },
  {
    id: "cursed-whiteboard-pics",
    name: "4am whiteboard pics",
    section: "recent",
    icon: "folder",
  },
  {
    id: "demo-works-once",
    name: "demo_works_once.mov",
    section: "recent",
    icon: "video",
  },
  {
    id: "uber-for-dogs-deck",
    name: "Uber_for_dogs_pitch.ppt",
    section: "recent",
    icon: "deck",
  },
  {
    id: "long-term-contract",
    name: "Long Term Contract Template.docx",
    section: "recent",
    icon: "doc",
  },
  {
    id: "synergy-framework",
    name: "Synergy Framework.canvas",
    section: "archive",
    icon: "canvas",
  },
  {
    id: "sync-meeting-invite",
    name: "Sync Meeting Invite.ics",
    section: "archive",
    icon: "calendar",
  },
  {
    id: "spud-ops-mascot",
    name: "spud_ops_v3",
    section: "archive",
    icon: "mascot",
  },
  {
    id: "todo-before-demo",
    name: "todo_before_demo.txt",
    section: "archive",
    icon: "doc",
  },
  {
    id: "website-easter-eggs",
    name: "website easter eggs.md",
    section: "archive",
    icon: "doc",
  },
  {
    id: "gatekeep-industry-report",
    name: "[GATEKEEP] state of prod report.pdf",
    section: "archive",
    icon: "locked",
  },
  {
    id: "ai-slop-tsx",
    name: "ai slop.tsx",
    section: "archive",
    icon: "doc",
  },
];
