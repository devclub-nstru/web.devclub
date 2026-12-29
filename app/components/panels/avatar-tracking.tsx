import {
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  createContext,
  useContext,
  useEffect,
  type RefObject,
  type ReactNode,
} from "react";
import { Playback } from "./illustration-motion";

type Pointer = { x: number; y: number } | null;
const Cursor = createContext<MotionValue<Pointer> | null>(null);

export function AvatarTracking({ children }: { children: ReactNode }) {
  const cursor = useMotionValue<Pointer>(null);
  const playing = useContext(Playback);
  useEffect(() => {
    if (!playing) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let point: Pointer = null;
    function refresh() {
      if (frame || !point) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (point) cursor.set({ ...point });
      });
    }
    function reset() {
      point = null;
      cursor.set(null);
    }
    function move(event: PointerEvent) {
      if (!fine.matches || event.pointerType === "touch") return reset();
      point = { x: event.clientX, y: event.clientY };
      refresh();
    }
    function out(event: PointerEvent) {
      if (!event.relatedTarget) reset();
    }
    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("pointermove", move, { signal });
    window.addEventListener("pointerout", out, { signal });
    window.addEventListener("pointercancel", reset, { signal });
    window.addEventListener("blur", reset, { signal });
    window.addEventListener("resize", refresh, { signal });
    window.addEventListener("scroll", refresh, { capture: true, signal });
    fine.addEventListener("change", reset, { signal });
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      reset();
    };
  }, [cursor, playing]);
  return <Cursor.Provider value={cursor}>{children}</Cursor.Provider>;
}

const head = { stiffness: 185, damping: 22, mass: 0.78 };
const eyes = { stiffness: 520, damping: 28, mass: 0.45 };
const reactions = [
  { tilt: -9, lift: 2, brow: 6 },
  { tilt: 11, lift: 5, brow: 3 },
  { tilt: -6, lift: 3, brow: 1 },
  { tilt: 4, lift: -3, brow: 5 },
  { tilt: -12, lift: 1, brow: 4 },
  { tilt: 7, lift: 6, brow: 2 },
  { tilt: -4, lift: -2, brow: 6 },
  { tilt: 10, lift: 3, brow: 3 },
  { tilt: -8, lift: 5, brow: 4 },
];

export function usePortraitMotion(
  seed: number,
  ref: RefObject<SVGSVGElement | null>,
) {
  const cursor = useContext(Cursor);
  const visible = useInView(ref, { amount: 0.1 });
  const running = useContext(Playback) && visible;
  const x = useSpring(0, head),
    y = useSpring(0, head);
  const eyeX = useSpring(0, eyes),
    eyeY = useSpring(0, eyes);
  const react = useSpring(0, { stiffness: 280, damping: 18, mass: 0.6 });
  useEffect(() => {
    const svg = ref.current;
    if (!cursor || !running || !svg) return;
    const button = svg.closest("button");
    function track(point: Pointer) {
      const box = point && svg?.getBoundingClientRect();
      const dx =
        point && box && box.width ? point.x - box.left - box.width / 2 : 0;
      const dy =
        point && box && box.height ? point.y - box.top - box.height * 0.49 : 0;
      const radius = Math.hypot(dx, dy, 110);
      x.set(dx / radius);
      y.set(dy / radius);
      eyeX.set((3.8 * dx) / Math.hypot(dx, dy, 50));
      eyeY.set((2.1 * dy) / Math.hypot(dx, dy, 50));
      react.set(point && button?.matches(":hover") ? 1 : 0);
    }
    track(cursor.get());
    const off = cursor.on("change", track);
    return () => {
      off();
      for (const spring of [x, y, eyeX, eyeY, react]) spring.jump(0);
    };
  }, [ref, cursor, running, x, y, eyeX, eyeY, react]);
  const variant = seed % reactions.length;
  const { tilt, lift, brow } = reactions[variant];
  return {
    running,
    head: {
      x: useTransform(() => x.get() * 4),
      y: useTransform(() => y.get() * 3 - react.get() * lift),
      rotate: useTransform(() => x.get() * 4 + react.get() * tilt),
    },
    face: {
      x: useTransform(() => x.get() * 9),
      y: useTransform(() => y.get() * 6),
      scaleX: useTransform(() => 1 - 0.055 * x.get() ** 2),
    },
    hair: {
      x: useTransform(() => x.get() * 3),
      y: useTransform(() => y.get() * 3),
    },
    nose: {
      x: useTransform(() => x.get() * 3),
      y: useTransform(() => y.get() * 2),
    },
    gaze: { x: eyeX, y: eyeY },
    brow: useTransform(() => -react.get() * brow),
    squint: useTransform(
      () =>
        1 -
        react.get() *
          ([2, 7].includes(variant) ? 0.94 : variant === 1 ? 0.7 : 0.12),
    ),
    smile: useTransform(
      () => 1 + react.get() * ([3, 5, 8].includes(variant) ? 0.42 : 0.13),
    ),
  };
}
