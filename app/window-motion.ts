import { useLayoutEffect, useRef, type RefObject } from "react";
import { flushSync } from "react-dom";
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
  zoom: criticalSpring(480, 295),
  dock: criticalSpring(425, 295),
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

function transformBetween(from: DOMRect, to: DOMRect, uniform = false) {
  const x = from.left - to.left + (from.width - to.width) / 2;
  const y = from.top - to.top + (from.height - to.height) / 2;
  const sx = from.width / to.width;
  const sy = from.height / to.height;
  const scale = uniform ? Math.min(sx, sy) : `${sx},${sy}`;
  return `translate(${x}px,${y}px) scale(${scale})`;
}

export function useWindowMotion(
  name: Panel,
  status: WindowStatus,
  keyboard: RefObject<boolean>,
  dismiss: (name: Panel) => void,
) {
  const frame = useRef<HTMLElement>(null);
  const dock = useRef<DOMRect | null>(null);
  const origin = useRef<DOMRect | null>(null);
  const animation = useRef<Animation | null>(null);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const opening = status === "open";
    const minimizing = status === "minimized";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const interrupted = animation.current?.playState === "running";
    const current = getComputedStyle(element);
    const snapshot = { opacity: current.opacity, transform: current.transform };
    animation.current?.cancel();
    element.hidden = false;
    if (minimizing)
      dock.current =
        document.getElementById("dock-" + name)?.getBoundingClientRect() ??
        null;
    const compact = dock.current
      ? transformBetween(dock.current, element.getBoundingClientRect(), true)
      : opening
        ? "translateY(10px) scale(.966)"
        : "translateY(6px) scale(.975)";
    const small = { opacity: 0, transform: reduced ? "none" : compact };
    const full = { opacity: 1, transform: "none" };
    const start =
      minimizing && origin.current && !reduced
        ? {
            opacity: snapshot.opacity,
            transform: transformBetween(
              origin.current,
              element.getBoundingClientRect(),
            ),
          }
        : interrupted
          ? snapshot
          : opening
            ? small
            : full;
    origin.current = null;
    const timing = keyboard.current
      ? { duration: 0 }
      : reduced
        ? { duration: 100 }
        : dock.current
          ? transitions.dock
          : opening
            ? transitions.enter
            : transitions.exit;
    const effect = motion(element, [start, opening ? full : small], {
      ...timing,
      fill: opening ? "none" : "forwards",
    });
    animation.current = effect;
    if (opening) dock.current = null;
    effect.onfinish = () => {
      if (animation.current !== effect) return;
      if (minimizing) element.hidden = true;
      if (status === "closing") dismiss(name);
    };
  }, [status, name, keyboard, dismiss]);

  useLayoutEffect(() => () => animation.current?.cancel(), []);

  function zoom(toggle: () => void) {
    const element = frame.current;
    if (!element) return;
    const before = element.getBoundingClientRect();
    animation.current?.cancel();
    flushSync(toggle);
    if (
      keyboard.current ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const transform = transformBetween(before, element.getBoundingClientRect());
    animation.current = motion(
      element,
      [{ transform }, { transform: "none" }],
      transitions.zoom,
    );
  }

  function finishMotion() {
    if (animation.current?.playState === "running") animation.current.finish();
  }

  function captureOrigin() {
    origin.current = frame.current?.getBoundingClientRect() ?? null;
  }
  return { frame, zoom, finishMotion, captureOrigin };
}
