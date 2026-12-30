import {
  draw,
  ink,
  cream,
  coral,
  gold,
  sky,
  mint,
  iris,
  rose,
  smile,
} from "./draw";

export const houseArt = (
  <>
    <path fill={cream} d="M4.6 10 12 4l7.4 6 .3 9q0 2-2 2L6 21.2q-2 0-1.8-2Z" />
    <path
      fill={coral}
      d="M1.6 10.6Q6 6.2 11 2.5q1-.8 2.2.1 5 3.8 9.2 8l-2.6 2.5L12 6.7 4 13Z"
    />
    <path fill={mint} d="M9 21v-4a3 3 0 0 1 6 0v4Z" />
    <path stroke="white" strokeWidth="1.2" d="m6 9 3-2.6" />
  </>
);
export const House = draw(houseArt);
export const folderArt = (
  <>
    <path fill={coral} d="M2 18 1.7 6q0-2 2-2l5-.3 3 3H20q2 0 1 5L19 19Z" />
    <path fill={cream} d="M4 15 5 8.5 19 8v7Z" />
    <path fill={gold} d="M2 20q1-5 2.4-9L22 10.6l-2.1 8.1q-.3 1.4-2 1.4Z" />
    <path d="m10 13.4-2.6 2L10 17.5m4-4 2.4 1.9-2.6 2" />
  </>
);
export const Folder = draw(folderArt);
export const calendarArt = (
  <>
    <path
      fill={cream}
      d="M2.5 8q-.2-3 3-3L18 4.5q3.5 0 3.5 3l.3 10q.2 3.5-3.6 3.7l-12 .2Q2.5 21.5 2.5 18Z"
    />
    <path fill={coral} d="M2.5 10V8q-.2-3 3-3L18 4.5q3.5 0 3.5 3v2Z" />
    <path d="M7 2.5 7.2 7M16.7 2.2 17 6.6M6.8 14h1m3.6-.2h1m-5.6 3.7h1m3.7-.2h1" />
    <path fill={coral} stroke="none" d="M17 18q-5-5 0-4.5 5-1 0 4.5" />
  </>
);
export const CalendarDays = draw(calendarArt);
export const bookArt = (
  <>
    <path fill={iris} d="M2 5q5-2 10 2 6-4 10-2v15q-5-1-10 2-5-3-10-2Z" />
    <path
      fill={cream}
      d="M4 3q4-1 8 2 4-3 8-2v14q-4-.4-8 2.6-4-3-8-2.6Zm8 2v14"
    />
    <path stroke={coral} strokeWidth="2.5" d="M16.7 4v6" />
    <path strokeWidth="1.1" d="m6.5 8 2.7.8m-2.7 3 2.7.8" />
  </>
);
export const BookOpen = draw(bookArt);
export const chatArt = (
  <>
    <path
      fill={iris}
      d="M2 7q-.1-4 4-4.1l7-.2q4 0 4 4v5q0 3-4 3H9l-4.5 3 .2-3.6Q2 14 2 11Z"
    />
    <path stroke="white" d="M5.5 7q0-1.3 2.8-1.2" />
    <path
      fill={cream}
      d="M9 12q0-3 3-3l7-.2q3 0 3 3.2v4q0 3-2.8 3l.2 3-4.3-3H12q-3 0-3-3Z"
    />
    <path d="M12.5 14h.1m3 0h.1m3-.1h.1" />
  </>
);
export const MessagesSquare = draw(chatArt);
export const cloudArt = (
  <>
    <path
      fill={sky}
      d="M7 18C.1 18 0 9 6.3 9 7.9.8 18 1.6 18.8 9 24 9.5 24 18 17 18Z"
    />
    <path d="M10 8q.5-2 3-2" stroke="white" />
    <path
      fill={cream}
      d="M6 14h12q1.5 0 1.5 2v3q0 2-2 2L6 21.2q-1.5 0-1.5-2V16Q4.5 14 6 14Z"
    />
    <path d="M8 17.6h.2m4 0 4-.2" />
  </>
);
export const helpArt = (
  <>
    <path
      fill={sky}
      d="M4.7 17Q2 15 2 11 2 2.4 12 2.2 22 2 22 11q.2 9.3-11.1 9L5 22Z"
    />
    <path
      d="M9 8.4c.4-4.4 8-3.7 6 .6-.8 1.8-3.3 1-3.2 3.8m0 3.2v.2"
      strokeWidth="2.3"
    />
    <path stroke={rose} strokeWidth="2.4" d="M6.5 13h.6m9.8 0h.6" />
  </>
);
export const Compass = draw(
  <>
    <path fill={mint} d="M22 12C22 25 2 25.7 2 12S22-1 22 12Z" />
    <path fill={cream} d="m17 6-2.5 8.5L7 18l2.4-8Z" />
    <path fill={coral} d="M17 6 9.4 10l5 4.5Z" />
  </>,
);
export const Rocket = draw(
  <>
    <path fill={coral} d="M8 8Q3 8 2 13l6 .2L11 16l.5 6q5-2 4.7-7Z" />
    <path fill={cream} d="M6.4 12.3Q11 1 21.4 2.5q1 10.3-10 15Z" />
    <circle fill={sky} cx="15" cy="9" r="2.4" />
    <path fill={gold} d="M5 15q-2.5 2-3 7 5-1 7-3Z" />
  </>,
);
export const IdCard = draw(
  <>
    <path fill={iris} d="M2 8q0-3 3-3l14-.4q3 0 3 3v9q0 3-3 3L5 20q-3 0-3-3Z" />
    <circle fill={cream} cx="8" cy="11" r="2.5" />
    <path fill={cream} d="M4 19q.4-6 4-5.5 4 .2 4 6Z" />
    <path d="m14.5 10 4-.2M15 14h2" />
  </>,
);
export const CodeXml = draw(
  <>
    <path fill={sky} d="M4 17V7q0-3 3-3l10-.3q3 0 3 3V17Z" />
    <path fill={cream} d="M1.5 16.5 22.5 16Q22 21 19 21H5q-3 0-3.5-4.5Z" />
    <path d="m9 8-2 2.3L9 12m4-5-2 6m4-5 2 2-2 2" />
  </>,
);
export const GitBranch = draw(
  <>
    <path d="M6 5q-.3 6 0 13 1-6 7-6 5 0 5-6" />
    <circle fill={gold} cx="6" cy="5" r="3" />
    <circle fill={mint} cx="6" cy="18.5" r="3.3" />
    <circle fill={iris} cx="18" cy="6" r="3.3" />
  </>,
);
export const GraduationCap = draw(
  <>
    <path fill={iris} d="M6 10v7q5 5 12 0v-7Z" />
    <path fill={sky} d="M1.5 9 12 4l10.5 4.6L12 14Z" />
    <path d="m12 9 9 1v6" />
    <circle fill={gold} cx="21" cy="17" r="1.5" />
  </>,
);
export const Trophy = draw(
  <>
    <path fill={gold} d="M7 6H2q0 7 6 7m9-7h5q0 7-6 7M12 15v5m-5 1 10-.2" />
    <path fill={gold} d="M5.5 3.5 18.5 3Q19 16 12 16T5.5 3.5Z" />
    <g transform="translate(0 -1)">{smile}</g>
  </>,
);
export const Monitor = draw(
  <>
    <path fill={mint} d="M2 7q0-3 3-3l14-.3q3 0 3 3v8q0 3-3 3L5 18q-3 0-3-3Z" />
    {smile}
    <path d="M12 18v3m-5 0 10-.2" />
    <path stroke="white" d="M5.5 8q0-1.2 2-1.2" />
  </>,
);
const ribbon = "M5 21 5.2 6Q5 3 8 3l8-.3q3 0 3 3L19 21l-7-4.7Z";
const EmptyBookmark = draw(
  <>
    <path fill={cream} d={ribbon} />
    <path stroke={coral} d="m9 7 6-.2" />
  </>,
);
export function Bookmark({
  saved = false,
  ...props
}: Parameters<typeof EmptyBookmark>[0] & { saved?: boolean }) {
  const Mark = saved ? Saved : EmptyBookmark;
  return <Mark {...props} />;
}
export const Saved = draw(
  <>
    <path fill={rose} d={ribbon} />
    <path stroke={ink} d="m9 10 2 2 4-4" />
  </>,
);
export const terminalArt = (
  <>
    <path
      fill="#2c2829"
      d="M2.5 6.5q0-2.8 2.8-2.8h13.4q2.8 0 2.8 2.8v11q0 2.8-2.8 2.8H5.3q-2.8 0-2.8-2.8Z"
    />
    <path fill="#3c3738" stroke="none" d="M3 6.5q0-2 2-2h14q2 0 2 2V8H3Z" />
    <path stroke={mint} strokeWidth="1.8" d="m6.5 11.2 3 2.5-3 2.5" />
    <path stroke={gold} strokeWidth="1.8" d="M11.5 16.2h5.2" />
  </>
);
export const TerminalDoodle = draw(terminalArt);
