import type { ReactNode } from "react";
import { Part, Scene } from "./illustration-motion";
import type { Project } from "@/app/data/projects";

const palette = {
  violet: ["#c7b0ff", "#9972e9", "#7752c4"],
  cream: ["#fffbed", "#f3e6c7", "#cfbea0"],
  gold: ["#ffdc73", "#ffb644", "#e98535"],
  coral: ["#ffaaa1", "#ff7566", "#de505d"],
  blue: ["#9bdcff", "#5ca7ff", "#4671d6"],
  mint: ["#93efcf", "#46c7ac", "#29968a"],
  lime: ["#cfee88", "#9cce59", "#65a74c"],
  ink: ["#706988", "#48425c", "#363147"],
};
type Color = keyof typeof palette;
export function Block({
  x = 0,
  y = 0,
  z = 0,
  w,
  d,
  h,
  color,
  children,
  front,
}: {
  x?: number;
  y?: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  color: Color;
  children?: ReactNode;
  front?: ReactNode;
}) {
  const [top, left, right] = palette[color];
  const a = w * 0.866,
    b = d * 0.866;
  return (
    <g transform={`translate(${(x - y) * 0.866} ${(x + y) / 2 - z - h})`}>
      <path
        fill={left}
        d={`M${-b} ${d / 2}l${a} ${w / 2}v${h}l${-a} ${-w / 2}Z`}
      />
      <path
        fill={right}
        d={`M${a} ${w / 2}l${-b} ${d / 2}v${h}l${b} ${-d / 2}Z`}
      />
      <path
        fill={top}
        d={`M0 0l${a} ${w / 2} ${-b} ${d / 2} ${-a} ${-w / 2}Z`}
      />
      {children && <g transform="matrix(.866 .5 -.866 .5 0 0)">{children}</g>}
      {front && <g transform={`matrix(.866 .5 0 1 ${-b} ${d / 2})`}>{front}</g>}
    </g>
  );
}
function Screen({ color, children }: { color: Color; children: ReactNode }) {
  return (
    <Block
      x={-40}
      y={-18}
      z={6}
      w={80}
      d={12}
      h={53}
      color={color}
      front={
        <>
          <rect x="5" y="5" width="70" height="41" rx="3" fill="#353149" />
          {children}
          <path d="M65 49.5h5" stroke="white" />
        </>
      }
    />
  );
}
function lift(distance: number, hold = 0.52): Keyframe[] {
  return [
    { transform: "translateY(0)", easing: "ease-in-out" },
    {
      transform: `translateY(-${distance}px)`,
      offset: hold / 2,
      easing: "ease-in-out",
    },
    { transform: "translateY(0)", offset: hold },
    { transform: "translateY(0)" },
  ];
}

function ChartBar({ color, index }: { color: Color; index: number }) {
  const [top, left, right] = palette[color];
  const x = -37 + index * 19;
  const height = 15 + index * 13;
  const growth = 6 + index * 1.5;
  const timing = { duration: 3400, delay: index * 180, linear: true };
  const stretch = [
    { transform: "scaleY(1)", easing: "ease-in-out" },
    {
      transform: `scaleY(${1 + growth / height})`,
      offset: 0.32,
      easing: "ease-in-out",
    },
    { transform: "scaleY(1)", offset: 0.64 },
    { transform: "scaleY(1)" },
  ];
  return (
    <g transform={`translate(${(x + 10) * 0.866} ${(x - 10) / 2})`}>
      <g transform="matrix(.866 .5 0 1 -24.248 14)">
        <Part
          {...timing}
          className="origin-bottom transform-fill"
          frames={stretch}
        >
          <rect y={-height} width="15" height={height} fill={left} />
        </Part>
      </g>
      <g transform="matrix(-.866 .5 0 1 12.99 7.5)">
        <Part
          {...timing}
          className="origin-bottom transform-fill"
          frames={stretch}
        >
          <rect y={-height} width="28" height={height} fill={right} />
        </Part>
      </g>
      <Part {...timing} frames={lift(growth, 0.64)}>
        <path
          transform={`translate(0 ${-height})`}
          d="M0 0l12.99 7.5-24.248 14-12.99-7.5Z"
          fill={top}
        />
      </Part>
    </g>
  );
}

function Network({ branch = false }: { branch?: boolean }) {
  return (
    <>
      <g transform="matrix(.866 .5 -.866 .5 0 -1)">
        <path d="M-23 23V-23H23M-23 3H23V23" strokeWidth="5" />
        <path d="M-23 23V-23H23M-23 3H23V23" stroke="white" strokeWidth="2" />
      </g>
      {(
        [
          [-23, -23, "violet"],
          [23, -23, "gold"],
          [-23, 23, "mint"],
          [23, 23, "coral"],
        ] as const
      ).map(([x, y, color], i) => (
        <Part
          key={i}
          frames={lift(branch ? 6 : 9, 0.34)}
          duration={branch ? 3800 : 3200}
          delay={(branch ? [0, 520, 520, 1040] : [0, 490, 1470, 980])[i]}
          linear
        >
          <Block
            x={x - 13}
            y={y - 13}
            w={26}
            d={26}
            h={i === 0 ? 29 : 19}
            color={branch ? "violet" : color}
          >
            {branch ? (
              <>
                <circle cx="13" cy="13" r="6" fill="white" />
                <Part
                  className="opacity-0"
                  duration={3800}
                  delay={[0, 520, 520, 1040][i]}
                  frames={{
                    opacity: [0, 1, 1, 0, 0],
                    offset: [0, 0.16, 0.32, 0.48, 1],
                  }}
                  linear
                >
                  <circle cx="13" cy="13" r="6" fill="#71ffd2" />
                </Part>
              </>
            ) : (
              [
                <path key="plus" d="M6 13h14M13 6v14" />,
                <path
                  key="bolt"
                  fill="white"
                  d="m15 3-10 12h7l-1 8 10-13h-7Z"
                />,
                <path key="tick" d="m5 13 6 6 10-12" strokeWidth="3" />,
                <rect
                  key="box"
                  x="7"
                  y="7"
                  width="12"
                  height="12"
                  rx="3"
                  fill="white"
                />,
              ][i]
            )}
          </Block>
        </Part>
      ))}
    </>
  );
}
const illustrations = {
  layers: (
    <>
      {(["violet", "cream", "violet"] as const).map((color, i) => (
        <Part
          key={i}
          duration={3900}
          delay={i * 100}
          frames={lift(2 + i * 4, 0.83)}
          linear
        >
          <Block x={-32} y={-32} z={i * 18} w={64} d={64} h={9} color={color}>
            {i === 2 && (
              <>
                <rect
                  x="8"
                  y="8"
                  width="48"
                  height="11"
                  rx="3"
                  fill="#fff8ef"
                />
                <rect
                  x="8"
                  y="25"
                  width="18"
                  height="31"
                  rx="3"
                  fill="#ffbc53"
                />
                <rect
                  x="32"
                  y="25"
                  width="24"
                  height="14"
                  rx="3"
                  fill="#74e5c4"
                />
                <path d="M33 46h21M33 53h13" />
              </>
            )}
          </Block>
        </Part>
      ))}
    </>
  ),
  flow: <Network />,
  diagram: (
    <>
      <Block x={-34} y={-26} w={68} d={62} h={8} color="gold" />
      <Block x={-30} y={-30} z={8} w={60} d={62} h={4} color="cream">
        <path d="M30 18v10H14v10m16-10h16v10M6 53h46" />
        <Part
          duration={4000}
          frames={{
            opacity: [0, 1, 1, 0, 0],
            offset: [0, 0.22, 0.56, 0.75, 1],
          }}
        >
          <path
            d="M30 18v10H14v10m16-10h16v10"
            stroke="#9063da"
            strokeWidth="2.8"
          />
        </Part>
        <rect x="20" y="5" width="20" height="13" rx="2" fill="#ffb644" />
        <rect x="6" y="37" width="17" height="11" rx="2" fill="#af8bf6" />
        <rect x="37" y="37" width="17" height="11" rx="2" fill="#72dfc0" />
      </Block>
      <Part
        duration={4000}
        frames={[
          { transform: "translate(0,0)", easing: "ease-in-out" },
          {
            transform: "translate(-15px,-18px)",
            offset: 0.25,
            easing: "ease-out",
          },
          {
            transform: "translate(-18px,-12px)",
            offset: 0.35,
            easing: "ease-in-out",
          },
          {
            transform: "translate(11px,5px)",
            offset: 0.58,
            easing: "ease-in-out",
          },
          { transform: "translate(0,0)", offset: 0.85 },
          { transform: "translate(0,0)" },
        ]}
        linear
      >
        <Block x={26} y={-33} z={12} w={7} d={52} h={7} color="coral">
          <path d="M0 7h7" />
          <path d="M0 52l3.5 8L7 52Z" fill="#ffe6ba" />
        </Block>
      </Part>
    </>
  ),
  stream: (
    <>
      <Block x={-24} y={-12} w={48} d={31} h={6} color="coral" />
      <Screen color="coral">
        <path fill="#ff907c" stroke="#ff907c" d="M34 14v22l18-11Z" />
        <path d="M12 40h55" stroke="white" />
        <Part
          duration={5200}
          className="origin-left transform-fill"
          frames={{
            transform: ["scaleX(.06)", "scaleX(1)", "scaleX(1)", "scaleX(.06)"],
            opacity: [1, 1, 0, 0],
            offset: [0, 0.92, 0.98, 1],
          }}
          linear
        >
          <path d="M12 40h55" stroke="#ff907c" strokeWidth="3" />
        </Part>
        <Part
          duration={5200}
          frames={{
            transform: [
              "translateX(3px)",
              "translateX(55px)",
              "translateX(55px)",
              "translateX(3px)",
            ],
            opacity: [1, 1, 0, 0],
            offset: [0, 0.92, 0.98, 1],
          }}
          linear
        >
          <circle cx="12" cy="40" r="2.6" fill="#fff" stroke="none" />
        </Part>
      </Screen>
      <Block
        x={17}
        y={10}
        w={25}
        d={18}
        h={13}
        color="gold"
        front={<path d="M6 6h13" />}
      />
    </>
  ),
  wave: (
    <>
      {[0, 13, 26].map((z, i) => (
        <g key={z} transform={`translate(0 ${-z})`}>
          <path
            fill={i === 1 ? "#66dcca" : "#6ca9fa"}
            d="M-44-7v8a44 24 0 0 0 88 0v-8Z"
          />
          <ellipse
            cy="-7"
            rx="44"
            ry="24"
            fill={i === 1 ? "#99ffdf" : "#a0deff"}
          />
        </g>
      ))}
      <ellipse cy="-34" rx="26" ry="13" fill="#5687df" />
      <Part
        duration={3000}
        frames={{
          transform: [
            "scale(.25)",
            "scale(.25)",
            "scale(.55)",
            "scale(1.6)",
            "scale(1.6)",
          ],
          opacity: [0, 0, 0.9, 0, 0],
          offset: [0, 0.3, 0.4, 0.73, 1],
        }}
        className="origin-center transform-fill"
        linear
      >
        <ellipse cy="-34" rx="25" ry="13" stroke="white" strokeWidth="2" />
      </Part>
      <Part
        duration={3000}
        frames={[
          { transform: "translateY(0)", easing: "ease-in-out" },
          { transform: "translateY(9px)", offset: 0.32, easing: "ease-out" },
          {
            transform: "translateY(-9px)",
            offset: 0.55,
            easing: "ease-in-out",
          },
          { transform: "translateY(0)", offset: 1 },
        ]}
        linear
      >
        <path
          fill="#fcf4da"
          d="M0-69q-14 18-14 26a14 12 0 0 0 28 0Q14-51 0-69Z"
        />
      </Part>
    </>
  ),
  scan: (
    <>
      <Block x={-25} y={-38} w={50} d={76} h={9} color="ink">
        <rect x="4" y="5" width="42" height="66" rx="4" fill="#fff5db" />
        <path d="M21 10h8M18 65h14" />
        <path
          fill="#ffb34d"
          d="M11 22h11v11H11Zm17 0h11v11H28ZM11 39h11v11H11Z"
        />
        <path d="M29 40h6v5h5m-11 5h4" />
        <Part
          duration={2800}
          frames={{
            transform: [
              "translateY(-17px)",
              "translateY(19px)",
              "translateY(-17px)",
            ],
          }}
        >
          <path d="M-3 36h56" stroke="#ff6557" strokeWidth="9" opacity=".25" />
          <path d="M-3 36h56" stroke="#ff5142" strokeWidth="2.5" />
        </Part>
      </Block>
    </>
  ),
  code: (
    <>
      <Block x={-40} y={-16} w={80} d={55} h={6} color="lime">
        {[16, 23, 30].map((v) => (
          <path
            key={v}
            d={`M8 ${v}h64`}
            strokeDasharray="5 3"
            strokeWidth="4"
          />
        ))}
        <rect x="29" y="37" width="22" height="12" rx="2" fill="#fff8ec" />
      </Block>
      <Screen color="lime">
        {["m30 17-10 8 10 8", "M44 13l-8 24", "m50 17 10 8-10 8"].map(
          (d, i) => (
            <Part
              key={d}
              duration={3400}
              delay={i * 240}
              frames={{
                opacity: [0.2, 1, 1, 0.2, 0.2],
                offset: [0, 0.04, 0.72, 0.78, 1],
              }}
              linear
            >
              <path d={d} stroke="#bbff92" strokeWidth="4" />
            </Part>
          ),
        )}
        <Part
          duration={1100}
          frames={{ opacity: [1, 1, 0, 0, 1], offset: [0, 0.4, 0.5, 0.9, 1] }}
        >
          <path d="M65 16v18" stroke="white" strokeWidth="2" />
        </Part>
      </Screen>
    </>
  ),
  state: (
    <>
      {(["blue", "mint", "gold", "blue"] as const).map((c, i) => (
        <Block
          key={i}
          x={i % 2 ? 3 : -34}
          y={i < 2 ? -34 : 3}
          w={31}
          d={31}
          h={22}
          color={c}
        />
      ))}
      <Part duration={3200} frames={lift(10, 0.91)} linear>
        <Block x={-19} y={-19} z={33} w={38} d={38} h={27} color="violet">
          <path d="M9 19h20M19 9v20" strokeWidth="4" stroke="white" />
        </Block>
      </Part>
    </>
  ),
  chart: (
    <>
      {(["violet", "blue", "mint", "gold"] as const).map((color, i) => (
        <ChartBar key={color} color={color} index={i} />
      ))}
      <path d="M-39-40 8-65l-5 11m5-11-13-1" strokeWidth="3" />
    </>
  ),
  ticket: (
    <>
      {(["coral", "cream", "gold"] as const).map((color, i) => (
        <Part
          key={i}
          duration={4100}
          delay={i * 180}
          linear
          frames={[
            { transform: "translate(0,0)", easing: "ease-in-out" },
            {
              transform: `translate(${(i - 1) * 10}px,${-i * 8}px)`,
              offset: 0.34,
              easing: "ease-in-out",
            },
            { transform: "translate(0,0)", offset: 0.76 },
            { transform: "translate(0,0)" },
          ]}
        >
          <Block
            x={-40 + i * 3}
            y={-14 - i * 6}
            z={i * 7}
            w={76}
            d={45}
            h={7}
            color={color}
          >
            {i === 2 && (
              <>
                <path
                  fill="#fff9da"
                  d="m24 6 5 10 12 2-9 8 2 11-10-5-10 5 2-11-9-8 12-2Z"
                />
                <path d="M48 1v43" strokeDasharray="3 4" />
                <path d="M55 8v29m5-29v29m7-29v29" strokeWidth="3" />
              </>
            )}
          </Block>
        </Part>
      ))}
    </>
  ),
  monitor: (
    <>
      <Block x={-28} y={-16} w={56} d={32} h={6} color="mint" />
      <Screen color="mint">
        <path
          d="M10 26h13l6-12 10 24 9-20 5 8h16"
          stroke="#78efc9"
          strokeWidth="3"
        />
        <Part
          className="opacity-0"
          linear
          duration={2200}
          frames={{
            transform: [
              [10, 26],
              [23, 26],
              [29, 14],
              [39, 38],
              [48, 18],
              [53, 26],
              [69, 26],
            ].map(([x, y]) => `translate(${x}px,${y}px)`),
            opacity: [0, 1, 1, 1, 1, 1, 0],
            offset: [0, 0.15, 0.28, 0.54, 0.75, 0.84, 1],
          }}
        >
          <circle r="7" fill="#78efc9" stroke="none" opacity=".32" />
          <circle r="3" fill="white" stroke="none" />
        </Part>
      </Screen>
      <Block x={-24} y={12} w={48} d={13} h={4} color="cream">
        <path d="M5 6h39" strokeDasharray="2 4" strokeWidth="4" />
      </Block>
    </>
  ),
  branch: <Network branch />,
  vault: (
    <>
      <Block x={-28} y={-28} w={56} d={56} h={10} color="ink" />
      <Block
        x={-22}
        y={-22}
        z={10}
        w={44}
        d={44}
        h={32}
        color="violet"
        front={
          <>
            <rect x="10" y="7" width="24" height="18" rx="3" fill="#fff8ef" />
            <circle cx="22" cy="15" r="3" fill="#353149" />
            <path d="M22 17v4" strokeWidth="2.5" />
          </>
        }
      />
      <Part duration={3400} frames={lift(7, 0.8)} linear>
        <Block x={-16} y={-16} z={44} w={32} d={32} h={8} color="gold">
          <path d="M8 16l5 5 11-11" stroke="#29968a" strokeWidth="3.2" />
        </Block>
      </Part>
    </>
  ),
  cluster: (
    <>
      <g transform="matrix(.866 .5 -.866 .5 0 -1)">
        <path d="M-20 -18H18V16" strokeWidth="4" />
        <path d="M-20 -18H18V16" stroke="white" strokeWidth="1.6" />
      </g>
      <Block
        x={-34}
        y={-30}
        w={24}
        d={24}
        h={38}
        color="blue"
        front={
          <>
            <path d="M5 9h14M5 16h14M5 23h10" stroke="white" strokeWidth="2" />
            <circle cx="17" cy="29" r="2" fill="#71ffd2" stroke="none" />
          </>
        }
      />
      <Part duration={3300} delay={160} frames={lift(5, 0.72)} linear>
        <Block
          x={-6}
          y={-30}
          w={24}
          d={24}
          h={52}
          color="violet"
          front={
            <>
              <path
                d="M5 10h14M5 18h14M5 26h14M5 34h10"
                stroke="white"
                strokeWidth="2"
              />
              <circle cx="17" cy="42" r="2.2" fill="#ffdc73" stroke="none" />
            </>
          }
        />
      </Part>
      <Block
        x={10}
        y={2}
        w={26}
        d={30}
        h={28}
        color="mint"
        front={
          <>
            <rect x="5" y="7" width="16" height="8" rx="2" fill="#fff8ef" />
            <path d="M6 20h14" stroke="white" strokeWidth="2" />
          </>
        }
      />
    </>
  ),
  mesh: (
    <>
      <g transform="matrix(.866 .5 -.866 .5 0 -1)">
        <path d="M-24 0H24M0 -24V24M-20 -20L20 20" strokeWidth="4.2" />
        <path
          d="M-24 0H24M0 -24V24M-20 -20L20 20"
          stroke="white"
          strokeWidth="1.6"
        />
      </g>
      {(
        [
          [-30, 6, "coral", 0],
          [6, -30, "mint", 380],
          [12, 12, "blue", 760],
        ] as const
      ).map(([x, y, color, delay]) => (
        <Part
          key={color}
          duration={3400}
          delay={delay}
          frames={lift(6, 0.5)}
          linear
        >
          <Block x={x} y={y} w={18} d={18} h={18} color={color}>
            <circle cx="9" cy="9" r="4" fill="white" />
          </Block>
        </Part>
      ))}
      <Part duration={3400} delay={190} frames={lift(8, 0.6)} linear>
        <Block x={-11} y={-11} w={22} d={22} h={36} color="gold">
          <circle cx="11" cy="11" r="5" fill="#fff8ef" />
        </Block>
      </Part>
    </>
  ),
  canvas: (
    <>
      <Block x={-34} y={-28} w={68} d={56} h={8} color="cream">
        <rect x="7" y="7" width="24" height="16" rx="3" fill="#c7b0ff" />
        <rect x="37" y="7" width="24" height="16" rx="3" fill="#74e5c4" />
        <rect x="7" y="29" width="54" height="19" rx="3" fill="#ffcf70" />
      </Block>
      <Part duration={3600} frames={lift(8, 0.76)} linear>
        <Block x={-18} y={-12} z={12} w={40} d={26} h={8} color="violet">
          <rect x="6" y="7" width="28" height="12" rx="2.5" fill="#fff8ef" />
        </Block>
      </Part>
      <Block x={20} y={14} w={14} d={14} h={12} color="coral" />
      <Block x={2} y={24} w={14} d={14} h={10} color="mint" />
    </>
  ),
  academy: (
    <>
      <Block
        x={-36}
        y={-32}
        w={34}
        d={34}
        h={20}
        color="ink"
        front={<path d="M7 8h20M7 13h14" stroke="white" strokeWidth="2" />}
      />
      <Block x={-36} y={-32} z={20} w={34} d={34} h={12} color="violet">
        <path fill="#fff8ef" stroke="none" d="M12 9v16l13-8Z" />
      </Block>
      <Block x={4} y={-30} w={32} d={60} h={14} color="cream">
        <rect x="6" y="8" width="20" height="8" rx="2" fill="#9bdcff" />
        <path d="M7 24h18M7 31h14M7 38h18" strokeWidth="2.4" />
        <rect x="6" y="45" width="20" height="7" rx="2" fill="#74e5c4" />
      </Block>
      <Part duration={3400} frames={lift(8, 0.72)} linear>
        <Block x={-30} y={8} z={6} w={28} d={28} h={9} color="gold">
          <path d="m7 14 5 5 9-10" stroke="#332e45" strokeWidth="2.8" />
        </Block>
      </Part>
    </>
  ),
  meeting: (
    <>
      <Block x={-26} y={-14} w={52} d={28} h={6} color="violet" />
      <Screen color="violet">
        <rect x="10" y="9" width="28" height="15" rx="2" fill="#9bdcff" />
        <rect x="42" y="9" width="28" height="15" rx="2" fill="#93efcf" />
        <rect x="10" y="27" width="28" height="15" rx="2" fill="#ffdc73" />
        <rect x="42" y="27" width="28" height="15" rx="2" fill="#ffaaa1" />
        <Part
          duration={3200}
          frames={{
            opacity: [0.2, 1, 1, 0.2, 0.2],
            offset: [0, 0.18, 0.6, 0.82, 1],
          }}
        >
          <rect
            x="42"
            y="9"
            width="28"
            height="15"
            rx="2"
            stroke="#71ffd2"
            strokeWidth="2.5"
          />
        </Part>
      </Screen>
      <Part duration={3600} delay={220} frames={lift(7, 0.68)} linear>
        <Block x={10} y={10} w={28} d={24} h={10} color="gold">
          <rect x="4" y="4" width="20" height="5" rx="1.5" fill="#fff8ef" />
          <path d="m9 15 4 4 7-7" stroke="#332e45" strokeWidth="2.4" />
        </Block>
      </Part>
    </>
  ),
  collab: (
    <>
      <g transform="matrix(.866 .5 -.866 .5 0 -1)">
        <path d="M-24 -20L0 0L24 -20M0 0V24" strokeWidth="4.4" />
        <path d="M-24 -20L0 0L24 -20M0 0V24" stroke="white" strokeWidth="1.8" />
      </g>
      {(
        [
          [-34, -30, "mint", 0],
          [14, -30, "gold", 360],
          [-10, 14, "coral", 720],
        ] as const
      ).map(([x, y, color, delay]) => (
        <Part
          key={color}
          duration={3400}
          delay={delay}
          frames={lift(6, 0.48)}
          linear
        >
          <Block x={x} y={y} w={20} d={20} h={16} color={color}>
            <circle cx="10" cy="10" r="4.5" fill="#fff8ef" />
          </Block>
        </Part>
      ))}
      <Part duration={3400} delay={180} frames={lift(8, 0.6)} linear>
        <Block x={-13} y={-13} w={26} d={26} h={30} color="violet">
          <circle cx="13" cy="13" r="6" fill="#fff8ef" />
          <circle cx="13" cy="13" r="2.5" fill="#7752c4" stroke="none" />
        </Block>
      </Part>
    </>
  ),
  formflow: (
    <>
      <Block x={-36} y={-34} w={72} d={68} h={6} color="cream">
        <path d="M36 22v10H18v12m18-12h18v12" strokeWidth="2.4" />
        <Part
          duration={3800}
          frames={{
            opacity: [0, 1, 1, 0, 0],
            offset: [0, 0.2, 0.62, 0.82, 1],
          }}
        >
          <path d="M36 22v10H18v12" stroke="#e98535" strokeWidth="3" />
        </Part>
        <rect x="22" y="7" width="28" height="15" rx="3" fill="#c7b0ff" />
        <rect x="7" y="44" width="22" height="15" rx="3" fill="#93efcf" />
        <rect x="43" y="44" width="22" height="15" rx="3" fill="#ffdc73" />
      </Block>
      <Part duration={3600} frames={lift(8, 0.72)} linear>
        <Block
          x={14}
          y={10}
          z={6}
          w={24}
          d={22}
          h={18}
          color="coral"
          front={
            <>
              <rect
                x="5"
                y="9"
                width="4"
                height="6"
                fill="#fff8ef"
                stroke="none"
              />
              <rect
                x="10"
                y="5"
                width="4"
                height="10"
                fill="#fff8ef"
                stroke="none"
              />
              <rect
                x="15"
                y="7"
                width="4"
                height="8"
                fill="#fff8ef"
                stroke="none"
              />
            </>
          }
        >
          <path d="M6 11h12" stroke="white" strokeWidth="2" />
        </Block>
      </Part>
    </>
  ),
  fest: (
    <>
      <Block x={-36} y={-28} w={72} d={54} h={9} color="gold">
        <rect x="8" y="8" width="22" height="16" rx="2.5" fill="#fff8ef" />
        <rect x="36" y="8" width="28" height="16" rx="2.5" fill="#93efcf" />
        <rect x="8" y="30" width="56" height="16" rx="2.5" fill="#c7b0ff" />
      </Block>
      <Part duration={3500} frames={lift(8, 0.7)} linear>
        <Block
          x={-20}
          y={-6}
          z={10}
          w={44}
          d={28}
          h={14}
          color="violet"
          front={
            <>
              <circle cx="10" cy="7" r="2" fill="#ffdc73" stroke="none" />
              <circle cx="22" cy="7" r="2" fill="#71ffd2" stroke="none" />
              <circle cx="34" cy="7" r="2" fill="#ffaaa1" stroke="none" />
            </>
          }
        >
          <path fill="#ffdc73" d="m22 4 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" />
        </Block>
      </Part>
    </>
  ),
  arena: (
    <>
      <Block x={-26} y={-18} w={52} d={30} h={6} color="blue" />
      <Screen color="blue">
        <path
          d="m24 14-8 6 8 6M56 14l8 6-8 6M44 12l-8 16"
          stroke="#93efcf"
          strokeWidth="2.8"
        />
        <rect
          x="14"
          y="34"
          width="52"
          height="4"
          rx="2"
          fill="#ffdc73"
          stroke="none"
        />
      </Screen>
      <Block x={-32} y={10} w={18} d={18} h={16} color="mint" />
      <Part duration={3200} frames={lift(7, 0.65)} linear>
        <Block x={-9} y={10} w={18} d={18} h={24} color="gold">
          <path d="M5 9h8M9 5v8" stroke="#332e45" strokeWidth="2.2" />
        </Block>
      </Part>
      <Block x={14} y={10} w={18} d={18} h={12} color="violet" />
    </>
  ),
};

export function ProjectArt({
  project,
  compact = false,
  followPointer = true,
}: {
  project: Pick<Project, "art"> & Partial<Pick<Project, "tint">>;
  compact?: boolean;
  followPointer?: boolean;
}) {
  const Container = compact ? "span" : "div";
  return (
    <Container
      aria-hidden="true"
      className={
        "grid shrink-0 place-items-center overflow-hidden " +
        (compact
          ? "size-12"
          : project.tint
            ? project.tint +
              " h-36 bg-[radial-gradient(#2021191c_1px,transparent_1px)] bg-size-[14px_14px]"
            : "h-36")
      }
    >
      <svg
        viewBox="-96 -95 192 154"
        stroke="#332e45"
        strokeWidth={compact ? 3.2 : 1.85}
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
        className={compact ? "w-12" : "w-44"}
      >
        <path
          fill="#38284a"
          opacity=".14"
          stroke="none"
          d="M-73 9 3-35 82 9 6 54Z"
        />
        <Scene followPointer={followPointer}>
          <Block x={-43} y={-43} z={-7} w={86} d={86} h={7} color="cream" />
          {illustrations[project.art]}
        </Scene>
      </svg>
    </Container>
  );
}
