import { draw, ink, cream, sky, mint, gold, iris, coral, rose } from "./draw";

function brush(d: string, color: string) {
  return draw(
    <>
      <path d={d} strokeWidth="5.5" />
      <path d={d} stroke={color} strokeWidth="2.2" />
    </>,
  );
}
export const ChevronLeft = brush("M15 5Q11 8 8 12l7 7", gold);
export const ChevronRight = brush("M9 5q4 3 7 7l-7 7", gold);
export const ChevronDown = brush("M5 9q3 4 7 7l7-7", gold);
export const ArrowRight = brush("M4 12q8-.6 16 0m-6-6 6 6-6 6", sky);
export const ArrowUp = brush("M12 20q-.6-8 0-16m-6 6 6-6 6 6", sky);
export const ArrowUpRight = brush("M5 19Q12 11 19 5M8 5q6-.4 11 0v11", cream);
export const Minus = brush("M5 12q7-.6 14 0", gold);
export const Plus = brush("M5 12q7-.6 14 0m-7-7v14", mint);
export const X = brush("M6 6q7 6 12 12M18 6Q12 13 6 18", coral);
export const Check = brush("m4 12 5 5Q15 10 20 6", mint);
export const CheckCheck = draw(
  <>
    <path fill={sky} d="M1 13l3-3 3 3 7-9 3 3L7 19Z" />
    <path fill={mint} d="m9 15 3-3 2 2 6-9 3 3-9 12Z" />
  </>,
);
export const Minimize2 = brush("M4 4l5 5M4 9h5V4m11 16-5-5h5m-5 0v5", iris);
export const Maximize2 = brush("M9 9 4 4h5M4 4v5m11 6 5 5v-5m0 5h-5", iris);
export const Maximize = draw(
  <>
    <path fill={sky} d="M4 6q0-2 2-2l12-.3q2 0 2 2V18q0 2-2 2H6q-2 0-2-2Z" />
    <path fill={cream} d="M4 9q9-.5 16 0v9q0 2-2 2H6q-2 0-2-2Z" />
  </>,
);
export const Restore = draw(
  <>
    <path fill={iris} d="M8 4l12-.5.5 12-12 .5Z" />
    <path fill={cream} d="M3.5 9 16 8.5V21H4Z" />
    <path d="M4 13q6-.4 12-.3" />
  </>,
);
export const MenuBars = brush("M4 5q8-.5 16 0M4 12h16M4 19l16-.4", gold);
export const Undo = draw(
  <path fill={iris} d="M10 3 2 11l8 8v-5q8-1 12 6Q22 8 10 8Z" />,
);
export const Sort = draw(
  <>
    <path fill={sky} d="M3 4h12v3L3 7.5Zm0 6h8v3H3Zm0 6h5v3H3Z" />
    <path fill={gold} d="M15 10h4v6h3l-5 6-5-6h3Z" />
  </>,
);
export const Pulse = draw(
  <>
    <path fill={rose} d="M12 21C-8 8 7-1 12 7 18-2 31 9 12 21Z" />
    <path d="M3 12h5l2-3 3 6 2-3h6" />
  </>,
);
export const CircleDot = draw(
  <>
    <circle fill={cream} cx="12" cy="12" r="9.6" />
    <circle fill={iris} cx="12" cy="12" r="4.6" />
  </>,
);
export const Copy = draw(
  <>
    <path fill={iris} d="M3 3.5 16 3v14H3Z" />
    <path fill={cream} d="M8 8q6-.6 13-.4L20.6 21 8 21.4Z" />
    <path d="m11 12 6-.2m-6 4h4" />
  </>,
);
export const Link2 = draw(
  <>
    <path fill={mint} d="M10 8C15-3 27 4 20 12l-4 4-3-3 5-5-2-2-4 5Z" />
    <path fill={gold} d="M14 16C9 27-3 20 4 12l4-4 3 3-5 5 2 2 4-5Z" />
    <path d="m9 15 6-6" />
  </>,
);
export const LayoutGrid = draw(
  <>
    <path fill={gold} d="M3 3.5 10 3v7H3Z" />
    <path fill={iris} d="M14 3h7v7l-7-.3Z" />
    <path fill={sky} d="M3 14l7 .2V21H3Z" />
    <path fill={mint} d="M14 14l7-.4V21h-7Z" />
  </>,
);
export const List = draw(
  <>
    <path fill={cream} d="M9 4h12v3H9Zm0 6.5h12v3H9ZM9 17h12v3H9Z" />
    {[gold, iris, mint].map((color, i) => (
      <circle key={color} fill={color} cx="4" cy={5.5 + i * 6.5} r="1.9" />
    ))}
  </>,
);
export const ListFilter = draw(
  <>
    <path fill={iris} d="M2 4q10-.8 20 0v3l-8 7v6l-4 2v-8L2 7Z" />
    <path fill={cream} d="M2 4q10-.8 20 0v3H2Z" />
  </>,
);
export const RefreshCw = draw(
  <>
    <path fill={mint} d="M2 11Q4-1 18 5l3-3v8l-8-.2 2-2Q9 5 6 11Z" />
    <path fill={sky} d="M22 13Q20 25 6 19l-3 3v-8h8l-2 2q6 3 9-3Z" />
  </>,
);
const turn = (
  <path
    fill={mint}
    d="M17 6Q5-3 2 12C1 23 18 26 21 14l-4-.5C15 21 5 19 6 12q1-8 8-3l-3 3 10-.5V2Z"
  />
);
export const RotateCw = draw(turn);
export const RotateCcw = draw(
  <g transform="translate(24 0) scale(-1 1)">{turn}</g>,
);
export const History = draw(
  <>
    <circle fill={cream} cx="12" cy="12" r="9.5" />
    <path fill={sky} d="M2 3v7h7Z" />
    <path d="M12 7v5l4 2" />
  </>,
);
function lens(mark?: string) {
  return draw(
    <>
      <path fill={gold} d="m13 16 3-3 5.6 5.5q1 1-1 3-1.1 1-2.4 0Z" />
      <path fill={sky} d="M18 10c0 10.5-15.8 11-15.8 0C2.2-.2 18-.8 18 10Z" />
      {mark ? (
        <path d={mark} />
      ) : (
        <path d="M5.6 9q.4-3 3.4-3.5" stroke="white" />
      )}
    </>,
  );
}
export const Search = lens();
export const ZoomIn = lens("M7 10h6m-3-3v6");
export const ZoomOut = lens("M7 10h6");
export const ImageOff = draw(
  <>
    <path fill={sky} d="M3 4h18v16H3Z" />
    <path fill={mint} d="m3 17 5-6 4 4 4-3 5 6v2H3Z" />
    <path stroke={ink} strokeWidth="4" d="m3 3 18 18" />
    <path stroke={coral} d="m3 3 18 18" />
  </>,
);
const thumb = (
  <>
    <path fill={gold} d="M7 10q4-4 4-8 6-.5 4 7h4q4 0 2 5l-2 6q-1 2-12 0Z" />
    <path fill={sky} d="M2 10h5v11H2Z" />
  </>
);
export const ThumbsUp = draw(thumb);
export const ThumbsDown = draw(
  <g transform="translate(0 24) scale(1 -1)">{thumb}</g>,
);

export function AnswerToggle({ keyboard }: { keyboard: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4.5"
      strokeLinecap="round"
      fill="none"
    >
      {(
        [
          [ink, 5.5],
          [mint, 2.2],
        ] as const
      ).map(([color, width]) => (
        <g key={color} stroke={color} strokeWidth={width}>
          <path d="M5 12q7-.6 14 0" />
          <path
            d="M5 12q7-.6 14 0"
            className={
              "origin-center rotate-90 group-aria-expanded:rotate-0 " +
              (keyboard
                ? ""
                : "motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-settle")
            }
          />
        </g>
      ))}
    </svg>
  );
}
