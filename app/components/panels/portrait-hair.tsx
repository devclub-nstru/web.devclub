const cuts = {
  quiff:
    "M37 76 Q34 52 40 34 Q46 18 66 15 Q82 11 102 17 Q122 23 123 44 Q125 60 123 76 L118 72 Q118 48 109 39 Q94 34 78 36 Q58 34 46 43 Q41 52 42 72 Z",
  waves:
    "M37 75 C32 54 35 34 44 25 C52 15 68 11 82 13 C98 11 114 17 120 29 C127 42 126 58 123 75 L118 68 C119 52 115 41 106 38 C98 44 90 36 81 40 C72 35 63 43 54 38 C45 41 41 52 42 68 Z",
  bob: "M35 84 C26 50 38 18 66 15 Q80 12 94 15 C122 18 134 50 125 84 L118 82 C119 54 108 36 84 29 C70 43 49 52 42 82 Z",
  side: "M37 76 Q34 47 44 30 C56 13 94 12 112 25 C124 34 126 54 123 76 L118 72 Q117 47 104 37 Q84 44 46 45 Q41 54 42 72 Z",
  crop: "M38 74 Q36 42 46 28 Q60 15 80 15 Q100 15 114 28 Q124 42 122 74 L118 68 Q117 44 105 37 Q80 32 55 37 Q43 44 42 68 Z",
  fringe:
    "M37 75 Q33 43 46 25 C60 11 102 12 116 27 C126 40 126 58 123 75 L118 70 Q117 50 107 43 L100 49 L90 42 L80 49 L68 42 L57 49 L47 43 Q41 52 42 70 Z",
  thin: "M38 74 Q36 48 44 35 Q54 22 68 23 Q80 20 92 23 Q106 22 116 35 Q124 48 122 74 L118 68 Q117 46 105 36 Q80 27 55 36 Q43 46 42 68 Z",
};

const highlights: Record<keyof typeof cuts, readonly string[]> = {
  quiff: [
    "M54 26 Q72 19 96 24",
    "M48 34 Q68 26 92 31",
    "M84 21 Q104 22 115 34",
  ],
  waves: [
    "M48 28 Q60 20 74 26 Q86 19 100 26",
    "M45 36 Q58 29 70 35 Q84 29 98 35 Q109 30 116 38",
    "M56 20 Q72 14 88 19 Q100 15 110 23",
  ],
  bob: [
    "M78 18 Q56 28 45 58",
    "M84 18 Q104 28 115 58",
    "M68 20 Q50 36 40 72",
    "M92 20 Q110 36 120 72",
  ],
  side: [
    "M52 24 Q78 18 106 28",
    "M47 33 Q74 26 102 34",
    "M62 39 Q86 35 112 42",
  ],
  crop: ["M54 24 Q80 18 106 24", "M48 32 Q80 25 112 32"],
  fringe: [
    "M54 23 Q78 17 104 24",
    "M48 32 Q66 26 84 34",
    "M74 28 Q94 26 112 36",
  ],
  thin: ["M60 25 Q80 21 100 25"],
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
  const base = "url(#" + id + "hair)";
  const variant = seed % 9;
  const glint = [
    "#5b453e",
    "#3f3332",
    "#6d4f3c",
    "#473a3b",
    "#3c2f2f",
    "#664638",
    "#39343c",
    "#53393b",
    "#3f333f",
  ][variant];

  return (
    <>
      <defs>
        <clipPath id={id + "cut"}>
          <path d={cuts[cut]} />
        </clipPath>
        <linearGradient id={id + "shine"} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={glint} stopOpacity=".25" />
          <stop offset=".5" stopColor="#f5dec0" stopOpacity=".22" />
          <stop offset="1" stopColor="#1b1418" stopOpacity=".2" />
        </linearGradient>
      </defs>

      <path
        d={cuts[cut]}
        transform="translate(0 1.8)"
        fill="#2b161b"
        opacity=".18"
      />
      <path d={cuts[cut]} fill={base} />

      <g clipPath={"url(#" + id + "cut)"}>
        <ellipse
          cx="78"
          cy="24"
          rx="36"
          ry="13"
          fill="#fff0d8"
          opacity={cut === "thin" ? 0.05 : 0.09}
        />
        {highlights[cut].map((d) => (
          <path
            key={d}
            d={d}
            stroke={"url(#" + id + "shine)"}
            strokeWidth={cut === "thin" ? 2 : 3.5}
            opacity={cut === "thin" ? 0.4 : 0.72}
          />
        ))}
        {cut !== "bob" && (
          <>
            <path d="M37 46 L42 74 L36 74 Z" fill="#191318" opacity=".35" />
            <path d="M123 46 L118 74 L124 74 Z" fill="#191318" opacity=".35" />
          </>
        )}
      </g>

      {cut === "side" && (
        <path
          d="M52 25 Q64 21 76 23"
          stroke="#161015"
          strokeOpacity=".45"
          strokeWidth="1.2"
        />
      )}
    </>
  );
}
