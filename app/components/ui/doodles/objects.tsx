import { draw, cream, iris, sky, mint, gold, rose, coral, smile } from "./draw";
export const Mail = draw(
  <>
    <path
      fill={cream}
      d="M2 8q0-3 3-3l14-.4q3 0 3 3V16q0 3-3 3l-14 .3q-3 0-3-3Z"
    />
    <path fill={gold} d="M3 6q4 4 9 7l9-7" />
    <path d="m3 18 6-6m6 0 6 6" />
  </>,
);
export const Users = draw(
  <>
    <path fill={iris} d="M13 20q0-8 5-8t4 8Z" />
    <circle fill={cream} cx="17" cy="8" r="3.4" />
    <path fill={mint} d="M2 21q0-9 7-9t7 8.5Z" />
    <circle fill={gold} cx="9" cy="7.5" r="4.5" />
  </>,
);
export const Library = draw(
  <>
    <path fill={mint} d="M2 4h5v16H2Z" />
    <path fill={iris} d="M7 3h5v17H7Z" />
    <path fill={gold} d="m12 6 5-1 5 14-5 1.5Z" />
    <path d="M3 8h3m2 8h3m5-1 4-1" />
  </>,
);
export const School = draw(
  <>
    <path fill={cream} d="M3 21V10h18v11ZM8 21V8l4-3 4 3v13Z" />
    <path fill={coral} d="M6 9 12 4l6 5Z" />
    <path d="M12 4V2h4M12 12v.2M12 21v-4m-7-3v2m14-2v2" />
  </>,
);
export const Flag = draw(
  <>
    <path fill={coral} d="M5 4q4-2 8 0t8 0l-1 10q-4 2-8 0t-7 0Z" />
    <path d="M5 3q-.4 9 0 19" />
  </>,
);
export const MapPin = draw(
  <>
    <path fill={coral} d="M12 22Q3 15 4 9C5-1 20 0 20 9q0 6-8 13Z" />
    <circle fill={cream} cx="12" cy="10" r="3.3" />
  </>,
);
export const Tag = draw(
  <>
    <path fill={gold} d="M3 3h9l10 10-9 9L3 12Z" />
    <circle fill={cream} cx="8" cy="8" r="1.8" />
  </>,
);
export const Target = draw(
  <>
    <circle fill={cream} cx="11" cy="13" r="9" />
    <circle fill={coral} cx="11" cy="13" r="5" />
    <path d="M11 13 21 3m-4 4V2m0 5h5" />
  </>,
);
export const Bell = draw(
  <>
    <path fill={gold} d="M3 18q3-4 3-8C6 1 18 1 18 10q0 4 3 7Z" />
    <path d="M12 4V2m-2 18q2 3 4 0" />
    <path stroke="white" d="M9 10q0-2 1-2" />
  </>,
);
export const CalendarClock = draw(
  <>
    <path fill={cream} d="M3 5h16v15H3Z" />
    <path fill={coral} d="M3 5h16v5H3ZM7 3v4m8-4v4" />
    <circle fill={sky} cx="16.7" cy="16.7" r="5.6" />
    <path d="M17 14v3h2" />
  </>,
);
export const Presentation = draw(
  <>
    <path fill={cream} d="M3 4.5 21 4v12H3Z" />
    <path d="M2 4h20M12 16v5m-4 0 4-4 4 4" />
    <path stroke="#32836d" d="m6 12 4-4 3 3 4-4" />
  </>,
);
export const MonitorPlay = draw(
  <>
    <path fill={sky} d="M2 4.5 22 4v14H2Z" />
    <path fill={cream} d="m10 7 6 4-6 4Z" />
    <path d="M12 18v3m-4 0h8" />
  </>,
);
export const Terminal = draw(
  <>
    <path fill={mint} d="M2 5q9-.8 20 0v14l-20 .4Z" />
    <path d="m6 9 3 3-3 3m6 0h5" />
  </>,
);
export const Braces = draw(
  <>
    <path
      fill={iris}
      d="M10 2Q4 2 5 8q0 2-3 2v4q3 0 3 2-1 6 5 6v-4q-2 0-2-2t-2-4q2-2 2-4t2-2Z"
    />
    <path
      fill={mint}
      d="M14 2q6 0 5 6 0 2 3 2v4q-3 0-3 2 1 6-5 6v-4q2 0 2-2t2-4q-2-2-2-4t-2-2Z"
    />
  </>,
);
export const GitCommitHorizontal = draw(
  <>
    <path d="M2 12q9-.5 20 0" />
    <circle fill={mint} cx="12" cy="12" r="5" />
  </>,
);
export const GitPullRequest = draw(
  <>
    <path d="M5 6v12M18 17V9q0-4-6-4m3-3-3 3 3 3" />
    <circle fill={mint} cx="5" cy="5" r="3" />
    <circle fill={iris} cx="5" cy="19" r="3" />
    <circle fill={gold} cx="18" cy="19" r="3" />
  </>,
);
export const Layers = draw(
  <>
    <path fill={iris} d="m2 16 10 6 10-6-10-5Z" />
    <path fill={mint} d="m2 12 10 5 10-5-10-5Z" />
    <path fill={gold} d="m2 7 10 5 10-5-10-5Z" />
  </>,
);
export const Boxes = draw(
  <>
    <path fill={sky} d="M2 11l5-3 5 3v7l-5 3-5-3Z" />
    <path fill={mint} d="m12 11 5-3 5 3v7l-5 3-5-3Z" />
    <path fill={iris} d="m7 5 5-3 5 3v6l-5 3-5-3Z" />
    <path d="m7 5 5 3 5-3m-5 3v6m-10-3 5 3v7m15-10-5 3v7" />
  </>,
);
export const Cpu = draw(
  <>
    <path d="M8 2v20m8-20v20M2 8h20M2 16h20" />
    <path fill={mint} d="M5 5.2 19 5v14H5Z" />
    <path fill={cream} d="M9 9h6v6H9Z" />
  </>,
);
export const Database = draw(
  <>
    <path fill={iris} d="M4 6h16v12c0 5-16 5-16 0Z" />
    <ellipse fill={cream} cx="12" cy="6" rx="8" ry="3.5" />
    <path d="M4 12c0 5 16 5 16 0" />
  </>,
);
export const Server = draw(
  <>
    <path fill={mint} d="M3 4h18v7H3Z" />
    <path fill={sky} d="M3 13h18v7H3Z" />
    <path d="M7 7.5h.2m5 0h5M7 16.5h.2m5 0h5" />
  </>,
);
export const Workflow = draw(
  <>
    <path d="M6 8v9h10" />
    <path fill={gold} d="M2 3h8v8H2Z" />
    <path fill={iris} d="M14 13h8v8h-8Z" />
  </>,
);
export const Wrench = draw(
  <path
    fill={sky}
    d="M11 10Q9 2 17 2l-3 4 4 4 4-3q0 8-8 6l-7 8c-3 3-7-1-4-4Z"
  />,
);
export const FlaskConical = draw(
  <>
    <path fill={cream} d="M9 3h6v6l6 10q1 2-2 2H5q-3 0-2-2L9 9ZM7 3h10" />
    <path fill={mint} d="M6 14q4-2 7 0t5 0l3 5q1 2-2 2H5q-3 0-2-2Z" />
  </>,
);
export const Gamepad2 = draw(
  <>
    <path
      fill={iris}
      d="M4 8q2-4 8-2 7-2 8 2 5 16-2 11l-3-3H9l-3 3q-7 5-2-11Z"
    />
    <path d="M6 11h4M8 9v4m7-1h.1m2.6-2h.1" />
  </>,
);
export const Dices = draw(
  <>
    <path fill={rose} d="M6 2 22 6l-4 16L2 18Z" />
    <path d="M9 7h.2m3 5h.2m3 5h.2" strokeWidth="3" />
  </>,
);
export const Radio = draw(
  <>
    <path d="M6 6q-6 6 0 12m12-12q6 6 0 12M9 9q-3 3 0 6m6-6q3 3 0 6" />
    <circle fill={coral} cx="12" cy="12" r="1.5" />
  </>,
);
export const Music = draw(
  <>
    <path d="M9 17V6l11-3v12" />
    <ellipse fill={iris} cx="6" cy="18" rx="3.3" ry="3" />
    <ellipse fill={rose} cx="17" cy="15" rx="3.3" ry="3" />
  </>,
);
export const Flower2 = draw(
  <>
    <path
      fill={rose}
      d="M8 7C7 0 17 0 16 7c7-2 8 8 2 8 4 7-5 9-6 4-2 6-10 2-6-4-6 0-6-10 2-8Z"
    />
    <circle fill={gold} cx="12" cy="12" r="4" />
  </>,
);
export const Flame = draw(
  <>
    <path
      fill={coral}
      d="M11 2q6 4 5 10l3-4c8 16-17 19-15 5l2-5 2 4q4-4 3-10Z"
    />
    <path fill={gold} d="M12 13q8 8 0 9-7-1 0-9Z" />
  </>,
);
export const Zap = draw(<path fill={gold} d="M14 2 3 14h8l-1 8L21 9h-8Z" />);
export const Star = draw(
  <>
    <path
      fill={gold}
      d="m12 2 3.3 6.4 7.2 1-5.2 5 .9 7-6.2-3.1-6.5 3.1 1.2-7-5-5 7-1Z"
    />
    {smile}
  </>,
);
export const Sparkles = draw(
  <>
    <path fill={gold} d="M10 4Q10 12 2 13q7 1 8 9 1-8 8-9-7-1-8-9Z" />
    <path d="M19 2v6m-3-3h6m-3 13v3m-1.5-1.5h3" />
  </>,
);
export const Heart = draw(
  <path fill={rose} d="M12 21C-8 8 7-1 12 7 18-2 31 9 12 21Z" />,
);
