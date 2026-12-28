import type { ReactNode } from "react";

export const brandLogos: Record<string, ReactNode> = {
  TypeScript: (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        fill="#fff"
        d="M13.5 11.4H10v7.8H8v-7.8H4.6V9.7h8.9v1.7Zm1.3 6.2c.6.4 1.4.7 2.3.7.9 0 1.4-.4 1.4-.9 0-.6-.5-.8-1.6-1.2-1.5-.5-2.4-1.2-2.4-2.5 0-1.5 1.2-2.5 3.1-2.5 1 0 1.8.2 2.4.5l-.5 1.6c-.5-.3-1.1-.5-1.8-.5s-1.2.3-1.2.8c0 .5.5.8 1.7 1.2 1.6.5 2.4 1.3 2.4 2.5 0 1.5-1.1 2.7-3.4 2.7-1 0-2-.3-2.6-.7l.4-1.7Z"
      />
    </svg>
  ),
  "Next.js": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#111827" />
      <path
        stroke="#fff"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M8.5 16.2V8.2l8.7 10.6M15.5 8.2v4.8"
      />
    </svg>
  ),
  React: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="size-5 shrink-0"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        stroke="#087EA4"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        stroke="#087EA4"
        strokeWidth="1.5"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        stroke="#087EA4"
        strokeWidth="1.5"
        transform="rotate(120 12 12)"
      />
    </svg>
  ),
  "Tailwind CSS": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path
        fill="#06B6D4"
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.46 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.46 12 7 12Z"
      />
    </svg>
  ),
  Motion: (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#FFF312" />
      <path
        fill="#111827"
        d="M5 16.5 9.5 7.5h2.7l-1.9 4.5 3.8-4.5h2.7l-4.5 9H9.6l1.8-4.3-3.7 4.3H5Zm11.2 0 1.4-2.8H20l-1.4 2.8h-2.4Z"
      />
    </svg>
  ),
  Supabase: (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path
        fill="#3ECF8E"
        d="M13.5 21.1c-.6.7-1.8.3-1.8-.6v-6.7h8.2c1.5 0 2.3 1.7 1.4 2.9l-7.8 4.4Z"
      />
      <path
        fill="#249361"
        d="M10.5 2.9c.6-.7 1.8-.3 1.8.6v6.7H4.1c-1.5 0-2.3-1.7-1.4-2.9l7.8-4.4Z"
      />
    </svg>
  ),
  "Node.js": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path
        fill="#5FA04E"
        d="M12 1.8 3.2 6.9v10.2L12 22.2l8.8-5.1V6.9L12 1.8Z"
      />
      <path
        fill="#fff"
        d="M12 7.2c-2.6 0-4.4 1.3-4.4 3.4 0 1.9 1.2 2.9 4 3.3 2 .3 2.5.7 2.5 1.4 0 .8-.8 1.3-2.1 1.3-1.4 0-2.3-.5-2.6-1.4l-1.6.7c.5 1.6 2 2.4 4.2 2.4 2.5 0 4.2-1.2 4.2-3.2 0-1.9-1.2-2.8-4-3.3-2-.3-2.5-.7-2.5-1.4 0-.7.7-1.2 2-1.2 1.2 0 2 .4 2.3 1.2l1.6-.7C15.1 7.9 13.8 7.2 12 7.2Z"
      />
    </svg>
  ),
  Playwright: (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path
        fill="#2EAD33"
        d="M2.5 6.2 11 4v7.6c0 4-3.2 7.2-6.8 6.4-2.1-.5-3-2.8-2.6-5.7l.9-6.1Z"
      />
      <path
        fill="#E2574C"
        d="M21.5 7.5 12.2 5.4v8.2c0 4.2 3.3 7.4 7.2 6.5 2.2-.5 3.1-3 2.7-6l-.6-6.6Z"
      />
      <circle cx="6.2" cy="10.2" r="1.1" fill="#fff" />
      <circle cx="16.2" cy="11.2" r="1.1" fill="#fff" />
      <circle cx="19" cy="11.5" r="1.1" fill="#fff" />
      <path
        stroke="#fff"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
        d="M15.4 15.2c1.1 1 2.8 1 4-.2"
      />
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path
        fill="#336791"
        d="M17.3 4.2c-1.8 0-3.2.8-4 1.8-.9-.9-2.2-1.5-3.8-1.5-3.1 0-5.4 2.3-5.4 5.8 0 3.7 2.2 6.6 4.7 6.8.7.1 1.1-.3 1.2-1l.4-2.6c1.1.3 2.2.3 3.3 0l.4 3.8c.1 1.3.7 2.2 1.8 2.2 1.2 0 1.8-.8 1.8-2.1v-1.9c1.5-1.1 2.5-3.2 2.5-5.6 0-3.4-1.2-5.7-2.9-5.7Z"
      />
      <circle cx="9.2" cy="9.4" r="1" fill="#fff" />
      <circle cx="14.9" cy="9.4" r="1" fill="#fff" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path
        fill="#181717"
        d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.5v-1.95c-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.26-4.78-1.16-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.1-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10 10 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.45.21 2.52.11 2.79.67.73 1.08 1.67 1.08 2.82 0 4.04-2.46 4.92-4.8 5.18.38.33.72.97.72 1.96v2.9c0 .28.19.61.73.5A10.5 10.5 0 0 0 12 1.5Z"
      />
    </svg>
  ),
  Vercel: (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path fill="#111827" d="M12 4 21.5 20h-19L12 4Z" />
    </svg>
  ),
  Docker: (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <path
        fill="#2496ED"
        d="M13 6h3v2.6h-3V6Zm-3.6 0h3v2.6h-3V6Zm0 3.2h3v2.6h-3V9.2Zm-3.6 0h3v2.6h-3V9.2Zm7.2 0h3v2.6h-3V9.2Zm-7.2-3.2h3v2.6h-3V6Zm13.4 4.1c-.6-.4-1.8-.5-2.7-.2-.2-1-.9-1.9-1.8-2.5l-.6-.4-.4.6c-.5.8-.7 1.8-.5 2.7H2.1l-.1.7c-.2 2.4.7 5.2 2.6 6.8 1.7 1.4 4.1 2 6.8 2 5.4 0 9.6-2.5 11.4-7.1.8 0 2.5 0 3.3-1.6.1-.1.2-.4.3-.6l-.4-.4Z"
      />
    </svg>
  ),
  "DevClub UI": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#6D28D9" />
      <path
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        d="m12 6.5 6 3-6 3-6-3 6-3Zm-6 6 6 3 6-3m-12 3 6 3 6-3"
      />
    </svg>
  ),
  "Async Node": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#0F766E" />
      <circle cx="7.5" cy="8" r="2" fill="#fff" />
      <circle cx="16.5" cy="8" r="2" fill="#fff" />
      <circle cx="12" cy="16.5" r="2" fill="#fff" />
      <path
        stroke="#fff"
        strokeWidth="1.7"
        fill="none"
        d="M9.5 8h5M8.5 9.8l2.5 4.9m4.5-4.9-2.5 4.9"
      />
    </svg>
  ),
  YASML: (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#1D4ED8" />
      <path
        stroke="#fff"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        d="M9.5 7.5c-1.3 0-1.8.6-1.8 1.8v1.4c0 .8-.5 1.3-1.2 1.3.7 0 1.2.5 1.2 1.3v1.4c0 1.2.5 1.8 1.8 1.8m5-9c1.3 0 1.8.6 1.8 1.8v1.4c0 .8.5 1.3 1.2 1.3-.7 0-1.2.5-1.2 1.3v1.4c0 1.2-.5 1.8-1.8 1.8"
      />
    </svg>
  ),
  "Open Source Tracker": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#2563EB" />
      <path
        fill="#fff"
        d="M6.5 18v-5h2.5v5H6.5Zm4.2 0V7.5h2.5V18h-2.5Zm4.3 0v-7.5h2.5V18H15Z"
      />
    </svg>
  ),
  "Tekron Check-in": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#EA580C" />
      <path
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        d="M6.5 9.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1a1.5 1.5 0 0 0 0 3v1a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-1a1.5 1.5 0 0 0 0-3v-1Z"
      />
    </svg>
  ),
  "Cluster Watch": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#0D9488" />
      <path
        stroke="#fff"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        d="M5 12h3.2l2.1-5 3.4 10 2.1-5H19"
      />
    </svg>
  ),
  "Open Source Dojo": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#D97706" />
      <circle cx="8" cy="7.5" r="1.7" fill="#fff" />
      <circle cx="8" cy="16.5" r="1.7" fill="#fff" />
      <circle cx="16" cy="15.5" r="1.7" fill="#fff" />
      <path
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        d="M8 9.2v5.6M16 13.8V9.5a2 2 0 0 0-2-2h-2"
      />
    </svg>
  ),
  "Campus Tools": (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#FFB34D" />
      <path
        fill="#1B2119"
        d="M12 6.2 5.5 10.5h13L12 6.2ZM6.5 11.8v5h2.2v-5H6.5Zm4.4 0v5h2.2v-5h-2.2Zm4.4 0v5h2.2v-5h-2.2ZM5.5 17.8v1.4h13v-1.4h-13Z"
      />
    </svg>
  ),
};
