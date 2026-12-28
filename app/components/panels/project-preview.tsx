import { useState, useEffect, useRef } from "react";
import {
  Check,
  Minus,
  Plus,
  Pause,
  Play,
  RotateCcw,
  GitPullRequest,
  Bell,
  Tag,
  ArrowRight,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import { TooltipButton } from "@/app/components/ui/tooltip";

const control =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-ink/15 bg-white shadow-sm transition-[background-color,scale] duration-150 ease-out hover:bg-stone-100 motion-safe:active:not-focus-visible:scale-95 [&>svg]:size-4";
const tasks = [
  "Review the design",
  "Test the interaction",
  "Open a pull request",
];
const steps = [
  { icon: GitPullRequest, label: "Issue opened" },
  { icon: Tag, label: "Add label" },
  { icon: Bell, label: "Notify team" },
];
export function ProjectPreview({ index }: { index: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [play, setPlay] = useState<boolean>();
  const [tick, setTick] = useState(0);
  const [checked, setChecked] = useState<number[]>([]);
  const [count, setCount] = useState(0);
  const playing = play ?? (reduced === false && index === 0);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setInterval(() => {
      if (index === 0)
        setChecked((previous) =>
          previous.length === tasks.length
            ? []
            : [...previous, tasks.findIndex((_, i) => !previous.includes(i))],
        );
      if (index === 1) setTick((previous) => (previous + 1) % 4);
    }, 1400);
    return () => clearInterval(timer);
  }, [index, visible, playing]);
  const toggleLabel = playing ? "Pause preview" : "Play preview";
  return (
    <div
      ref={ref}
      className="relative grid min-h-60 min-w-0 place-items-center rounded-md border border-ink/10 bg-stone-100 bg-[radial-gradient(#20211918_1px,transparent_1px)] bg-size-[14px_14px] px-3 pt-12 pb-5"
    >
      <div className="absolute inset-x-3 top-2 flex items-center justify-between text-xs font-medium text-ink/65">
        Interactive example
        {index === 2 ? (
          <TooltipButton
            aria-label="Reset counter"
            tooltip="Reset counter"
            className={control}
            onClick={() => setCount(0)}
          >
            <RotateCcw />
          </TooltipButton>
        ) : (
          <TooltipButton
            aria-label={toggleLabel}
            tooltip={toggleLabel}
            className={control}
            onClick={() => setPlay(!playing)}
          >
            {playing ? <Pause /> : <Play />}
          </TooltipButton>
        )}
      </div>
      {index === 0 ? (
        <div className="w-full max-w-72 rounded-lg border border-ink/15 bg-white p-3 shadow-menu">
          <div className="mb-2 flex items-center justify-between text-sm font-medium">
            Component review
            <span className="text-xs text-ink/65 tabular-nums">
              {checked.length} / 3
            </span>
          </div>
          <div className="mb-2 h-1 overflow-hidden rounded-full bg-stone-100">
            <div
              className="h-full origin-left rounded-full bg-violet-600 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle"
              style={{ transform: `scaleX(${checked.length / tasks.length})` }}
            />
          </div>
          {tasks.map((task, i) => (
            <button
              key={task}
              type="button"
              aria-pressed={checked.includes(i)}
              className="group flex min-h-8 w-full items-center gap-2 rounded px-1 text-start text-sm hover:bg-violet-50 aria-pressed:text-ink/60 aria-pressed:line-through"
              onClick={() => {
                setPlay(false);
                setChecked((previous) =>
                  previous.includes(i)
                    ? previous.filter((id) => id !== i)
                    : [...previous, i],
                );
              }}
            >
              <span className="grid size-4 shrink-0 place-items-center rounded border border-ink/25 text-transparent transition-colors group-aria-pressed:border-violet-600 group-aria-pressed:bg-violet-600 group-aria-pressed:text-white">
                <Check className="size-3" />
              </span>
              {task}
            </button>
          ))}
        </div>
      ) : index === 1 ? (
        <div className="w-full text-center">
          <div className="grid grid-cols-3 gap-2">
            {steps.map(({ icon: Symbol, label }, i) => (
              <div
                key={label}
                className="relative flex flex-col items-center gap-2 text-xs"
              >
                <span
                  data-done={tick > i}
                  className="grid size-10 place-items-center rounded-lg border border-ink/15 bg-white shadow-sm transition-colors data-[done=true]:bg-teal-700 data-[done=true]:text-white"
                >
                  <Symbol className="size-5" />
                </span>
                {label}
                {i < 2 && (
                  <ArrowRight className="absolute top-3 left-full size-4 -translate-x-1/4 text-ink/50" />
                )}
              </div>
            ))}
          </div>
          <button
            className="mt-5 rounded-md border border-ink/20 bg-white px-3 py-1.5 text-sm shadow-sm hover:bg-teal-50"
            onClick={() => {
              setPlay(false);
              setTick((previous) => (previous + 1) % 4);
            }}
          >
            {tick === 3
              ? "Reset workflow"
              : tick === 0
                ? "Trigger issue"
                : "Next step"}
          </button>
        </div>
      ) : (
        <div className="grid w-full max-w-64 gap-4 rounded-lg border border-ink/15 bg-white p-4 shadow-menu">
          <div className="flex items-center justify-between">
            <button
              aria-label="Decrease count"
              className={control}
              onClick={() => setCount((value) => value - 1)}
            >
              <Minus />
            </button>
            <output className="text-3xl font-medium tabular-nums">
              {count}
            </output>
            <button
              aria-label="Increase count"
              className={control}
              onClick={() => setCount((value) => value + 1)}
            >
              <Plus />
            </button>
          </div>
          <code className="rounded-md bg-blue-50 p-2 text-center text-sm text-blue-900">
            {JSON.stringify({ count })}
          </code>
        </div>
      )}
    </div>
  );
}
