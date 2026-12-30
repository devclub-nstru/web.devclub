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
];
