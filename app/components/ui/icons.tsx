import { Settings } from "lucide-react";
import { useDesktop } from "@/app/context/desktop-state";
import { useNewsletterIssues } from "@/app/context/newsletter-state";
import type { ReactNode } from "react";
import {
  houseArt,
  folderArt,
  bookArt,
  chatArt,
  calendarArt,
  cloudArt,
  helpArt,
  terminalArt,
  Chart,
  Github,
  MenuBars,
  Restore,
  Maximize,
  Sort,
  Undo,
  Pulse,
  Ticket,
  Mail,
  Folder,
  Pencil,
  Bin,
  RotateCw,
  LayoutGrid,
  ChevronRight,
  Search,
  Minus,
  ArrowUpRight,
  X,
} from "./doodles";
import { ink } from "./doodles/draw";

function shortcut(art: ReactNode) {
  return (
    <g transform="scale(1.66667)" fill="none" strokeWidth="1.45">
      {art}
    </g>
  );
}
const illustrations = {
  About: shortcut(houseArt),
  Projects: shortcut(folderArt),
  Events: shortcut(calendarArt),
  Resources: shortcut(bookArt),
  Terminal: shortcut(terminalArt),
  Community: shortcut(chatArt),
  Newsletter: <NewsletterIcon />,
  Cloud: shortcut(cloudArt),
  FAQ: shortcut(helpArt),
  Trash: <TrashIcon />,
};
function NewsletterIcon() {
  const issues = useNewsletterIssues();
  return (
    <>
      <path
        d="M2 14q0-4 4-4L34 9q4 0 4 4v17q0 4-4 4L6 35q-4 0-4-4Z"
        fill="#ffcf62"
      />
      <path fill="#fff6da" d="M3 33 20 19 37 33ZM3 11Q10 18 20 24L37 10Z" />
      <circle cx="33" cy="9" r="7.5" fill="#ff6543" />
      <text
        x="33"
        y="9.4"
        fill="#fff"
        stroke="none"
        fontSize="8.5"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
      >
        {issues.length}
      </text>
    </>
  );
}
function TrashIcon() {
  const { items } = useDesktop();
  const full = items.some((item) => item.trashed);
  return (
    <g data-full={full}>
      {full && (
        <>
          <path fill="#fff4cb" d="m6 15 1-14 10 2 6 12Z" />
          <path fill="#ff8751" d="M13 15 17-4l10 3-1 16Z" />
          <path fill="#9dd8ff" d="m21 16 4-13 9-3-2 17Z" />
        </>
      )}
      <path
        fill={full ? "#c2dfd7" : "#e5eee6"}
        d="M7 11h26l-2.5 22q0 3-3 3L13 36.5q-3 0-3-3Z"
      />
      <path d="M14 21v2m12-2v2m-9 2q3 5 6 0" />
      <path
        data-lid=""
        className="origin-[5px_11px] transition-transform duration-200 ease-settle motion-safe:group-data-receiving:-translate-y-1 motion-safe:group-data-receiving:-rotate-45"
        fill="#89ddc1"
        d="M4 7h10q0-4 3-4h6q3 0 3 4l10-.5V12L4 13Z"
      />
    </g>
  );
}
export type Shortcut = keyof typeof illustrations;
export function Icon({ name }: { name: Shortcut }) {
  return (
    <svg
      aria-hidden="true"
      className="size-9 shrink-0 overflow-visible drop-shadow-[0_1px_1px_#24341440]"
      viewBox="0 0 40 40"
      stroke={ink}
      strokeWidth="2.3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {illustrations[name]}
    </svg>
  );
}
const glyphs = {
  settings: Settings,
  chart: Chart,
  ticket: Ticket,
  pulse: Pulse,
  mail: Mail,
  open: Folder,
  rename: Pencil,
  trash: Bin,
  undo: Undo,
  refresh: RotateCw,
  sort: Sort,
  grid: LayoutGrid,
  chevron: ChevronRight,
  search: Search,
  minimize: Minus,
  maximize: Maximize,
  restore: Restore,
  external: ArrowUpRight,
  close: X,
  menu: MenuBars,
  github: Github,
};
export function Glyph({ name }: { name: keyof typeof glyphs }) {
  const Symbol = glyphs[name];
  return <Symbol className="size-5 shrink-0" />;
}
