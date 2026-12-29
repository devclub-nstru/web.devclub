import { useLayoutEffect, useRef, type RefObject } from "react";
import { flushSync } from "react-dom";
import type { Panel } from "@/app/components/panels/contents";

export type WindowStatus = "open" | "minimized" | "closing";

export function springCurve(
  stiffness: number,
  dampingRatio: number,
  duration: number,
) {
  const omega = Math.sqrt(stiffness);
  const response = (time: number) => {
    const t = time / 1000;
    if (dampingRatio >= 1) {
      const phase = omega * t;
      return 1 - (1 + phase) * Math.exp(-phase);
    }
    const root = Math.sqrt(1 - dampingRatio * dampingRatio);
    const omegaD = omega * root;
    return (
      1 -
      Math.exp(-dampingRatio * omega * t) *
        (Math.cos(omegaD * t) + (dampingRatio / root) * Math.sin(omegaD * t))
    );
  };
  const end = response(duration);
  const samples = Array.from({ length: 61 }, (_, i) =>
    (response((duration * i) / 60) / end).toFixed(5),
  );
  return { duration, easing: `linear(${samples.join(",")})` };
}

const transitions = {
  enter: springCurve(620, 0.96, 275),
  exit: springCurve(860, 1, 190),
  zoom: springCurve(525, 0.98, 295),
  dockIn: springCurve(400, 1, 295),
  dockOut: springCurve(490, 0.95, 295),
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

type Snapshot = { bounds: DOMRect; opacity: string; fromDock: boolean };
export type WindowSnapshots = RefObject<Map<Element, Snapshot>>;

export function useWindowSnapshots() {
  const layer = useRef<HTMLDivElement>(null);
  const snapshots = useRef(new Map<Element, Snapshot>());
  function capture(name: Panel) {
    const slot = document.getElementById("dock-" + name);
    snapshots.current.clear();
    for (const frame of layer.current?.children ?? []) {
      if (!(frame instanceof HTMLElement)) continue;
      if (!frame.hidden) {
        snapshots.current.set(frame, {
          bounds: frame.getBoundingClientRect(),
          opacity: getComputedStyle(frame).opacity,
          fromDock: false,
        });
      } else if (slot && frame.dataset.panel === name) {
        snapshots.current.set(frame, {
          bounds: slot.getBoundingClientRect(),
          opacity: "0",
          fromDock: true,
        });
      }
    }
  }
  return { layer, snapshots, capture };
}

function dockTarget(name: Panel) {
  const slot = document.getElementById("dock-" + name)?.parentElement;
  const nav = slot?.offsetParent;
  if (!slot || !(nav instanceof HTMLElement) || !slot.offsetWidth) return;
  const bounds = nav.getBoundingClientRect();
  return new DOMRect(
    bounds.x + slot.offsetLeft,
    bounds.y + slot.offsetTop,
    slot.offsetWidth,
    slot.offsetHeight,
  );
}

export function useWindowMotion(
  name: Panel,
  status: WindowStatus,
  keyboard: RefObject<boolean>,
  dismiss: (name: Panel) => void,
  snapshots: WindowSnapshots,
  dockVisible: boolean,
) {
  const frame = useRef<HTMLElement>(null);
  const previous = useRef<WindowStatus | null>(null);
  const animation = useRef<Animation | null>(null);
  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const last = previous.current;
    previous.current = status;
    const opening = status === "open";
    const minimizing = status === "minimized";
    const reflow = last === status;
    const restoring = opening && last === "minimized";
    const saved = snapshots.current.get(element);
    snapshots.current.delete(element);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reflow && (!opening || !saved || reduced || keyboard.current)) return;
    const interrupted = animation.current?.playState === "running";
    const current = getComputedStyle(element);
    const snapshot = { opacity: current.opacity, transform: current.transform };
    animation.current?.cancel();
    element.hidden = false;
    const bounds = element.getBoundingClientRect();
    const target = minimizing ? dockTarget(name) : undefined;
    const full = { opacity: 1, transform: "none" };
    const compact = target
      ? transformBetween(target, bounds, true)
      : "translateY(6px) scale(.975)";
    const end = opening
      ? full
      : { opacity: 0, transform: reduced ? "none" : compact };
    const start =
      saved && (minimizing || restoring || reflow)
        ? {
            opacity: saved.opacity,
            transform: reduced
              ? "none"
              : transformBetween(saved.bounds, bounds, saved.fromDock),
          }
        : interrupted
          ? snapshot
          : opening
            ? {
                opacity: 0,
                transform: reduced ? "none" : "translateY(10px) scale(.966)",
              }
            : full;
    const timing = keyboard.current
      ? { duration: 0 }
      : reduced
        ? { duration: 100 }
        : minimizing
          ? transitions.dockIn
          : restoring
            ? transitions.dockOut
            : reflow
              ? transitions.zoom
              : opening
                ? transitions.enter
                : transitions.exit;
    const frames: Keyframe[] = [start];
    if (!reduced && minimizing)
      frames.push({ offset: 0.78, opacity: Number(start.opacity) * 0.92 });
    if (!reduced && restoring) frames.push({ offset: 0.35, opacity: 1 });
    frames.push(end);
    const effect = motion(element, frames, {
      ...timing,
      fill: opening ? "none" : "forwards",
    });
    animation.current = effect;
    effect.onfinish = () => {
      if (animation.current !== effect) return;
      if (minimizing) element.hidden = true;
      if (status === "closing") dismiss(name);
    };
  }, [status, name, keyboard, dismiss, snapshots, dockVisible]);

  useLayoutEffect(() => () => animation.current?.cancel(), []);

  function zoom(toggle: () => void) {
    const element = frame.current;
    if (!element) return;
    const before = element.getBoundingClientRect();
    const opacity = getComputedStyle(element).opacity;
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
      [
        { transform, opacity },
        { transform: "none", opacity: 1 },
      ],
      transitions.zoom,
    );
  }

  function finishMotion() {
    if (animation.current?.playState === "running") animation.current.finish();
  }

  return { frame, zoom, finishMotion };
}
