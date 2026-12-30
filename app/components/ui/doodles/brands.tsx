import { draw, sky, cream, iris, mint, gold, coral, ink } from "./draw";
const tile = "M2 6q0-3 3-3L19 2.5q3 0 3 3V18q0 3-3 3L5 21.5q-3 0-3-3Z";
export const Github = draw(
  <>
    <path
      fill={iris}
      d="M12 2C0 2-1 18 9 21v-4q-6-1-4-8l.2-4 4 2q3-1 6 0l4-2v4q2 7-4 8v4C25 18 24 2 12 2Z"
    />
    <path fill={cream} d="M5 9V5l4 2q3-1 6 0l4-2v4q2 8-7 8T5 9Z" />
    <path d="M9 11v1m6-1v1M9 19q-3 1-5-2" />
  </>,
);
export const Linkedin = draw(
  <>
    <path fill={sky} d={tile} />
    <path strokeWidth="2.6" d="M7 7v.1M7 11v6m5-6v6m0-4q5-6 5 0v4" />
  </>,
);
export const Typescript = draw(
  <>
    <path fill={sky} d={tile} />
    <path strokeWidth="2" d="M5 9h6m-3 0v8m10-8c-5-2-6 3-2 4s2 6-2 4" />
  </>,
);
export const Next = draw(
  <>
    <circle fill={cream} cx="12" cy="12" r="10" />
    <path d="M7 16V7l12 13m-3-13v6" strokeWidth="2.2" />
  </>,
);
export const Atom = draw(
  <>
    {[0, 60, 120].map((angle) => (
      <ellipse
        key={angle}
        cx="12"
        cy="12"
        rx="10.7"
        ry="4"
        transform={`rotate(${angle} 12 12)`}
        strokeWidth="1.3"
        fill={sky}
        fillOpacity=".35"
      />
    ))}
    <circle fill={gold} cx="12" cy="12" r="2.4" />
  </>,
);
const wave = <path fill={sky} d="M6 10q3-8 9-4 4 3 7 0-3 8-9 4-4-3-7 0Z" />;
export const Tailwind = draw(
  <>
    {wave}
    <g transform="translate(-4 7)">{wave}</g>
  </>,
);
export const Speed = draw(
  <>
    <path fill={gold} d="M2 17 8 7h6L8 17Z" />
    <path fill={coral} d="m11 17 6-10h5l-6 10Z" />
    <circle cx="21" cy="16" r="1.6" fill={gold} />
  </>,
);
export const Supabase = draw(
  <>
    <path fill={mint} d="M13 2 2 14h11Zm-2 20L22 10H11Z" />
  </>,
);
export const Node = draw(
  <>
    <path fill={mint} d="M12 2 21 7v10l-9 5-9-5V7Z" />
    <path d="M8 16V8l8 8V8" />
  </>,
);
export const Theatre = draw(
  <>
    <path fill={coral} d="M2 6q6 2 12-1 2 10-4 14Q2 18 2 6Z" />
    <path d="M5 10h.1M6 15q1-2 3-2" />
    <path fill={mint} d="M10 4q5 3 12 2-1 13-9 14Q7 16 10 4Z" />
    <path d="M13 10h.1m5 1h.1m-5 3q1 3 4 1" />
  </>,
);
export const Elephant = draw(
  <>
    <path fill={sky} d="M8 6Q0 1 2 12t7 2m7-8q8-5 6 6t-7 2" />
    <path
      fill={sky}
      d="M6 10q0-7 6-7t6 7q0 5-5 6 0 4 5 2-1 6-8 3l-1-5q-3-1-3-6Z"
    />
    <path d="M10 10v1m4-1v1" />
  </>,
);
export const Vercel = draw(
  <>
    <path fill={iris} d="M12 3 22 20H2Z" />
    <path stroke={cream} d="M8 15 12 8" />
  </>,
);
export const Whale = draw(
  <>
    <path fill={sky} d="M2 12h16l3-4 1 4q-3 9-11 9-8 0-9-9Z" />
    <path fill={mint} d="M4 12V8h4V4h4v4h4v4Zm4 0V8h4v4" />
    <path stroke={ink} d="M15 15h.1" />
  </>,
);
export const Instagram = draw(
  <>
    <path fill={coral} d={tile} />
    <circle fill={cream} cx="12" cy="12" r="4.3" />
    <circle fill={ink} stroke="none" cx="17.2" cy="6.8" r="1.2" />
  </>,
);
export const Rust = draw(
  <>
    <circle fill={gold} cx="12" cy="12" r="8.2" />
    <circle fill={cream} cx="12" cy="12" r="5" />
    <path d="M12 2.4V5m0 14v2.6M2.4 12H5m14 0h2.6M5.2 5.2 7 7m10 10 1.8 1.8M18.8 5.2 17 7M7 17l-1.8 1.8" />
    <path d="M9.5 15V9h3.2a1.8 1.8 0 0 1 0 3.6H9.5m2.7 0 2 2.4" />
  </>,
);
export const Graphql = draw(
  <>
    <path fill={cream} d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" />
    <path stroke={iris} d="M12 3 4 16.5h16Z" />
    <circle fill={iris} cx="12" cy="3" r="1.6" />
    <circle fill={iris} cx="4" cy="16.5" r="1.6" />
    <circle fill={iris} cx="20" cy="16.5" r="1.6" />
  </>,
);
export const Turborepo = draw(
  <>
    <circle fill={sky} cx="12" cy="12" r="9.2" />
    <circle fill={cream} cx="12" cy="12" r="3.4" />
    <path d="M12 2.8A9.2 9.2 0 0 1 21.2 12M12 21.2A9.2 9.2 0 0 1 2.8 12" />
  </>,
);
export const Kubernetes = draw(
  <>
    <path fill={sky} d="m12 2.5 7.4 3.6 1.8 8-5.1 6.4H7.9L2.8 14.1l1.8-8Z" />
    <circle fill={cream} cx="12" cy="12" r="3.2" />
    <path d="M12 3v5.8m0 6.4V21M4 13l5-1m6 0 5 1M6.4 6.6l3.4 3.2m4.4 0 3.4-3.2" />
  </>,
);
export const Redis = draw(
  <>
    <path fill={coral} d="m3 15 9-4 9 4-9 4Z" />
    <path fill={gold} d="m3 12 9-4 9 4-9 4Z" />
    <path fill={cream} d="m3 9 9-4 9 4-9 4Z" />
  </>,
);
export const Terraform = draw(
  <>
    <path
      fill={iris}
      d="m3 3 5.5 3.2v6.2L3 9.2Zm6.5 3.8 5.5 3.2v6.2l-5.5-3.2Zm0 7.4 5.5 3.2v6.2l-5.5-3.2Z"
    />
    <path fill={sky} d="M16 10l5-3v6.2l-5 3Z" />
  </>,
);
export const Cloudflare = draw(
  <>
    <path
      fill={gold}
      d="M7 18C1.2 18 1.2 10 6.6 10 8.2 3.2 17.6 3.8 18.4 10.2c4.4.4 4.4 7.8-1.4 7.8Z"
    />
    <path stroke={coral} d="M7.5 14h9.5" />
  </>,
);
