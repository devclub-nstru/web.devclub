import type { Topic } from "@/app/data/faq";
import { Block, ProjectArt } from "../project-art";
import { Part, Scene } from "../illustration-motion";

const equipment = {
  Projects: "code",
  "Open source": "branch",
  "DevClub OS": "monitor",
} as const;
const drawings = {
  "Getting started": (
    <>
      <path fill="#ff9f34" d="M-10 -6Q-13 10 0 26Q14 10 10 -6" />
      <path
        fill="#ff7566"
        d="M-10 -35Q-31 -22 -29 5L0 -10L29 5Q31 -22 10 -35"
      />
      <path fill="#fff8dc" d="M0 -78Q-23 -56 -12 -8Q0 -1 12 -8Q23 -56 0 -78Z" />
      <path
        fill="#ff7566"
        d="M0 -78Q-9 -69 -12 -58Q0 -53 12 -58Q9 -69 0 -78Z"
      />
      <circle cy="-38" r="9" fill="#76d5ff" />
    </>
  ),
  Membership: (
    <g transform="matrix(1 .42 0 1 0 -28)">
      <rect x="-37" y="-30" width="74" height="55" rx="5" fill="#c7b0ff" />
      <rect x="-37" y="-35" width="74" height="55" rx="5" fill="#fffbe8" />
      <path fill="#ffba60" d="M-29 -1L-28 -21L-17 -13L-6 -21L-5 -1L-17 7Z" />
      <path d="M3 -14H26M3 -5H21M3 4H26" strokeWidth="4" />
      <rect x="-6" y="-46" width="12" height="17" rx="3" fill="#71c8ef" />
    </g>
  ),
  Events: (
    <g transform="matrix(1 .42 0 1 0 -29)">
      <rect x="-32" y="-38" width="66" height="62" rx="4" fill="#ff7663" />
      <rect x="-32" y="-22" width="66" height="46" fill="#fff8e2" />
      <path d="M-18 -46v14M18 -46v14" strokeWidth="5" />
      {[-14, 0, 14].map((x) => (
        <path key={x} d={`M${x} -9v2m0 11v2`} strokeWidth="6" />
      ))}
      <path d="M9 4l6 6 12 -19" stroke="#339c86" strokeWidth="5" />
    </g>
  ),
  Learning: (
    <>
      {(["violet", "mint", "blue"] as const).map((color, i) => (
        <Block
          key={color}
          x={-30 + i * 3}
          y={-18}
          z={i * 13}
          w={53}
          d={37}
          h={13}
          color={color}
          front={<path d="M5 6h42" stroke="#fff5da" strokeWidth="6" />}
        />
      ))}
      <path
        fill="#fff8de"
        d="M-36 -57Q-13 -60 0 -41Q17 -61 36 -57V-28Q15 -28 0 -13Q-15 -28 -36 -28Z"
      />
      <path d="M0 -41V-13M-28 -48l17 7M11 -41l17 -7" />
    </>
  ),
  Opportunities: (
    <>
      <Block x={-17} y={-17} w={34} d={34} h={10} color="violet" />
      <path
        stroke="#e0881f"
        strokeWidth="6"
        d="M-20 -60H-36Q-36 -38 -16 -38M20 -60H36Q36 -38 16 -38"
      />
      <path
        fill="#ffcc4e"
        d="M-23 -66H23Q23 -32 5 -29V-16L15 -9Q0 -2 -15 -9L-5 -16V-29Q-23 -32 -23 -66Z"
      />
      <path d="M-14 -58Q-14 -44 -9 -43" stroke="white" strokeWidth="4" />
    </>
  ),
  Community: (
    <>
      <Block
        x={-18}
        y={-10}
        w={36}
        d={20}
        h={55}
        color="blue"
        front={
          <>
            <rect x="5" y="8" width="26" height="18" rx="2" fill="#a5f8c7" />
            <path d="M9 34h17M9 40h17M9 46h17" />
          </>
        }
      />
      <path d="M-10 -54V-79" strokeWidth="6" />
      <path
        d="M16 -62q14 4 14 17M19 -73q23 6 23 29M23 -84q31 9 31 40"
        stroke="#4671d6"
        strokeWidth="4"
      />
    </>
  ),
};
export function TopicArt({ topic }: { topic: Topic }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none grid size-16 shrink-0 place-items-center @sm:size-20"
    >
      {topic === "Projects" ||
      topic === "Open source" ||
      topic === "DevClub OS" ? (
        <div className="w-full [&_svg]:w-full [&>div]:h-auto">
          <ProjectArt
            project={{ art: equipment[topic] }}
            followPointer={false}
          />
        </div>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="-92 -98 184 158"
          fill="none"
          stroke="#332e45"
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="w-full overflow-visible"
        >
          <Scene followPointer={false}>
            <Block x={-41} y={-41} z={-8} w={82} d={82} h={8} color="cream" />
            <Part
              frames={[
                { transform: "translateY(0)" },
                { transform: "translateY(-3px)" },
                { transform: "translateY(0)" },
              ]}
              duration={3400}
            >
              {drawings[topic]}
            </Part>
          </Scene>
        </svg>
      )}
    </div>
  );
}
