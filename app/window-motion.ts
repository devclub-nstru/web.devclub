import { useLayoutEffect, useRef, type RefObject } from "react";
import type { Panel } from "./contents";

export type WindowStatus = "open" | "minimized" | "closing";

function criticalSpring(stiffness: number, duration: number) {
  const frequency = Math.sqrt(stiffness);
  const response = (time: number) => {
    const phase = (frequency * time) / 1000;
    return 1 - (1 + phase) * Math.exp(-phase);
  };
  const end = response(duration);
  const samples = Array.from({ length: 61 }, (_, i) =>
    (response((duration * i) / 60) / end).toFixed(5),
  );
  return { duration, easing: `linear(${samples.join(",")})` };
}

const transitions = {
  enter: criticalSpring(540, 280),
  exit: criticalSpring(780, 205),
};

function motion(
  element: HTMLElement,
  frames: Keyframe[],
  timing: KeyframeAnimationOptions,
) {
  return element.animate(frames, {
    ...timing,
    easing:
      timing.easing && CSS.supports("animation-timing-function", timing.easing)
        ? timing.easing
        : getComputedStyle(element).getPropertyValue("--ease-out"),
  });
}

export function useWindowMotion(
  name: Panel,
  status: WindowStatus,
  keyboard: RefObject<boolean>,
  dismiss: (name: Panel) => void,
) {
  const frame = useRef<HTMLElement>(null);
  const animation = useRef<Animation | null>(null);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const opening = status === "open";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const interrupted = animation.current?.playState === "running";
    const current = getComputedStyle(element);
    const snapshot = { opacity: current.opacity, transform: current.transform };
    animation.current?.cancel();
    element.hidden = false;
    const small = {
      opacity: 0,
      transform: reduced
        ? "none"
        : opening
          ? "translateY(10px) scale(.966)"
          : "translateY(6px) scale(.975)",
    };
    const full = { opacity: 1, transform: "none" };
    const start = interrupted ? snapshot : opening ? small : full;
    const timing = keyboard.current
      ? { duration: 0 }
      : reduced
        ? { duration: 100 }
        : opening
          ? transitions.enter
          : transitions.exit;
    const effect = motion(element, [start, opening ? full : small], {
      ...timing,
      fill: opening ? "none" : "forwards",
    });
    animation.current = effect;
    effect.onfinish = () => {
      if (animation.current !== effect) return;
      if (status === "closing") dismiss(name);
    };
  }, [status, name, keyboard, dismiss]);

  useLayoutEffect(() => () => animation.current?.cancel(), []);

  function finishMotion() {
    if (animation.current?.playState === "running") animation.current.finish();
  }

  return { frame, finishMotion };
}
