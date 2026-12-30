import { motion } from "motion/react";
import { useId, useRef } from "react";
import { AvatarTracking, usePortraitMotion } from "./avatar-tracking";
import { IllustrationPlayback, Part, Running } from "./illustration-motion";

const wag = {
  transform: [
    "rotate(0deg)",
    "rotate(-12deg)",
    "rotate(1deg)",
    "rotate(-6deg)",
    "rotate(0deg)",
    "rotate(0deg)",
  ],
};
const twitch = {
  transform: [
    "rotate(0deg)",
    "rotate(0deg)",
    "rotate(-13deg)",
    "rotate(4deg)",
    "rotate(0deg)",
  ],
  offset: [0, 0.87, 0.92, 0.96, 1],
};
const blink = {
  transform: ["scaleY(1)", "scaleY(1)", "scaleY(.08)", "scaleY(1)"],
  offset: [0, 0.944, 0.97, 1],
};
const stampDrop = {
  type: "spring",
  stiffness: 260,
  damping: 20,
  mass: 0.84,
} as const;

const stampLift = {
  type: "spring",
  stiffness: 340,
  damping: 26,
  mass: 0.8,
} as const;

export type StampOffset = { x: number; y: number };

export function FoxStamp({
  preview,
  keyboard,
  landingOffset,
}: {
  preview: boolean;
  keyboard: boolean;
  landingOffset: StampOffset;
}) {
  return (
    <IllustrationPlayback>
      <AvatarTracking>
        <StampArt
          preview={preview}
          keyboard={keyboard}
          landingOffset={landingOffset}
        />
      </AvatarTracking>
    </IllustrationPlayback>
  );
}

function StampArt({
  preview,
  keyboard,
  landingOffset,
}: {
  preview: boolean;
  keyboard: boolean;
  landingOffset: StampOffset;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const pose = usePortraitMotion(1, ref);

  const uid = useId();
  const maskId = `stamp-mask-${uid}`;
  const furId = `stamp-fur-${uid}`;
  const skyId = `stamp-sky-${uid}`;
  const topDots = [12, 22, 32, 42, 52, 62, 72];
  const sideDots = [14, 24, 34, 44, 54, 64, 74, 84];

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{
        x: preview ? landingOffset.x : 0,
        y: preview ? landingOffset.y : 0,
        rotate: preview ? 0 : 4,
        scale: preview ? 0.96 : 1,
      }}
      transition={
        keyboard || !pose.running
          ? { duration: 0 }
          : {
              ...(preview ? stampDrop : stampLift),
              delay: preview ? 0.12 : 0,
            }
      }
      className="relative z-30 size-full select-none"
    >
      <svg
        ref={ref}
        viewBox="0 0 84 96"
        className="size-full overflow-visible drop-shadow-[0_2px_4px_rgba(27,33,25,0.16)]"
        fill="none"
      >
        <defs>
          <mask id={maskId}>
            <rect x="4" y="4" width="76" height="88" rx="3" fill="white" />
            {topDots.map((cx) => (
              <g key={`tb-${cx}`}>
                <circle cx={cx} cy="4" r="3" fill="black" />
                <circle cx={cx} cy="92" r="3" fill="black" />
              </g>
            ))}
            {sideDots.map((cy) => (
              <g key={`lr-${cy}`}>
                <circle cx="4" cy={cy} r="3" fill="black" />
                <circle cx="80" cy={cy} r="3" fill="black" />
              </g>
            ))}
          </mask>
          <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fdecd3" />
            <stop offset="100%" stopColor="#f9dcba" />
          </linearGradient>
          <linearGradient id={furId} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#f78b36" />
            <stop offset="65%" stopColor="#df6222" />
            <stop offset="100%" stopColor="#bd4716" />
          </linearGradient>
        </defs>

        <g mask={`url(#${maskId})`}>
          <rect x="4" y="4" width="76" height="88" fill="#fffbf2" />
          <rect
            x="11"
            y="11"
            width="62"
            height="74"
            rx="2.5"
            fill={`url(#${skyId})`}
            stroke="#d97558"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          <path
            d="M12 72Q28 65 44 70T72 68V84H12Z"
            fill="#eac59e"
            opacity="0.55"
          />

          <g opacity="0.24" stroke="#1b2119" strokeWidth="1.1">
            <circle cx="62" cy="23" r="9" strokeDasharray="2 1.8" />
            <path d="M51 20q5-2 10 0t10 0M52 25q5-2 10 0t10 0" />
          </g>

          <Running.Provider value={pose.running}>
            <g
              transform="translate(13 18) scale(.3)"
              stroke="#352835"
              strokeWidth="4.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <ellipse
                cx="99"
                cy="199"
                rx="76"
                ry="8"
                fill="#8c5329"
                opacity=".18"
                stroke="none"
              />
              <Part
                className="origin-bottom-left transform-fill"
                frames={wag}
                duration={3550}
              >
                <path
                  d="M105 166C131 130 155 156 178 109Q205 185 114 192Z"
                  fill={`url(#${furId})`}
                />
                <path
                  d="M178 109Q167 131 146 137L155 146L151 156L164 153L169 165L180 161Q189 141 178 109Z"
                  fill="#fff4dc"
                  strokeWidth="3"
                />
              </Part>
              <path
                d="M55 102Q36 138 35 175Q32 196 53 196H119Q142 196 136 165Q131 128 113 101Z"
                fill={`url(#${furId})`}
              />
              <path
                d="M55 118Q52 143 60 153L65 147Q67 162 85 181Q103 164 106 148L111 153Q120 136 115 115Z"
                fill="#fff4dc"
                stroke="none"
              />
              <path
                d="M55 172L52 155M114 172L117 155"
                stroke="#813d29"
                strokeWidth="3"
              />
              <path
                fill="#453137"
                d="M45 194Q46 170 59 171T73 195ZM97 195Q96 171 110 171T124 194Z"
              />
              <motion.g
                style={pose.head}
                className="origin-center transform-fill"
              >
                <Part
                  className="origin-bottom-right transform-fill"
                  frames={twitch}
                  duration={5700}
                >
                  <path fill="#f78b36" d="M26 69L18 11Q17 3 25 9L70 39Z" />
                  <path fill="#733538" d="M33 52L29 24L55 41Z" stroke="none" />
                </Part>
                <path fill="#f78b36" d="M144 69L152 11Q153 3 145 9L100 39Z" />
                <path fill="#733538" d="M137 52L141 24L115 41Z" stroke="none" />
                <path
                  fill={`url(#${furId})`}
                  d="M26 66Q40 33 85 33Q130 33 144 66L157 85L148 86L153 94Q128 120 85 125Q42 120 17 94L22 86L13 85Z"
                />
                <path
                  fill="#fff4dc"
                  stroke="none"
                  d="M19 84Q45 74 72 95Q85 88 98 95Q125 74 151 84L144 86L149 94Q125 117 85 122Q43 117 21 94L26 86Z"
                />
                <motion.g
                  style={pose.face}
                  className="origin-center transform-fill"
                >
                  <Part
                    className="origin-center transform-fill"
                    frames={blink}
                    duration={4270}
                  >
                    {[58, 112].map((x) => (
                      <g key={x}>
                        <ellipse
                          cx={x}
                          cy="74"
                          rx="13"
                          ry="15"
                          fill="white"
                          strokeWidth="3"
                        />
                        <motion.g style={pose.gaze} stroke="none">
                          <ellipse
                            cx={x}
                            cy="74"
                            rx="9"
                            ry="11.5"
                            fill="#302338"
                          />
                          <circle cx={x - 3} cy="70" r="3.5" fill="white" />
                        </motion.g>
                      </g>
                    ))}
                  </Part>
                  <path
                    d="M48 54Q54 49 61 51M109 51Q116 49 122 54"
                    strokeWidth="3"
                  />
                  <path d="M76 96Q85 93 94 96Q85 109 76 96" fill="#352835" />
                  <path d="M75 106Q85 116 95 106" strokeWidth="3.5" />
                </motion.g>
              </motion.g>
            </g>
          </Running.Provider>
        </g>

        <rect
          x="4.5"
          y="4.5"
          width="75"
          height="87"
          rx="2.5"
          mask={`url(#${maskId})`}
          stroke="#c9b497"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}
