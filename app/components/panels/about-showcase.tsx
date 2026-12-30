import { RefreshCw } from "@/app/components/ui/doodles";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { TooltipButton } from "@/app/components/ui/tooltip";
import { showcaseSets } from "@/app/data/club";
import { brandLogos } from "./brand-logos";

const fadeEase = [0.4, 0, 0.2, 1] as const;

function ShowcaseCard({
  title,
  items,
  setIndex,
  reduced,
}: {
  title: string;
  items: readonly string[];
  setIndex: number;
  reduced: boolean | null;
}) {
  const transition = {
    duration: reduced ? 0 : 0.28,
    ease: fadeEase,
  };
  return (
    <div className="grid min-w-0 content-start rounded-md border border-ink/15 bg-white p-5 shadow-sm @min-[44rem]:p-6">
      <AnimatePresence initial={false}>
        <motion.div
          key={setIndex}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={transition}
          className="col-start-1 row-start-1"
        >
          <h4 className="mb-4 px-4 text-center text-xs leading-4 font-semibold tracking-wider text-ink/65 uppercase">
            {title}
          </h4>
          <div className="mx-auto grid w-full max-w-sm grid-cols-2 items-center gap-x-4 gap-y-2.5 sm:gap-x-6">
            {items.map((name) => (
              <div
                key={name}
                className="inline-flex min-w-0 items-center gap-2 py-1.5 text-xs font-medium text-ink @min-[52rem]:text-sm"
              >
                {brandLogos[name]}
                <span className="wrap-anywhere">{name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function AboutShowcase() {
  const [setIndex, setSetIndex] = useState(0);
  const [rotations, setRotations] = useState(0);
  const reduced = useReducedMotion();
  const current = showcaseSets[setIndex];

  return (
    <section className="space-y-4">
      <div>
        <h3 className="text-2xl font-medium tracking-tight">
          Tools &amp; <span className="text-[#7553bb]">projects</span>
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink/75">
          Explore the stack behind our projects and other work from campus.
        </p>
      </div>
      <div className="relative grid gap-3 @min-[44rem]:grid-cols-2 @min-[44rem]:gap-4">
        <ShowcaseCard
          title={current.leftTitle}
          items={current.leftItems}
          setIndex={setIndex}
          reduced={reduced}
        />
        <div className="flex justify-center @min-[44rem]:pointer-events-none @min-[44rem]:absolute @min-[44rem]:top-3.5 @min-[44rem]:left-1/2 @min-[44rem]:z-10 @min-[44rem]:-translate-x-1/2">
          <TooltipButton
            type="button"
            aria-label="Switch showcase view"
            tooltip="Switch showcase view"
            onClick={() => {
              setSetIndex((prev) => (prev + 1) % showcaseSets.length);
              setRotations((prev) => prev + 1);
            }}
            className="pointer-events-auto grid size-9 place-items-center rounded-full border border-ink/20 bg-white text-ink/80 shadow-sm transition-[background-color,border-color,color,scale] duration-150 ease-out hover:border-ink/35 hover:bg-paper hover:text-ink motion-safe:active:not-focus-visible:scale-92"
          >
            <motion.span
              animate={reduced ? undefined : { rotate: rotations * 180 }}
              transition={{ duration: reduced ? 0 : 0.28, ease: fadeEase }}
              className="grid place-items-center [&>svg]:size-4"
            >
              <RefreshCw />
            </motion.span>
          </TooltipButton>
        </div>
        <ShowcaseCard
          title={current.rightTitle}
          items={current.rightItems}
          setIndex={setIndex}
          reduced={reduced}
        />
      </div>
    </section>
  );
}
