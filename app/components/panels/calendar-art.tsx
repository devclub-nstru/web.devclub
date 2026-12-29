import { Part, Scene } from "./illustration-motion";
import { Block } from "./project-art";

export function CalendarArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="-98 -85 196 144"
      stroke="#332e45"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
      className="w-24 shrink-0 @min-[30rem]:w-36 @min-[48rem]:w-48"
    >
      <path
        fill="#38284a"
        opacity=".13"
        stroke="none"
        d="M-74 8 3-36 82 9 5 53Z"
      />
      <Scene>
        <Block x={-42} y={-39} w={84} d={78} h={7} color="violet" />
        <Block x={-39} y={-36} z={7} w={78} d={72} h={10} color="cream">
          {Array.from({ length: 20 }, (_, index) => (
            <rect
              key={index}
              x={7 + (index % 5) * 13.5}
              y={22 + Math.floor(index / 5) * 11.6}
              width="10"
              height="8"
              rx="1.7"
              stroke="none"
              fill={
                index === 13 ? "#ff7566" : index === 5 ? "#ffb644" : "#d8cbef"
              }
            />
          ))}
        </Block>
        <Block x={-39} y={-36} z={17} w={78} d={17} h={3} color="coral" />
        {[-27, -9, 9, 27].map((x) => (
          <Block
            key={x}
            x={x - 2}
            y={-31}
            z={20}
            w={5}
            d={6}
            h={10}
            color="gold"
          />
        ))}
        <Part
          duration={3200}
          frames={{
            transform: [
              "translateY(0px)",
              "translateY(-7px)",
              "translateY(0px)",
            ],
          }}
        >
          <circle cx="44" cy="-22" r="19" fill="#29968a" />
          <circle cx="41" cy="-25" r="19" fill="#93efcf" />
          <path d="M32 -25l6 6 12-13" strokeWidth="4" />
        </Part>
        <Part duration={2200} frames={{ opacity: [0.25, 1, 0.25] }}>
          <path fill="#ffdc73" d="M-62-55l3 9 8 3-8 3-3 9-3-9-8-3 8-3Z" />
        </Part>
      </Scene>
    </svg>
  );
}
