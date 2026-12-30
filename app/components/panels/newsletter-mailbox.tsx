import { Part, Scene } from "./illustration-motion";
import { Block } from "./project-art";

export function NewsletterMailbox() {
  return (
    <div
      aria-hidden="true"
      className="grid size-20 shrink-0 place-items-center overflow-hidden @sm:size-28 @lg:size-32"
    >
      <svg
        viewBox="-96 -95 192 154"
        stroke="#332e45"
        strokeWidth="1.85"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
        className="w-20 @sm:w-32 @lg:w-36"
      >
        <path
          fill="#38284a"
          opacity=".14"
          stroke="none"
          d="M-73 9 3-35 82 9 6 54Z"
        />
        <Scene>
          <Block x={-43} y={-43} z={-7} w={86} d={86} h={7} color="cream" />
          <Block x={-9} y={-9} z={0} w={18} d={18} h={20} color="ink" />
          <Block
            x={-26}
            y={-22}
            z={20}
            w={52}
            d={42}
            h={26}
            color="coral"
            front={
              <>
                <rect
                  x="7"
                  y="7"
                  width="38"
                  height="9"
                  rx="2.5"
                  fill="#29212c"
                />
                <rect
                  x="11"
                  y="10"
                  width="30"
                  height="3.5"
                  rx="1.5"
                  fill="#fff8ef"
                />
              </>
            }
          >
            <path d="M9 12h34M9 21h22" stroke="#fff8ef" strokeOpacity=".6" />
          </Block>
          <Part
            duration={3200}
            linear
            className="origin-bottom transform-fill"
            frames={[
              { transform: "rotate(0deg)", easing: "ease-in-out" },
              {
                transform: "rotate(-18deg)",
                offset: 0.35,
                easing: "ease-in-out",
              },
              { transform: "rotate(0deg)", offset: 0.7 },
              { transform: "rotate(0deg)" },
            ]}
          >
            <Block x={27} y={-6} z={28} w={7} d={8} h={26} color="gold">
              <rect
                x="0"
                y="-8"
                width="12"
                height="9"
                rx="1.5"
                fill="#ff7566"
              />
            </Block>
          </Part>
          <Part
            duration={3400}
            linear
            frames={[
              { transform: "translate(0, 0)", easing: "ease-in-out" },
              {
                transform: "translate(6px, -11px)",
                offset: 0.45,
                easing: "ease-in-out",
              },
              { transform: "translate(0, 0)", offset: 0.9 },
              { transform: "translate(0, 0)" },
            ]}
          >
            <Block x={-38} y={6} z={49} w={30} d={22} h={5} color="cream">
              <path d="M3 3l12 9 12-9" stroke="#c2410c" strokeWidth="1.9" />
            </Block>
          </Part>
          <Part
            duration={3900}
            delay={450}
            linear
            frames={[
              { transform: "translate(0, 0)", easing: "ease-in-out" },
              {
                transform: "translate(-5px, -8px)",
                offset: 0.5,
                easing: "ease-in-out",
              },
              { transform: "translate(0, 0)" },
            ]}
          >
            <Block x={12} y={14} z={4} w={26} d={20} h={4} color="gold">
              <path d="M3 3l10 8 10-8" stroke="#332e45" strokeWidth="1.6" />
            </Block>
          </Part>
        </Scene>
      </svg>
    </div>
  );
}
