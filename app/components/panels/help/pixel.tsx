import { motion } from "motion/react";
import { useId, useRef, useEffect } from "react";
import { usePortraitMotion } from "../avatar-tracking";
import { Part, Running } from "../illustration-motion";

const blink = [
  { transform: "scaleY(1)", offset: 0 },
  { transform: "scaleY(1)", offset: 0.945 },
  { transform: "scaleY(.07)", offset: 0.97 },
  { transform: "scaleY(1)" },
];
type Mood = "hello" | "search" | "lost" | "book" | "thanks" | "secret";
export function Pixel({ mood, onTip }: { mood: Mood; onTip: () => void }) {
  const id = useId(),
    ref = useRef<SVGSVGElement>(null),
    paw = useRef<SVGGElement>(null),
    lids = useRef<SVGGElement>(null);
  const pose = usePortraitMotion(1, ref);
  useEffect(() => {
    if (!pose.running || mood !== "hello") return;
    const wave = paw.current?.animate(
      [
        { transform: "rotate(0deg)" },
        { transform: "rotate(-32deg)" },
        { transform: "rotate(7deg)" },
        { transform: "rotate(-25deg)" },
        { transform: "rotate(0deg)" },
      ],
      { duration: 920, easing: "ease-in-out" },
    );
    const wake = lids.current?.animate(
      [{ transform: "scaleY(.08)" }, { transform: "scaleY(1)" }],
      { duration: 220, easing: "ease-out" },
    );
    return () => {
      wave?.cancel();
      wake?.cancel();
    };
  }, [mood, pose.running]);
  const fur = "url(#" + id + ")";
  return (
    <button
      aria-label="Ask Pixel for a tip"
      title="Ask Pixel for a tip"
      onClick={onTip}
      className="relative w-21 shrink-0 rounded-xl motion-safe:active:not-focus-visible:scale-97 @sm:w-28 @3xl:w-36"
    >
      <svg
        ref={ref}
        aria-hidden="true"
        className="w-full overflow-visible"
        viewBox="0 0 180 150"
        fill="none"
        stroke="#352835"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="3.2"
      >
        <defs>
          <linearGradient id={id} x2=".35" y2="1">
            <stop stopColor="#ffcd61" />
            <stop offset=".65" stopColor="#ff9137" />
            <stop offset="1" stopColor="#de581b" />
          </linearGradient>
        </defs>
        <Running.Provider value={pose.running}>
          <ellipse
            cx="88"
            cy="138"
            rx="62"
            ry="6"
            fill="#342339"
            opacity=".13"
            stroke="none"
          />
          <Part
            className="origin-bottom-right transform-fill"
            frames={[
              { transform: "rotate(0deg)" },
              { transform: "rotate(9deg)" },
              { transform: "rotate(0deg)" },
            ]}
            duration={2600}
          >
            <path fill={fur} d="M77 133Q4 152 13 76Q25 96 52 98T77 133Z" />
            <path
              fill="#fff5db"
              d="M13 76Q25 96 45 97L37 105L37 116L27 112L21 120Q11 107 13 76Z"
            />
          </Part>
          <path
            fill="#378ce9"
            d="M59 98Q40 118 55 135Q86 144 121 135Q135 115 119 98Z"
          />
          <path d="M71 106L90 128L109 106" fill="#fff6df" />
          <path d="M66 114L62 128M111 114L115 128" stroke="#abe7ff" />
          <motion.g style={pose.head} className="origin-center transform-fill">
            <path d="M30 67C24 -7 154 -6 147 67" strokeWidth="11" />
            <path
              d="M30 67C24 -7 154 -6 147 67"
              stroke="#539df4"
              strokeWidth="5"
            />
            <path
              fill={fur}
              d="M37 63L35 13Q37 7 43 12L72 32Q87 28 104 32L136 11Q142 8 142 18L139 61L148 83L136 85Q126 106 90 113Q52 108 39 87L28 85Z"
            />
            <path
              fill="#723035"
              d="M46 26L62 40L47 49ZM131 26L115 40L130 49Z"
            />
            <path
              fill="#fff4dc"
              stroke="none"
              d="M34 79Q49 72 71 87Q88 76 106 87Q131 72 143 79L132 84Q119 105 90 111Q56 105 42 84Z"
            />
            <motion.g
              style={pose.face}
              className="origin-center transform-fill"
            >
              <g ref={lids} className="origin-center transform-fill">
                <Part
                  className="origin-center transform-fill"
                  frames={blink}
                  duration={4160}
                >
                  {[66, 112].map((x) => (
                    <g key={x}>
                      <ellipse
                        cx={x}
                        cy="65"
                        rx="11.5"
                        ry="13"
                        fill="white"
                        strokeWidth="2.3"
                      />
                      <motion.g style={pose.gaze}>
                        <ellipse
                          cx={x}
                          cy="65"
                          rx="7.4"
                          ry="9.5"
                          fill="#302338"
                          stroke="none"
                        />
                        <circle
                          cx={x - 2}
                          cy="62"
                          r="2.9"
                          fill="white"
                          stroke="none"
                        />
                      </motion.g>
                    </g>
                  ))}
                </Part>
              </g>
              <path
                d={
                  mood === "lost"
                    ? "M56 43L73 48M105 42L119 38"
                    : "M58 46Q64 41 71 44M106 44Q115 41 119 46"
                }
              />
              <path d="M81 82Q89 79 97 82Q89 94 81 82" fill="#352835" />
              <path
                d={
                  mood === "lost" ? "M83 98Q89 91 95 98" : "M79 92Q89 103 99 92"
                }
              />
              <path
                d="M53 83l2 -3m5 3 2 -3M116 83l2 -3m5 3 2 -3"
                stroke="#ff896b"
              />
              {mood === "secret" && (
                <path
                  d="M47 55H131L126 74Q109 87 101 73L94 61H84L77 74Q58 87 51 72Z"
                  fill="#243452"
                />
              )}
            </motion.g>
            {[24, 135].map((x) => (
              <g key={x}>
                <rect
                  x={x}
                  y="49"
                  width="17"
                  height="36"
                  rx="7"
                  fill="#345992"
                />
                <rect
                  x={x + 4}
                  y="53"
                  width="9"
                  height="22"
                  rx="4"
                  fill="#86cdfc"
                  stroke="none"
                />
              </g>
            ))}
            <path d="M32 83Q30 101 63 99" />
            <rect x="57" y="94" width="14" height="9" rx="4" fill="#535271" />
          </motion.g>
          {mood === "hello" && (
            <g ref={paw} className="origin-bottom-left transform-fill">
              <path
                fill={fur}
                d="M114 120Q124 112 128 99Q126 85 133 90L137 94Q145 82 151 91Q162 99 147 111Q134 135 122 133Z"
              />
              <ellipse
                cx="141"
                cy="101"
                rx="6"
                ry="5"
                fill="#824133"
                stroke="none"
              />
            </g>
          )}
          {mood === "search" && (
            <g>
              <path strokeWidth="10" d="M130 84l22 31" />
              <circle
                cx="115"
                cy="66"
                r="23"
                strokeWidth="6"
                fill="#8de2ff"
                fillOpacity=".32"
              />
              <path d="M99 63q1 -9 12 -12" stroke="white" strokeWidth="5" />
            </g>
          )}
          {mood === "lost" && (
            <path
              d="M150 24c0 -17 26 -14 19 0q-3 5 -10 8v4m0 10v1"
              stroke="#317bc5"
              strokeWidth="6"
            />
          )}
          {mood === "book" && (
            <g>
              <path
                d="M52 106L88 112L125 106V136L89 144L52 136Z"
                fill="#8b84f8"
              />
              <path
                d="M57 101Q74 98 89 111Q105 98 120 101V130Q105 127 89 138Q73 127 57 130Z"
                fill="#fffbea"
              />
              <path
                d="M89 111V137M65 110l14 4M65 117l10 3M98 114l14 -4M98 121l11 -4"
                strokeWidth="2"
              />
            </g>
          )}
          {mood === "thanks" && (
            <path
              fill="#ffbd59"
              d="M114 119L127 111Q135 106 136 95Q147 94 143 110H156Q162 114 152 132Q148 137 124 132L114 132Z"
            />
          )}
          {mood === "thanks" &&
            Array.from({ length: 10 }, (_, i) => (
              <Part
                key={i}
                frames={[
                  { transform: "translateY(5px)", opacity: 0 },
                  { transform: "translateY(-10px)", opacity: 1 },
                  { transform: "translateY(-24px)", opacity: 0 },
                ]}
                duration={1200 + i * 70}
                delay={-i * 132}
              >
                <path
                  d={`M${8 + i * 18} ${18 + (i % 3) * 12}l4 6`}
                  stroke={["#fc9d20", "#469beb", "#9980ea"][i % 3]}
                  strokeWidth="5"
                />
              </Part>
            ))}
        </Running.Provider>
      </svg>
    </button>
  );
}
