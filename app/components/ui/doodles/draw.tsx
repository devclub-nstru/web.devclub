import type { ReactNode, SVGProps } from "react";

export const ink = "#382e34",
  cream = "#fff4d8",
  coral = "#ff8869",
  gold = "#ffcf62",
  sky = "#94d6fa",
  mint = "#89ddc1",
  iris = "#b8a3ff",
  rose = "#ffa7c0";
type Props = SVGProps<SVGSVGElement> & { size?: number | string };
export function draw(art: ReactNode, stroke = ink) {
  return function Doodle({ size = 20, ...props }: Props) {
    return (
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={stroke}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        {art}
      </svg>
    );
  };
}
export type DoodleIcon = ReturnType<typeof draw>;
export const smile = (
  <path d="M8 10v1m8-1v1m-5.6.8q1.6 2 3.2 0" strokeWidth="1.55" fill="none" />
);
