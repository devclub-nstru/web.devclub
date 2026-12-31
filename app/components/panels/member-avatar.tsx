import Image from "next/image";
import { useId } from "react";
import { PortraitHair } from "./portrait-hair";

const colors = {
  peach: ["#f3ceb0", "#e2b28e", "#bf8262"],
  maple: ["#ddb08a", "#c48d63", "#9b6243"],
  cocoa: ["#bc8561", "#9d6746", "#74442f"],
  honey: ["#ebc096", "#d49c6e", "#aa6e49"],
};

export type Portrait = {
  hair: React.ComponentProps<typeof PortraitHair>["cut"];
  tone: keyof typeof colors;
  accent: string;
  accessory: "glasses" | "beard" | "freckles" | "headphones" | "hoops" | "none";
  long?: boolean;
  lashes?: boolean;
  glasses?: boolean;
  beard?: boolean;
  mustache?: boolean;
  sleepy?: boolean;
};

export function MemberAvatar({
  avatar,
  portrait,
  seed,
  stars = false,
}: {
  avatar?: string;
  portrait: Portrait;
  seed: number;
  stars?: boolean;
}) {
  const id = useId();
  if (avatar) {
    return (
      <span
        className={
          "relative block aspect-square w-full" +
          (stars ? " drop-shadow-[0_0_10px_rgba(251,191,36,0.45)]" : "")
        }
      >
        <Image
          src={avatar}
          alt=""
          width={512}
          height={512}
          sizes="(min-width: 768px) 240px, 144px"
          className="block size-full object-contain object-bottom"
        />
      </span>
    );
  }
  const { hair, tone, accent, accessory } = portrait;
  const [light, skin, shade] = colors[tone];
  const face = "url(#" + id + "face)";
  const locks = "url(#" + id + "hair)";
  const variant = seed % 9;
  const backHair = portrait.long ?? hair === "bob";
  const lashes = portrait.lashes ?? hair === "bob";
  const beard = accessory === "beard" || Boolean(portrait.beard);
  const glasses = accessory === "glasses" || Boolean(portrait.glasses);
  const mustache = Boolean(portrait.mustache);
  const sleepy = Boolean(portrait.sleepy);

  const jaw = [98, 94, 97, 102, 100, 95, 103, 93, 96][variant];
  const iris = [
    "#5c3a24",
    "#462d1f",
    "#4f6653",
    "#54392c",
    "#6b4328",
    "#593625",
    "#495f60",
    "#5c3b23",
    "#4d3222",
  ][variant];
  const lensRadius = variant === 4 ? 4 : variant === 5 ? 9 : 6;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 168"
      className="w-full overflow-visible"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={id + "face"} x1=".2" y1="0" x2=".8" y2="1">
          <stop stopColor={light} />
          <stop offset=".68" stopColor={skin} />
          <stop offset="1" stopColor={shade} />
        </linearGradient>
        <linearGradient id={id + "hair"} x1=".2" y1="0" x2=".8" y2="1">
          <stop stopColor={variant === 2 ? "#594135" : "#3a2e2c"} />
          <stop offset=".55" stopColor="#261e1f" />
          <stop offset="1" stopColor="#161114" />
        </linearGradient>
        <radialGradient id={id + "blush"}>
          <stop stopColor="#d96762" stopOpacity=".24" />
          <stop offset="1" stopColor="#d96762" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "neck"} x2="0" y2="1">
          <stop stopColor={shade} />
          <stop offset=".45" stopColor={skin} />
          <stop offset="1" stopColor={light} />
        </linearGradient>
        <linearGradient id={id + "iris"} x2="0" y2="1">
          <stop stopColor="#1b1418" />
          <stop offset="1" stopColor={iris} />
        </linearGradient>
        <linearGradient id={id + "metal"} x2="1" y2="1">
          <stop stopColor="#f5f5f5" />
          <stop offset=".35" stopColor={accent} />
          <stop offset="1" stopColor="#242038" />
        </linearGradient>
        <clipPath id={id + "eye"}>
          <path d="M-10.5 0.5 C-7 -5.5 6 -5.5 10.5 0.5 C6 5 -6 5 -10.5 0.5 Z" />
        </clipPath>
      </defs>

      <ellipse cx="80" cy="164" rx="46" ry="3" fill="#2c1d2e" opacity=".1" />

      <g>
        {backHair && (
          <path
            fill={locks}
            d="M32 52 C22 86 21 122 27 149 Q39 156 56 150 L58 104 H102 L104 150 Q121 156 133 149 C139 122 138 86 128 52 Z"
          />
        )}

        <path
          d={
            lashes
              ? "M66 118 H94 L97 140 Q80 152 63 140 Z"
              : "M63 116 H97 L101 140 Q80 153 59 140 Z"
          }
          fill={"url(#" + id + "neck)"}
        />
        <path
          d={
            lashes
              ? "M66 122 Q80 132 94 122 L95 129 Q80 137 65 129 Z"
              : "M63 121 Q80 132 97 121 L98 129 Q80 138 62 129 Z"
          }
          fill={shade}
          opacity=".38"
        />

        <path
          d={
            lashes
              ? "M24 166 Q30 142 63 136 Q80 147 97 136 Q130 142 136 166 Z"
              : "M16 166 Q23 139 59 135 Q80 148 101 135 Q137 139 144 166 Z"
          }
          fill={accent}
        />
        <path
          d={lashes ? "M60 136 Q80 151 100 136" : "M56 135 Q80 152 104 135"}
          stroke="#1e1a22"
          strokeOpacity=".28"
          strokeWidth="4.5"
        />
        <path
          d={lashes ? "M62 137 Q80 150 98 137" : "M58 136 Q80 151 102 136"}
          stroke="#ffffff"
          strokeOpacity=".22"
          strokeWidth="1.4"
        />

        {backHair && (
          <g fill={locks}>
            <path d="M38 112 C34 130 33 148 38 162 Q48 164 53 152 C51 138 49 124 46 112 Z" />
            <path d="M122 112 C126 130 127 148 122 162 Q112 164 107 152 C109 138 111 124 114 112 Z" />
          </g>
        )}

        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(160 0) scale(-1 1)" : undefined}>
            <path
              d="M39 74 C31 73 30 89 35 97 C37 101 41 101 43 96 Z"
              fill={skin}
              stroke={shade}
              strokeOpacity=".45"
              strokeWidth="1"
            />
            <path
              d="M37 79 C34 80 34 88 37 93 M39 84 C37 85 37 88 39 90"
              stroke={shade}
              strokeOpacity=".7"
              strokeWidth="1.3"
            />
            {accessory === "hoops" && (
              <circle cx="37" cy="99" r="2.2" fill="#e0b254" />
            )}
          </g>
        ))}

        <path
          d={
            lashes
              ? "M40 66 C39 30 58 19 80 19 C102 19 121 30 120 66 L117 95 C115 113 101 128 80 135 C59 128 45 113 43 95 Z"
              : `M38 65 C37 28 57 18 80 18 C103 18 123 28 122 65 L119 95 C117 113 ${jaw} 127 80 136 C${160 - jaw} 127 43 113 41 95 Z`
          }
          fill={face}
        />

        <path
          d="M41 86 C43 104 54 120 80 132 C59 122 48 106 46 86 Z"
          fill={shade}
          opacity=".22"
        />
        <path
          d="M119 86 C117 104 106 120 80 132 C101 122 112 106 114 86 Z"
          fill={shade}
          opacity=".22"
        />

        {beard && (
          <path
            d={`M41 88 Q48 112 66 115 Q80 112 94 115 Q112 112 119 88 L117 103 C114 118 ${jaw} 131 80 137 C${160 - jaw} 131 46 118 43 103 Z`}
            fill={locks}
            opacity=".88"
          />
        )}

        <g>
          {[60, 100].map((x, i) => (
            <g key={x} transform={`translate(${x} 77)`}>
              <ellipse
                cx={i ? -1 : 1}
                cy="2"
                rx="13"
                ry="7"
                fill={shade}
                opacity={sleepy ? 0.34 : 0.16}
              />
              <ellipse
                cx={i ? 6 : -6}
                cy="17"
                rx="13"
                ry="8"
                fill={"url(#" + id + "blush)"}
              />
              {accessory === "freckles" && (
                <path
                  d="M-4 15h.2m5 3h.2m4-4h.2m2 4h.2"
                  stroke={shade}
                  strokeWidth="1.6"
                />
              )}

              <path
                transform={i ? "scale(-1 1)" : undefined}
                d={
                  lashes
                    ? "M-11 -9 Q-2 -14 11 -9 Q4 -11 -11 -8 Z"
                    : "M-12 -9 Q-3 -14 12 -10 Q11 -7 4 -9 Q-4 -11 -12 -8 Z"
                }
                fill={locks}
                opacity=".9"
              />

              <path
                d="M-9 -4 Q0 -7.5 9 -4"
                stroke={shade}
                strokeOpacity=".58"
                strokeWidth="1"
              />

              {sleepy && (
                <path
                  d="M-8 5.5 Q0 8.5 8 5.5"
                  stroke={shade}
                  strokeOpacity=".65"
                  strokeWidth="1.5"
                />
              )}

              {stars ? (
                <path
                  fill="#ffda48"
                  stroke="#693f24"
                  strokeWidth="1.6"
                  d="M0 -8L2.5 -3L8 -2.5L4 1.5L5 7L0 4.5L-5 7L-4 1.5L-8 -2.5L-2.5 -3Z"
                />
              ) : (
                <>
                  <g clipPath={"url(#" + id + "eye)"}>
                    <rect
                      x="-11"
                      y="-6"
                      width="22"
                      height="12"
                      fill={sleepy ? "#f5dada" : "#faf7f5"}
                    />
                    <g>
                      <circle
                        r="4.3"
                        fill={"url(#" + id + "iris)"}
                        stroke="#24191e"
                        strokeWidth=".6"
                      />
                      <circle r="2.2" fill="#120e14" />
                      <circle
                        cx="-1.3"
                        cy="-1.4"
                        r="1"
                        fill="white"
                        opacity=".9"
                      />
                    </g>
                    {sleepy && (
                      <path
                        d="M-12 -7 H12 V-0.5 Q0 1.2 -12 -0.5 Z"
                        fill={skin}
                      />
                    )}
                  </g>
                  <path
                    d={
                      sleepy
                        ? "M-10.5 -0.5 Q0 1.2 10.5 -0.5"
                        : "M-10.5 0.5 C-7 -5.5 6 -5.5 10.5 0.5"
                    }
                    stroke="#29191b"
                    strokeWidth={sleepy ? 1.8 : lashes ? 2 : 1.5}
                  />
                  <path
                    d="M-8 2.8 Q0 5 8 2.8"
                    stroke={shade}
                    strokeOpacity=".45"
                    strokeWidth=".9"
                  />
                </>
              )}
            </g>
          ))}

          <g>
            <path
              d="M77 77 Q77 88 73 94 Q75 98 80 98 Q85 98 87 94 Q83 88 83 77"
              fill={skin}
              stroke={shade}
              strokeOpacity=".45"
              strokeWidth="1"
            />
            <path
              d="M80 78 L79.5 92"
              stroke={light}
              strokeOpacity=".65"
              strokeWidth="1.6"
            />
            <path
              d="M74 95.5 q2 -1.4 3.5 0 M82.5 95.5 q2 -1.4 3.5 0"
              stroke={shade}
              strokeOpacity=".85"
              strokeWidth="1.3"
            />
          </g>

          <path
            d="M65 98 Q62 105 64 111 M95 98 Q98 105 96 111"
            stroke={shade}
            strokeOpacity=".25"
            strokeWidth="1.1"
          />

          <g>
            {(beard || mustache) && (
              <path
                d="M66 107 Q73 102 80 104 Q87 102 94 107 Q87 108 80 106.5 Q73 108 66 107 Z"
                fill={locks}
                opacity=".9"
              />
            )}
            <g transform={variant === 2 ? "rotate(-2 80 113)" : undefined}>
              <path
                d="M67 111 Q74 108 80 110 Q86 108 93 111 Q80 113 67 111 Z"
                fill={lashes ? "#b7585e" : "#a9675d"}
              />
              <path
                d="M68 111.5 Q80 118 92 111.5 Q80 113.5 68 111.5 Z"
                fill={lashes ? "#d4797d" : "#c78478"}
              />
              <path
                d="M66.5 111 Q80 114 93.5 111"
                stroke="#5e322e"
                strokeOpacity=".65"
                strokeWidth="1.1"
              />
              <path
                d="M74 121 Q80 123 86 121"
                stroke={shade}
                strokeOpacity=".45"
                strokeWidth="1.3"
              />
            </g>
          </g>

          {glasses && (
            <g
              stroke={variant === 5 ? "#6e3242" : "#262228"}
              strokeWidth={variant === 0 || variant === 8 ? 1.6 : 2.2}
            >
              <path d="M75 76 Q80 74 85 76 M45 74 L39 73 M115 74 L121 73" />
              {[45, 85].map((x) => (
                <g key={x}>
                  <rect
                    x={x}
                    y="67"
                    width="30"
                    height="19"
                    rx={lensRadius}
                    fill="#ffffff"
                    fillOpacity=".07"
                  />
                  <path
                    d={`M${x + 5} 77 l5 -6`}
                    stroke="#ffffff"
                    strokeOpacity=".38"
                    strokeWidth="1.3"
                  />
                </g>
              ))}
            </g>
          )}
        </g>

        <PortraitHair id={id} cut={hair} seed={seed} />

        {accessory === "headphones" && (
          <g stroke="#262036">
            <path d="M31 84 V64 C31 5 129 5 129 64 V84" strokeWidth="6" />
            <path
              d="M31 76 V64 C31 5 129 5 129 64 V76"
              stroke={accent}
              strokeWidth="3"
            />
            {[25, 123].map((x) => (
              <rect
                key={x}
                x={x}
                y="68"
                width="12"
                height="28"
                rx="5"
                fill={"url(#" + id + "metal)"}
                strokeWidth="3"
              />
            ))}
          </g>
        )}
      </g>
    </svg>
  );
}
