import type { TrashIconKind } from "@/app/data/trash";

export function TrashFileIcon({ kind }: { kind: TrashIconKind }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 44"
      fill="none"
      stroke="#382e34"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-11 shrink-0"
    >
      {kind === "pdf" && (
        <>
          <path
            d="M11 5h15l7 7v26a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
            fill="#fffdf7"
          />
          <path d="M26 5v7h7" fill="#efe9d8" />
          <path d="M14 14h8M14 18.5h13" stroke="#858379" strokeWidth="1.5" />
          <rect
            x="8"
            y="22"
            width="28"
            height="12"
            rx="2"
            fill="#d9483b"
            stroke="#382e34"
          />
          <text
            x="22"
            y="30.5"
            fill="#ffffff"
            stroke="none"
            fontSize="7.5"
            fontWeight="700"
            textAnchor="middle"
          >
            PDF
          </text>
        </>
      )}
      {kind === "doc" && (
        <>
          <path
            d="M11 5h15l7 7v26a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
            fill="#fffdf7"
          />
          <path d="M26 5v7h7" fill="#efe9d8" />
          <text
            x="17"
            y="16.5"
            fill="#d9483b"
            stroke="none"
            fontSize="7.5"
            fontWeight="700"
            textAnchor="middle"
          >
            Aa
          </text>
          <path
            d="M14 22h14M14 26.5h14M14 31h14M14 35h10"
            stroke="#595a52"
            strokeWidth="1.5"
          />
        </>
      )}
      {kind === "folder" && (
        <>
          <path
            d="M6 12a3 3 0 0 1 3-3h9l3 3.5h14a3 3 0 0 1 3 3V33a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V12Z"
            fill="#e4b86a"
          />
          <path
            d="M6 16.5h32V33a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V16.5Z"
            fill="#f5ce86"
          />
        </>
      )}
      {kind === "video" && (
        <>
          <rect x="5" y="9" width="34" height="26" rx="2.5" fill="#fffdf7" />
          <path
            d="M6 15h32M6 21h32M6 27h32M6 31h32"
            stroke="#6f7067"
            strokeWidth="1.4"
          />
          <rect x="13" y="13" width="18" height="18" rx="3" fill="#fffdf7" />
          <path d="m19.5 18 7.5 4-7.5 4Z" fill="#d9483b" />
        </>
      )}
    </svg>
  );
}
