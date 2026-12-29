import { motion } from "motion/react";
import { useId, useRef } from "react";
import { Part, Running } from "./illustration-motion";
import { usePortraitMotion } from "./avatar-tracking";
import { PortraitHair } from "./portrait-hair";
const colors = {
  peach: ["#ffdfb9", "#efa579", "#bc6048"],
  maple: ["#f7c18e", "#c97a4c", "#8d4534"],
  cocoa: ["#cc8966", "#965334", "#632f2b"],
  honey: ["#ffcf98", "#dd8959", "#9b4936"],
};

export type Portrait = {
  hair: React.ComponentProps<typeof PortraitHair>["cut"];
  tone: keyof typeof colors;
  accent: string;
  accessory: "glasses" | "beard" | "freckles" | "headphones" | "hoops";
  long?: boolean;
};

const blink = [
  { transform: "scaleY(1)", offset: 0 },
  { transform: "scaleY(1)", offset: 0.93 },
  { transform: "scaleY(.07)", offset: 0.96 },
  { transform: "scaleY(1)", offset: 1 },
];

export function MemberAvatar({
  portrait,
  seed,
  stars = false,
}: {
  portrait: Portrait;
  seed: number;
  stars?: boolean;
}) {
  const id = useId();
  const { hair, tone, accent, accessory } = portrait;
  const [light, skin, shade] = colors[tone];
  const face = "url(#" + id + "face)";
  const locks = "url(#" + id + "hair)";
  const ref = useRef<SVGSVGElement>(null);
  const pose = usePortraitMotion(seed, ref);
  const variant = seed % 9;
  const long = portrait.long ?? (hair === "bob" || seed === 5);
  const beard = accessory === "beard";
  const jaw = [101, 94, 100, 108, 104, 93, 110, 91, 99][variant];
  const iris = [
    "#9b562c",
    "#5d3523",
    "#67856c",
    "#674232",
    "#ad6434",
    "#884329",
    "#587576",
    "#955629",
    "#6d4127",
  ][variant];
  const lens = variant === 4 ? 7 : variant === 5 ? 17 : 11;
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 160 168"
      className="w-full overflow-visible"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <radialGradient id={id + "face"} cx=".44" cy=".4" r=".61">
          <stop stopColor={light} />
          <stop offset=".49" stopColor={light} />
          <stop offset=".84" stopColor={skin} />
          <stop offset="1" stopColor={shade} />
        </radialGradient>
        <radialGradient id={id + "hair"} cx=".36" cy=".18" r=".8">
          <stop stopColor={variant === 2 ? "#965c37" : "#5c4140"} />
          <stop offset=".55" stopColor="#322024" />
          <stop offset="1" stopColor="#19121b" />
        </radialGradient>
        <radialGradient id={id + "blush"}>
          <stop stopColor="#ec5457" stopOpacity=".52" />
          <stop offset="1" stopColor="#ee544b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id + "shadow"}>
          <stop stopColor={shade} stopOpacity=".79" />
          <stop offset="1" stopColor={shade} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id + "white"} cy=".7">
          <stop stopColor="white" />
          <stop offset=".74" stopColor="#fff9f3" />
          <stop offset="1" stopColor="#c9afaa" />
        </radialGradient>
        <linearGradient id={id + "iris"} x2="0" y2="1">
          <stop stopColor="#1c1019" />
          <stop offset="1" stopColor={iris} />
        </linearGradient>
        <linearGradient id={id + "neck"} x2="0" y2="1">
          <stop stopColor={shade} />
          <stop offset=".56" stopColor={shade} />
          <stop offset="1" stopColor={skin} />
        </linearGradient>
        <linearGradient id={id + "metal"} x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".28" stopColor={accent} />
          <stop offset="1" stopColor="#242038" />
        </linearGradient>
        <clipPath id={id + "eye"}>
          <path d="M-12 1C-8 -10 8 -10 12 1C8 8 -7 9 -12 1" />
        </clipPath>
      </defs>
      <Running.Provider value={pose.running}>
        <ellipse cx="80" cy="160" rx="32" ry="3" fill="#38253d" opacity=".09" />
        <motion.g
          data-avatar-head=""
          style={pose.head}
          className="origin-center transform-fill"
        >
          <path
            d="M62 120H98L101 143Q83 167 59 143Z"
            fill={"url(#" + id + "neck)"}
          />
          <path
            d="M58 139Q80 159 102 139L109 147Q80 168 51 147Z"
            fill={accent}
          />
          <path
            d="M59 144Q80 161 101 144"
            stroke="#fff"
            strokeOpacity=".42"
            strokeWidth="2"
          />
          {long && (
            <path
              fill={locks}
              d="M19 58Q1 145 24 149Q33 155 61 146L59 104H102L99 147Q156 170 141 86L134 49Z"
            />
          )}
          {[0, 1].map((i) => (
            <g
              key={i}
              transform={i ? "translate(160 0) scale(-1 1)" : undefined}
            >
              <ellipse cx="31" cy="87" rx="11" ry="17" fill={face} />
              <path
                d="M24 85Q26 74 34 85L30 97Q23 91 30 87Q27 81 24 85"
                fill={shade}
              />
              {accessory === "hoops" && (
                <ellipse
                  cx="27"
                  cy="108"
                  rx="6"
                  ry="10"
                  stroke="#db8c24"
                  strokeWidth="3"
                />
              )}
            </g>
          ))}
          <path
            d={`M31 68Q28 19 80 19Q132 19 129 68L126 100Q124 118 ${jaw} 136Q80 148 ${160 - jaw} 136Q36 118 34 100Z`}
            fill={face}
          />
          {beard && (
            <path
              d={
                variant === 3
                  ? "M33 85Q45 116 80 120Q117 115 127 85L125 108Q112 146 80 145Q47 144 35 108Z"
                  : "M33 79Q44 108 59 105Q80 98 101 105Q118 110 127 79L125 108Q115 144 80 147Q46 144 35 108Z"
              }
              fill={locks}
            />
          )}
          <motion.g className="origin-center transform-fill" style={pose.face}>
            {[57, 103].map((x, i) => (
              <g key={x} transform={`translate(${x} 82)`}>
                <ellipse
                  cy="-4"
                  rx="22"
                  ry="16"
                  fill={"url(#" + id + "shadow)"}
                />
                <ellipse
                  cx={i ? 5 : -5}
                  cy="16"
                  rx="19"
                  ry="13"
                  fill={"url(#" + id + "blush)"}
                />
                {accessory === "freckles" && (
                  <path
                    d="M-7 14h.2m6 4h.2m6 -6h.2m3 5h.2"
                    stroke={shade}
                    strokeWidth="2"
                  />
                )}
                <motion.g style={{ y: i || variant === 1 ? pose.brow : 0 }}>
                  <path
                    transform={i ? "scale(-1 1)" : undefined}
                    d={
                      long
                        ? "M-15 -15Q-6 -25 12 -17Q14 -13 8 -15Q-5 -20 -15 -15"
                        : "M-16 -14Q-11 -24 10 -19Q15 -18 11 -13Q-5 -18 -16 -14"
                    }
                    fill={locks}
                  />
                </motion.g>
                <path
                  d="M-12 -4Q-1 -16 12 -4"
                  stroke={shade}
                  strokeOpacity=".54"
                />
                <Part
                  className="origin-center transform-fill"
                  frames={blink}
                  duration={3650 + (seed % 4) * 430}
                  delay={-seed * 851}
                >
                  <motion.g
                    className="origin-center transform-fill"
                    style={{ scaleY: !i || variant === 1 ? pose.squint : 1 }}
                  >
                    {stars ? (
                      <path
                        fill="#ffda48"
                        stroke="#693f24"
                        strokeWidth="2"
                        d="M0 -13L4 -5L13 -4L7 3L8 12L0 8L-8 12L-7 3L-13 -4L-4 -5Z"
                      />
                    ) : (
                      <>
                        <g clipPath={"url(#" + id + "eye)"}>
                          <rect
                            x="-13"
                            y="-9"
                            width="26"
                            height="18"
                            fill={"url(#" + id + "white)"}
                          />
                          <motion.g data-avatar-gaze="" style={pose.gaze}>
                            <circle
                              r="6.5"
                              fill={"url(#" + id + "iris)"}
                              stroke="#372129"
                            />
                            <circle r="3.9" fill="#130e19" />
                            <circle cx="-2.2" cy="-2.6" r="1.9" fill="white" />
                            <circle cx="2.7" cy="2.4" r=".9" fill="white" />
                          </motion.g>
                        </g>
                        <path
                          d="M-12 1C-8 -10 8 -10 12 1"
                          stroke="#402225"
                          strokeWidth={long ? 2.7 : 1.9}
                        />
                        {long && (
                          <path
                            d={i ? "M9 -3l6 -2 -4 6" : "M-9 -3l-6 -2 4 6"}
                            fill="#402225"
                          />
                        )}
                      </>
                    )}
                  </motion.g>
                </Part>
              </g>
            ))}
            <motion.g style={pose.nose}>
              <ellipse
                cx="80"
                cy="98"
                rx="14"
                ry="7"
                fill={"url(#" + id + "shadow)"}
              />
              <path
                d="M76 82Q76 90 70 95Q70 99 76 99Q80 103 84 99Q92 99 89 94Q84 90 84 82"
                fill={face}
              />
              <path
                d="M73 98q1 -2 4 0M83 98q3 -2 4 0"
                stroke={shade}
                strokeWidth="1.6"
              />
              <ellipse
                cx="79"
                cy="93"
                rx="3"
                ry="1.5"
                fill="#fff"
                opacity=".41"
              />
            </motion.g>
            <motion.g
              style={{ scaleY: pose.smile }}
              className="origin-center transform-fill"
            >
              <ellipse
                cx="80"
                cy="125"
                rx="13"
                ry="4"
                fill={"url(#" + id + "shadow)"}
              />
              {beard && (
                <path
                  d="M57 112Q61 102 80 103Q99 102 103 112L81 107Z"
                  fill={locks}
                />
              )}
              <g
                transform={
                  variant === 0 || variant === 4
                    ? "translate(12 27) scale(.85 .75)"
                    : variant === 2
                      ? "rotate(-6 80 113)"
                      : undefined
                }
              >
                <path
                  d="M58 106Q80 113 102 106Q82 142 58 106"
                  fill={long ? "#b43449" : "#b7564e"}
                />
                <path d="M58 106Q80 113 102 106Q81 136 58 106" fill="#521828" />
                <path
                  d="M61 107Q80 113 99 107L94 113Q80 118 66 113Z"
                  fill="#fffdf4"
                />
                <path d="M71 119Q80 115 89 119Q80 123 71 119" fill="#f48383" />
              </g>
            </motion.g>
            {accessory === "glasses" && (
              <g
                stroke={variant === 5 ? "#86364b" : "#29212c"}
                strokeWidth={variant === 0 ? 2.5 : 3.5}
              >
                <path d="M74 81Q80 77 86 81M39 78L31 75M121 78L129 75" />
                {[39, 86].map((x) => (
                  <g key={x}>
                    <rect
                      x={x}
                      y="68"
                      width="35"
                      height="29"
                      rx={lens}
                      fill="white"
                      fillOpacity=".08"
                    />
                    <path
                      d={`M${x + 6} 81l6 -8`}
                      stroke="white"
                      strokeOpacity=".52"
                    />
                  </g>
                ))}
              </g>
            )}
          </motion.g>
          <motion.g style={pose.hair}>
            <PortraitHair id={id} cut={hair} seed={seed} />
          </motion.g>
          {accessory === "headphones" && (
            <g stroke="#262036">
              <path d="M19 88V65C19 -7 141 -7 141 65V88" strokeWidth="10" />
              <path
                d="M19 77V65C19 -7 141 -7 141 65V77"
                stroke={accent}
                strokeWidth="5"
              />
              {[10, 131].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y="68"
                  width="19"
                  height="39"
                  rx={variant === 1 ? 10 : 6}
                  fill={"url(#" + id + "metal)"}
                  strokeWidth="5"
                />
              ))}
            </g>
          )}
        </motion.g>
      </Running.Provider>
    </svg>
  );
}
