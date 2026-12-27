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
  Trash: (
    <>
      <path fill="#e5eee6" d="M7 11h26l-3 25H10Z" />
      <path fill="#bfcacc" d="M4 7h11V4h10v3h11v5H4Z" />
      <path d="m14 17 1 13m5-13v13m6-13-1 13" />
    </>
  ),
};
export type Shortcut = keyof typeof illustrations;
export function Icon({ name }: { name: Shortcut }) {
  return (
    <svg
      aria-hidden="true"
      className="size-9 shrink-0 drop-shadow-[0_1px_1px_#24341440]"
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
