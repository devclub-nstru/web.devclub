import { Pause, Play } from "lucide-react";
import { motion, useInView, useSpring } from "motion/react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { TooltipButton } from "@/app/components/ui/tooltip";

const Playback = createContext<{ playing: boolean; toggle: () => void } | null>(
  null,
);
function usePlayback() {
  const playback = useContext(Playback);
  if (!playback)
    throw new Error(
      "Project illustrations need an IllustrationPlayback provider",
    );
  return playback;
}
const Running = createContext(false);

export function IllustrationPlayback({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!preference.matches);
    const syncVisibility = () => setVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    preference.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      preference.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);
  return (
    <Playback.Provider
      value={{
        playing: playing && visible,
        toggle: () => setPlaying((current) => !current),
      }}
    >
      {children}
    </Playback.Provider>
  );
}

export function IllustrationControl() {
  const { playing, toggle } = usePlayback();
  const label = playing ? "Pause illustrations" : "Play illustrations";
  return (
    <TooltipButton
      aria-label={label}
      tooltip={label}
      onClick={toggle}
      className="grid size-10 shrink-0 place-items-center rounded-lg border border-ink/15 bg-white text-ink/75 shadow-sm transition-colors hover:bg-violet-50 hover:text-violet-900 [&>svg]:size-4"
    >
      {playing ? <Pause /> : <Play />}
    </TooltipButton>
  );
}

const follow = { stiffness: 440, damping: 35, mass: 0.65 };

export function Scene({ children }: { children: ReactNode }) {
  const ref = useRef<SVGGElement>(null);
  const { playing } = usePlayback();
  const inView = useInView(ref, { amount: 0.1 });
  const x = useSpring(0, follow);
  const y = useSpring(0, follow);
  const running = playing && inView;

  useEffect(() => {
    const svg = ref.current?.ownerSVGElement;
    if (
      !running ||
      !svg ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      ).matches
    )
      return;
    const target = svg.closest<HTMLElement>("li,button") ?? svg.parentElement;
    if (!target) return;
    function move(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const rect = target?.getBoundingClientRect();
      if (!rect?.width || !rect.height) return;
      x.set(10 * ((event.clientX - rect.left) / rect.width - 0.5));
      y.set(-5 + (3 * (event.clientY - rect.top)) / rect.height);
    }
    function settle() {
      x.set(0);
      y.set(0);
    }
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerleave", settle);
    target.addEventListener("pointercancel", settle);
    return () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerleave", settle);
      target.removeEventListener("pointercancel", settle);
      x.jump(0);
      y.jump(0);
    };
  }, [running, x, y]);
  return (
    <Running.Provider value={running}>
      <motion.g ref={ref} style={{ x, y }}>
        {children}
      </motion.g>
    </Running.Provider>
  );
}

type PartProps = {
  children: ReactNode;
  frames: Keyframe[] | PropertyIndexedKeyframes;
  duration: number;
  delay?: number;
  linear?: boolean;
  className?: string;
};

export function Part({
  children,
  frames,
  duration,
  delay = 0,
  linear = false,
  className,
}: PartProps) {
  const ref = useRef<SVGGElement>(null);
  const animation = useRef<Animation | null>(null);
  const running = useContext(Running);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!running) {
      animation.current?.pause();
      return;
    }
    if (!animation.current) {
      const timeline = node.animate(frames, {
        duration,
        delay,
        iterations: Infinity,
        easing: linear ? "linear" : "ease-in-out",
      });
      animation.current = timeline;
    } else animation.current.play();
  }, [running, frames, duration, delay, linear]);
  useEffect(
    () => () => {
      animation.current?.cancel();
      animation.current = null;
    },
    [],
  );
  return (
    <g ref={ref} className={className}>
      {children}
    </g>
  );
}
