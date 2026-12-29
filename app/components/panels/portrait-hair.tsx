const cuts = {
  quiff:
    "M28 80Q13 44 33 32Q23 19 38 10C56 23 77 -3 110 12Q145 24 132 80L124 77Q124 49 111 42C92 53 64 36 44 46Q34 49 35 80Z",
  waves:
    "M29 80C10 74 15 51 20 48Q10 31 34 24Q41 5 61 12Q78 -1 96 12Q123 4 127 25Q152 32 139 56Q147 72 127 82L124 58Q107 62 100 46Q87 61 73 46Q49 61 42 47L34 80Z",
  bob: "M28 90C-1 42 33 9 62 10Q77 4 86 14C126 3 153 46 132 88L121 87Q125 50 82 33Q70 54 37 65L36 86Z",
  side: "M27 82Q10 44 32 31C50 -1 97 3 117 23Q146 26 131 80L123 80Q123 49 109 38Q86 61 38 54L36 80Z",
  crop: "M26 82Q14 13 75 13Q145 8 133 82L122 75L116 46Q83 54 44 46L37 75Z",
  fringe:
    "M26 80Q7 23 53 17C83 -4 141 17 136 60L130 83L122 76Q123 66 111 49L105 58L90 47L88 57L65 48L43 58L35 78Z",
};

export function PortraitHair({
  id,
  cut,
  seed,
}: {
  id: string;
  cut: keyof typeof cuts;
  seed: number;
}) {
  const curls = cut === "waves";
  const swept = cut === "side";
  const base = "url(#" + id + "hair)";
  const variant = seed % 9;
  const glint = [
    "#72504c",
    "#493938",
    "#a86943",
    "#554244",
    "#453333",
    "#935338",
    "#3f3943",
    "#633338",
    "#443545",
  ][variant];
  return (
    <>
      <defs>
        <clipPath id={id + "cut"}>
          <path d={cuts[cut]} />
        </clipPath>
        <radialGradient id={id + "lock"} cx=".34" cy=".26" r=".74">
          <stop stopColor={glint} />
          <stop offset=".52" stopColor="#382422" />
          <stop offset="1" stopColor="#170f19" />
        </radialGradient>
        <linearGradient id={id + "shine"} x2="0" y2="1">
          <stop stopColor="#130d14" />
          <stop offset=".35" stopColor={glint} />
          <stop offset=".54" stopColor="#ffe1bb" stopOpacity=".34" />
          <stop offset="1" stopColor="#1f1216" />
        </linearGradient>
      </defs>
      <path
        d={cuts[cut]}
        transform="translate(0 3)"
        fill="#431823"
        opacity=".21"
      />
      <path d={cuts[cut]} fill={base} />
      <g clipPath={"url(#" + id + "cut)"}>
        {Array.from({ length: cut === "crop" ? 34 : 17 }, (_, i) => {
          const x = i * 8 - 4;
          const d =
            cut === "crop"
              ? `M${i * 4 + 10} 8q-12 18 0 44`
              : cut === "bob"
                ? `M82 10 Q${x} 15 ${x < 82 ? x - 24 : x + 24} 87`
                : cut === "fringe"
                  ? `M${x + 19} 10q-34 26 -3 51`
                  : swept
                    ? `M${x + 52} 6Q${x + 37} 44 ${x - 28} 58`
                    : `M${x - 14} 3 Q${x - 3} 42 ${x + 37} 43`;
          return (
            <g key={i}>
              <path d={d} stroke="#130d13" strokeWidth="9" opacity=".45" />
              <path
                d={d}
                stroke={"url(#" + id + "shine)"}
                strokeWidth="6"
                opacity=".67"
              />
              <path d={d} stroke="#fff4da" strokeWidth=".9" opacity=".17" />
            </g>
          );
        })}
      </g>
      {curls &&
        [
          [34, 39],
          [109, 27],
          [54, 27],
          [78, 21],
          [121, 43],
          [44, 46],
          [91, 38],
          [69, 41],
        ].map(([x, y], i) => (
          <g
            key={x}
            transform={`translate(${x} ${y + (variant === 5 ? 3 : 0)}) rotate(${i * 32 - 90})`}
          >
            <ellipse
              rx={i % 2 ? 17 : 14}
              ry="15"
              fill={"url(#" + id + "lock)"}
            />
            <path
              d="M-11 2Q-10 -12 4 -10M-8 0Q-6 -8 1 -7"
              stroke="#ffe1bc"
              strokeOpacity=".2"
              strokeWidth="1.5"
            />
          </g>
        ))}
      {cut === "quiff" && (
        <path d="M38 40Q28 29 32 12Q35 30 73 39Q42 37 35 24Z" fill={base} />
      )}
      {swept && <path d="M109 29Q90 60 41 63Q85 54 99 30" fill={base} />}
    </>
  );
}
