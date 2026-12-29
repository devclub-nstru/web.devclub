import { useDesktop } from "@/app/context/desktop-state";
const illustrations = {
  About: (
    <>
      <path fill="#fff0ce" d="M8 16h24v19H8z" />
      <path fill="#ff824d" d="M2 18 20 3l18 15-3 4-15-12L5 22z" />
      <path fill="#70c9c4" d="M16 35V24h8v11" />
    </>
  ),
  Projects: (
    <>
      <path fill="#f99c24" d="M3 33V7h13l4 5h16v21Z" />
      <path fill="#fffbe8" d="M7 14h26v14H7z" />
      <path fill="#ffcf53" d="m3 34 4-16h31l-4 16Z" />
      <path d="m18 23-4 3 3 3m8-6 3 3-4 3" fill="none" />
    </>
  ),
  Events: (
    <>
      <rect x="4" y="7" width="32" height="29" rx="4" fill="#fff9df" />
      <path fill="#fb6652" d="M4 16v-6q0-3 4-3h24q4 0 4 3v6Z" />
      <path d="M12 4v6m16-6v6M11 22h3m5 0h3m5 0h2M11 29h3m5 0h3" />
    </>
  ),
  Resources: (
    <>
      <path fill="#89c2ff" d="M3 8q9-3 17 2 8-5 17-2v25q-9-3-17 2-8-5-17-2Z" />
      <path
        fill="#fff8de"
        d="M6 5q8-2 14 3 6-5 14-3v24q-8-2-14 4-6-6-14-4Zm14 3v24"
      />
      <path stroke="#fa7340" strokeWidth="4" d="M28 6v11" />
    </>
  ),
  Community: (
    <>
      <path
        fill="#ad97f9"
        d="M6 6h22q4 0 4 4v13q0 4-4 4H14l-8 6v-6q-4 0-4-4V10q0-4 4-4Z"
      />
      <path
        fill="#fff7dd"
        d="M18 16h16q4 0 4 4v9q0 3-4 3v5l-7-5h-9q-4 0-4-4v-8q0-4 4-4Z"
      />
      <path d="M20 24h1m5 0h1m5 0h1" />
    </>
  ),
  Newsletter: (
    <>
      <rect x="2" y="9" width="36" height="25" rx="3" fill="#ffe2a1" />
      <path fill="#fff6da" d="m3 32 17-13 17 13ZM3 10l17 14 17-14Z" />
      <circle cx="33" cy="9" r="6" fill="#ff6543" />
    </>
  ),
  Campus: (
    <>
      <path fill="#f3ad74" d="M6 15h28v17H6z" />
      <path
        fill="#fff4d9"
        d="M2 15 20 4l18 11ZM3 32h34v4H3Zm6-16h4v16H9Zm9 0h4v16h-4Zm9 0h4v16h-4Z"
      />
    </>
  ),
  Cloud: (
    <>
      <path
        fill="#e3f0ff"
        d="M10 26h20c3.3 0 6-2.5 6-5.7 0-2.9-2.2-5.3-5-5.7C30.1 10.7 26.7 8 22.5 8c-4 0-7.4 2.4-8.7 5.9-.8-.2-1.7-.4-2.8-.4-3.9 0-7 3-7 6.7C4 23.4 6.6 26 10 26Z"
      />
      <rect x="11" y="22" width="18" height="10" rx="3" fill="#fff8de" />
      <circle cx="15.5" cy="27" r="1" fill="#343127" stroke="none" />
      <path d="M19.5 27h5.5" />
    </>
  ),
  FAQ: (
    <>
      <circle cx="20" cy="20" r="17" fill="#78caed" />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        d="M14 15a6 6 0 1 1 9 5q-3 1-3 4m0 5v.2"
      />
    </>
  ),
  Trash: <TrashIcon />,
};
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
      <path fill={full ? "#c2dfd7" : "#e5eee6"} d="M7 11h26l-3 25H10Z" />
      <path d="m14 17 1 13m5-13v13m6-13-1 13" />
      <path
        data-lid=""
        className="origin-[5px_11px] transition-transform duration-200 ease-settle motion-safe:group-data-receiving:-translate-y-1 motion-safe:group-data-receiving:-rotate-45"
        fill="#bfcacc"
        d="M4 7h11V4h10v3h11v5H4Z"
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
      stroke="#343127"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {illustrations[name]}
    </svg>
  );
}
export function Glyph({
  name,
}: {
  name:
    | "chart"
    | "ticket"
    | "pulse"
    | "mail"
    | "open"
    | "rename"
    | "trash"
    | "undo"
    | "refresh"
    | "sort"
    | "grid"
    | "chevron"
    | "search"
    | "minimize"
    | "maximize"
    | "restore"
    | "external"
    | "close"
    | "menu"
    | "github";
}) {
  const paths = {
    chart: "M3 20V10h4v10ZM10 20V4h4v16ZM17 20v-7h4v7Z",
    ticket: "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4ZM15 6v2m0 3v2m0 3v2",
    pulse: "M2 12h5l3-8 4 16 3-8h5",
    mail: "M3 5h18v14H3ZM3 6l9 7 9-7",
    open: "M3 18V5h7l2 3h8v3M3 19l3-8h16l-3 8H3Z",
    rename: "M4 16 16 4a2.83 2.83 0 0 1 4 4L8 20l-5 1 1-5ZM14 6l4 4",
    trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
    undo: "M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2",
    refresh: "M20 11a8 8 0 1 0-2 6M20 4v7h-7",
    sort: "M4 5h11M4 10h8M4 15h5M17 9v11m-4-4 4 4 4-4",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    chevron: "m9 6 6 6-6 6",
    search: "M21 21l-5-5a8 8 0 1 0-.01.01",
    minimize: "M6 12h12",
    maximize:
      "M8 5.5h8A2.5 2.5 0 0 1 18.5 8v8a2.5 2.5 0 0 1-2.5 2.5H8A2.5 2.5 0 0 1 5.5 16V8A2.5 2.5 0 0 1 8 5.5Z",
    restore:
      "M6.5 8.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM8.5 8.5V6.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-2",
    external: "M5 19 19 5M6 5h13v13",
    close: "M7 7l10 10M17 7L7 17",
    menu: "M3 6h18M3 12h18M3 18h18",
    github:
      "M12 1a11 11 0 0 0-3.5 21.4c.55.1.75-.24.75-.53v-2.06c-3.06.66-3.7-1.3-3.7-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.45-.28-5.02-1.22-5.02-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.52 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.71.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.04c0 .29.2.64.76.53A11 11 0 0 0 12 1",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5 shrink-0"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="currentColor"
      strokeWidth={name === "github" ? 0 : 2}
      fill={name === "github" ? "currentColor" : "none"}
    >
      <path d={paths[name]} />
    </svg>
  );
}
