import { useSite } from "@/app/context/site";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { useDesktop } from "@/app/context/desktop-state";
import {
  actions,
  alignments,
  fits,
  modes,
  sizes,
  themes,
} from "@/app/hooks/preferences";
import { Wallpaper } from "../desktop/wallpaper";
import { WallpaperPicker } from "./wallpaper-picker";

const colors = {
  Citrus: "bg-citrus",
  Mint: "bg-[#78dfbd]",
  Lilac: "bg-[#c5afff]",
  Rose: "bg-[#ffacac]",
};
const press = "motion-safe:active:not-focus-visible:scale-97";
function Group({ children }: { children: ReactNode }) {
  return (
    <div className="divide-y divide-ink/10 rounded-xl border border-ink/10 bg-(--color-surface) px-4 shadow-xs dark:divide-black/30 dark:border-black/30">
      {children}
    </div>
  );
}
function Choices<T extends string>({
  label,
  options,
  value,
  change,
}: {
  label: string;
  options: readonly T[];
  value: T;
  change: (value: T) => void;
}) {
  return (
    <fieldset className="min-w-0 py-3">
      <legend className="float-left mb-2 w-full text-sm font-medium">
        {label}
      </legend>
      <div className="clear-both flex flex-wrap gap-1 rounded-xl bg-ink/6 p-1">
        {options.map((option) => (
          <button
            key={option}
            aria-pressed={value === option}
            className={
              "min-h-9 flex-1 rounded-lg px-2 text-sm font-medium hover:bg-ink/5 aria-pressed:bg-(--color-surface) aria-pressed:shadow-sm " +
              press
            }
            onClick={() => change(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
function Toggle({
  label,
  checked,
  change,
}: {
  label: string;
  checked: boolean;
  change: (checked: boolean) => void;
}) {
  return (
    <label className="flex min-h-13 cursor-pointer items-center justify-between gap-3 py-2 text-sm font-medium">
      {label}
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => change(e.target.checked)}
        className="h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full border border-ink/30 bg-ink/25 p-0.5 before:block before:size-4.5 before:rounded-full before:bg-white before:shadow-sm checked:bg-tangerine checked:before:translate-x-4 checked:before:bg-ink rtl:checked:before:-translate-x-4 dark:border-black/45 dark:checked:before:bg-paper forced-colors:appearance-auto"
      />
    </label>
  );
}
function Range({
  label,
  value,
  min,
  max,
  step,
  unit,
  change,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  change: (value: number) => void;
}) {
  return (
    <label className="flex min-h-12 items-center gap-3 text-sm font-medium">
      <span className="w-18">{label}</span>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => change(e.target.valueAsNumber)}
        className="h-9 min-w-0 flex-1 cursor-pointer accent-ink"
      />
      <span className="w-10 text-end tabular-nums">
        {value}
        {unit}
      </span>
    </label>
  );
}
export function Appearance() {
  const { copy } = useSite();

  const { preferences: p, update } = useDesktop();
  return (
    <>
      <Group>
        <Choices
          label="Desktop appearance"
          options={modes}
          value={p.mode}
          change={(mode) => update({ mode })}
        />
        <p className="py-3 text-sm text-ink/75">
          {copy["settings-controls"]["Applies to menus windows and panels"]}
        </p>
      </Group>
      <Group>
        <fieldset className="min-w-0 py-4">
          <legend className="float-left mb-3 w-full text-sm font-medium">
            {copy["settings-controls"]["Color theme"]}
          </legend>
          <div className="clear-both grid grid-cols-2 gap-2 @xs:grid-cols-4">
            {themes.map((theme) => (
              <button
                key={theme}
                className={
                  "flex min-h-19 flex-col items-center justify-center gap-1.5 rounded-xl border border-transparent px-2 py-2 text-center text-sm font-medium hover:bg-ink/5 aria-pressed:border-ink/40 aria-pressed:bg-paper dark:aria-pressed:border-tangerine " +
                  press
                }
                aria-pressed={theme === p.theme}
                onClick={() => update({ theme })}
              >
                <span
                  className={
                    "grid size-8 shrink-0 place-items-center rounded-full border border-black/15 text-ink dark:text-paper " +
                    colors[theme]
                  }
                >
                  {theme === p.theme && <Check className="size-5" />}
                </span>
                <span>{theme}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <Toggle
          label="Solid menu bar and dock"
          checked={p.solid}
          change={(solid) => update({ solid })}
        />
      </Group>
    </>
  );
}
export function Background() {
  const { preferences: p, update } = useDesktop();
  return (
    <>
      <WallpaperPicker />
      <Group>
        <Choices
          label="Picture position"
          value={p.fit}
          options={fits}
          change={(fit) => update({ fit })}
        />
        <Range
          label="Brightness"
          min={30}
          max={100}
          step={5}
          value={p.brightness}
          unit="%"
          change={(brightness) => update({ brightness })}
        />
        <Range
          label="Blur"
          min={0}
          max={12}
          step={1}
          value={p.blur}
          unit="px"
          change={(blur) => update({ blur })}
        />
      </Group>
    </>
  );
}
export function DesktopOptions() {
  const { preferences: p, update } = useDesktop();
  return (
    <>
      <Group>
        <Toggle
          label="Show shortcuts"
          checked={p.shortcuts}
          change={(shortcuts) => update({ shortcuts })}
        />
        <Choices
          label="Shortcut size"
          options={sizes}
          value={p.size}
          change={(size) => update({ size })}
        />
        <Toggle
          label="Label backgrounds"
          checked={p.labels}
          change={(labels) => update({ labels })}
        />
      </Group>
      <Group>
        <Choices
          label="Dock alignment"
          options={alignments}
          value={p.alignment}
          change={(alignment) => update({ alignment })}
        />
        <Toggle
          label="Magnify dock icons on hover"
          checked={p.magnify}
          change={(magnify) => update({ magnify })}
        />
        <Choices
          label="Double-click a window title"
          options={actions}
          value={p.action}
          change={(action) => update({ action })}
        />
      </Group>
    </>
  );
}
export function ClockOptions() {
  const { copy } = useSite();

  const { preferences: p, update } = useDesktop();
  return (
    <Group>
      <Toggle
        label="Show clock on desktop"
        checked={p.clock}
        change={(clock) => update({ clock })}
      />
      {p.clock && (
        <>
          <Toggle
            label="24-hour time"
            checked={p.military}
            change={(military) => update({ military })}
          />
          <Toggle
            label="Show seconds"
            checked={p.seconds}
            change={(seconds) => update({ seconds })}
          />
          <Toggle
            label="Show date"
            checked={p.showDate}
            change={(showDate) => update({ showDate })}
          />
        </>
      )}
      <p className="py-3 text-sm text-ink/70">
        {copy["settings-controls"]["Uses your local time zone The"]}
      </p>
    </Group>
  );
}
export function Preview() {
  const { copy } = useSite();

  const { wallpaperFailed } = useDesktop();
  return (
    <div>
      <div className="relative h-32 overflow-hidden rounded-xl border border-ink/15 bg-zinc-900 dark:border-black/45">
        <Wallpaper preview />
        <div className="absolute inset-x-2 top-2 flex h-5 items-center gap-1 rounded-md bg-paper px-2">
          <span className="size-2 rounded-full bg-ink" />
          <span className="h-1 w-9 rounded-full bg-ink/30" />
          <span className="h-1 w-5 rounded-full bg-ink/20" />
          <span className="ms-auto h-3 w-9 rounded bg-tangerine" />
        </div>
      </div>
      {wallpaperFailed && (
        <p role="alert" className="mt-2 text-sm">
          {
            copy["settings-controls"][
              "Wallpaper unavailable Showing Campus until you"
            ]
          }
        </p>
      )}
    </div>
  );
}
