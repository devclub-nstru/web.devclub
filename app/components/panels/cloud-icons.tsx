import { draw, cream, iris, sky, coral, mint, gold } from "../ui/doodles/draw";

export const Camera = draw(
  <>
    <path
      fill={gold}
      d="M2 9q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2L4 20.3q-2 0-2-2Z"
    />
    <circle cx="12" cy="13" r="5" fill={cream} />
    <circle cx="12" cy="13" r="2.6" fill={sky} />
    <path d="M18 9.5h1" stroke={coral} />
  </>,
);
export const Portrait = draw(
  <>
    <path fill={iris} d="M5 3 19 2.5 19.5 21 5 21.5Z" />
    <circle cx="12" cy="9" r="3" fill={cream} />
    <path d="M7.5 18q.6-5 4.5-5t5 5Z" fill={mint} />
  </>,
);
export const Landscape = draw(
  <>
    <path d="M2 5.5 22 5v14H2Z" fill={sky} />
    <circle cx="16.5" cy="9.5" r="2" fill={gold} />
    <path d="m2 16 6-6 5 5 3-2 6 4v2H2Z" fill={mint} />
  </>,
);
