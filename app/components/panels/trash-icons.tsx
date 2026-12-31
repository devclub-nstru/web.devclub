import { useSite } from "@/app/context/site";
import type { TrashIconKind } from "@/app/data/trash";

export function TrashFileIcon({ kind }: { kind: TrashIconKind }) {
  const { copy } = useSite();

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
            {copy["trash-icons"]["PDF"]}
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
            {copy["trash-icons"]["Aa"]}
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
      {kind === "deck" && (
        <>
          <path d="M10 10h24" strokeWidth="2.4" />
          <rect x="11" y="11" width="22" height="16" rx="1.5" fill="#fffdf7" />
          <path d="m16 27-4 10M28 27l4 10M22 27v7" strokeWidth="2" />
          <path d="M15 21v-3m4 3v-5m4 5v-2m4 2v-6" stroke="#c2410c" />
        </>
      )}
      {kind === "canvas" && (
        <>
          <rect x="7" y="8" width="30" height="28" rx="3" fill="#fffdf7" />
          <path d="M18 16h5v7h4" stroke="#6f7067" strokeWidth="1.5" />
          <rect x="12" y="13" width="6" height="6" rx="1" fill="#ffcf62" />
          <rect x="25" y="20" width="7" height="6" rx="1" fill="#ff8869" />
          <rect x="13" y="24" width="6" height="6" rx="1" fill="#89ddc1" />
        </>
      )}
      {kind === "calendar" && (
        <>
          <rect x="7" y="8" width="30" height="28" rx="5" fill="#fffdf7" />
          <path
            d="M7 13a5 5 0 0 1 5-5h20a5 5 0 0 1 5 5v3H7v-3Z"
            fill="#e66855"
          />
          <rect x="11" y="19" width="22" height="13" rx="2" fill="#e5e8df" />
          <path
            d="M22 21a4 4 0 0 0-4 4v2.5l-1.5 1.5h11L26 27.5V25a4 4 0 0 0-4-4Z"
            fill="#ffcf62"
          />
          <circle cx="22" cy="30.5" r="1.1" fill="#382e34" stroke="none" />
        </>
      )}
      {kind === "mascot" && (
        <>
          <rect x="17" y="8" width="11" height="28" rx="5.5" fill="#e9b957" />
          <rect x="9" y="18" width="9.5" height="18" rx="4.7" fill="#d99a4e" />
          <circle cx="20.5" cy="14" r="1.1" fill="#382e34" stroke="none" />
          <circle cx="24.5" cy="14" r="1.1" fill="#382e34" stroke="none" />
          <path d="M21 17.5q1.5 1.2 3 0" strokeWidth="1.4" />
          <circle cx="12.5" cy="24" r="1" fill="#382e34" stroke="none" />
          <circle cx="15.5" cy="24" r="1" fill="#382e34" stroke="none" />
          <rect x="18" y="30" width="9" height="4" rx="1.5" fill="#fffdf7" />
        </>
      )}
      {kind === "locked" && (
        <>
          <path
            d="M11 5h15l7 7v26a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
            fill="#fffdf7"
          />
          <path d="M26 5v7h7" fill="#efe9d8" />
          <text
            x="17.5"
            y="16.5"
            fill="#382e34"
            stroke="none"
            fontSize="7"
            fontWeight="700"
            textAnchor="middle"
          >
            {copy["trash-icons"]["PDF"]}
          </text>
          <path d="M18 24v-2.5a4 4 0 0 1 8 0V24" strokeWidth="1.8" />
          <rect x="15.5" y="24" width="13" height="10" rx="2" fill="#f3cd61" />
          <circle cx="22" cy="29" r="1.4" fill="#382e34" stroke="none" />
        </>
      )}
    </svg>
  );
}
