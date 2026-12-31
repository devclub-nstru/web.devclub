"use client";

import { useSite } from "@/app/context/site";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { RefreshCw } from "@/app/components/ui/doodles";
import { useState } from "react";

import { brandLogos } from "./brand-logos";

const easeOut = [0.22, 1, 0.36, 1] as const;

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.06,
      staggerChildren: 0.045,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.16,
      ease: easeOut,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.22,
      ease: easeOut,
    },
  },
  exit: {
    opacity: 0,
    y: -3,
    transition: {
      duration: 0.14,
      ease: easeOut,
    },
  },
};

export function AboutShowcase() {
  const { showcaseSets } = useSite();

  const [index, setIndex] = useState(0);
  const [keyboard, setKeyboard] = useState(false);
  const active = showcaseSets[index];

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <div aria-live="polite" className="min-h-6 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h4
                key={active.title}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={
                  keyboard ? { duration: 0 } : { duration: 0.18, ease: easeOut }
                }
                className="font-semibold"
              >
                {active.title}
              </motion.h4>
            </AnimatePresence>
          </div>
          <button
            aria-label="Switch showcase view"
            className="inline-flex min-h-10 items-center gap-2 text-sm text-ink/75 transition-colors hover:text-ink motion-safe:active:not-focus-visible:scale-97"
            onClick={(e) => {
              setKeyboard(!e.detail);
              setIndex((i) => 1 - i);
            }}
          >
            {index ? "Show toolkit" : "Show infrastructure"}
            <RefreshCw
              className={
                "size-4 " +
                (keyboard
                  ? ""
                  : "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out ") +
                (index ? "rotate-180" : "")
              }
            />
          </button>
        </div>
        <div className="min-h-11">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.title}
              variants={listVariants}
              initial={keyboard ? false : "hidden"}
              animate="visible"
              exit={keyboard ? undefined : "exit"}
              className="grid grid-cols-2 gap-1 @lg:grid-cols-3 @4xl:grid-cols-6"
            >
              {active.tools.map(([tool, url]) => (
                <motion.a
                  key={tool}
                  href={url}
                  variants={itemVariants}
                  aria-label={tool + " documentation"}
                  className="flex min-h-10 items-center gap-2 rounded-md px-1.5 text-sm wrap-anywhere underline-offset-4 transition-colors duration-150 hover:bg-ink/5 hover:underline [&>svg]:size-5 [&>svg]:shrink-0"
                >
                  {brandLogos[tool]}
                  {tool}
                </motion.a>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
