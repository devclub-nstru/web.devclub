import { Block } from "./project-art";

export function NewsletterMailbox() {
  return (
    <div
      aria-hidden="true"
      className="grid size-28 shrink-0 place-items-center overflow-hidden @lg:size-32"
    >
      <svg
        viewBox="-96 -95 192 154"
        stroke="#332e45"
        strokeWidth="1.85"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
        className="w-32 @lg:w-36"
      >
        <path
          fill="#38284a"
          opacity=".14"
          stroke="none"
          d="M-73 9 3-35 82 9 6 54Z"
        />
        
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
        
      </svg>
    </div>
  );
}
