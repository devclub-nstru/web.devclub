import { draw, cream, iris, sky, mint, gold, coral } from "./draw";
export const CircleCheck = draw(
  <>
    <path fill={mint} d="M22 12c0 13-19.5 13.5-20 0S22-1 22 12Z" />
    <path d="m7 12 3 3.5 7-8" />
  </>,
);
export const CheckCircle2 = CircleCheck;
function panel(arrow: string) {
  return draw(
    <>
      <path
        fill={cream}
        d="M2 7q0-3 3-3l14-.3q3 0 3 3v10q0 3-3 3L5 20q-3 0-3-3Z"
      />
      <path fill={sky} d="M2 7q0-3 3-3h4l-.2 16H5q-3 0-3-3Z" />
      <path d={arrow} />
    </>,
  );
}
export const PanelLeftOpen = panel("m14 9 3 3-3 3");
export const PanelLeftClose = panel("m17 9-3 3 3 3");
export const PanelsTopLeft = panel("M9 9h13");
export const Pencil = draw(
  <>
    <path fill={gold} d="m3 21 1-6L16 3q2-2 4 0t0 4L9 20Z" />
    <path fill={coral} d="m14 5 5 5 2-3q2-2-1-4t-6 2Z" />
    <path d="m4 15 5 5" />
  </>,
);
export const Bin = draw(
  <>
    <path fill={mint} d="M5 7h14l-1 14H6Z" />
    <path d="M3 6h18M9 6V3h6v3m-5 5 .2 6m3.8-6-.2 6" />
  </>,
);
export const Chart = draw(
  <>
    <path fill={iris} d="M3 20 2.8 10H7v10Z" />
    <path fill={gold} d="M10 20V4l4-.4V20Z" />
    <path fill={mint} d="M17 20v-7h4v7Z" />
  </>,
);
export const Ticket = draw(
  <path
    fill={gold}
    d="M2 5.5 22 5v5q-4 2 0 4v5H2v-5q4-2 0-4ZM15 6v2m0 3v2m0 3v2"
  />,
);
