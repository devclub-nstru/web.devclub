import { validWallpaper, wallpapers } from "@/app/lib/wallpaper";
import { useEffect, useLayoutEffect, useState } from "react";

export const themes = ["Citrus", "Mint", "Lilac", "Rose"] as const;
export const sizes = ["Small", "Medium", "Large"] as const;
export const modes = ["Light", "Dark", "Auto"] as const;
export const actions = ["Maximize", "Minimize", "None"] as const;
export const fits = ["Fill", "Fit", "Stretch"] as const;
export const alignments = ["Start", "Center", "End"] as const;
export type Preferences = {
  mode: (typeof modes)[number];
  action: (typeof actions)[number];
  fit: (typeof fits)[number];
  alignment: (typeof alignments)[number];
  blur: number;
  clock: boolean;
  seconds: boolean;
  military: boolean;
  showDate: boolean;
  magnify: boolean;
  shortcuts: boolean;
  solid: boolean;
  brightness: number;
  size: (typeof sizes)[number];
  labels: boolean;
  theme: (typeof themes)[number];
};
export const defaults: Preferences = {
  mode: "Light",
  action: "Maximize",
  fit: "Fill",
  alignment: "Center",
  blur: 0,
  clock: false,
  seconds: false,
  military: false,
  showDate: false,
  magnify: true,
  shortcuts: true,
  solid: false,
  theme: "Citrus",
  brightness: 100,
  size: "Medium",
  labels: false,
};
const key = "devclub.preferences.v1";

function read(fallback: Preferences = defaults): Preferences {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    if (!value || typeof value !== "object") return defaults;
    const field = (key: keyof Preferences): unknown =>
      Object.getOwnPropertyDescriptor(value, key)?.value;
    function option<T extends string>(
      key: keyof Preferences,
      options: readonly T[],
      fallback: T,
    ) {
      return options.find((name) => field(key) === name) ?? fallback;
    }
    function flag(key: keyof Preferences) {
      const result = field(key);
      return typeof result === "boolean" ? result : defaults[key] === true;
    }
    const brightness = field("brightness"),
      blur = field("blur");
    return {
      mode: option("mode", modes, defaults.mode),
      action: option("action", actions, defaults.action),
      fit: option("fit", fits, defaults.fit),
      alignment: option("alignment", alignments, defaults.alignment),
      size: option("size", sizes, defaults.size),
      theme: option("theme", themes, defaults.theme),
      clock: flag("clock"),
      seconds: flag("seconds"),
      military: flag("military"),
      showDate: flag("showDate"),
      magnify: flag("magnify"),
      shortcuts: flag("shortcuts"),
      solid: flag("solid"),
      labels: flag("labels"),
      brightness:
        typeof brightness === "number" &&
        brightness >= 30 &&
        brightness <= 100 &&
        brightness % 5 === 0
          ? brightness
          : defaults.brightness,
      blur:
        typeof blur === "number" &&
        blur >= 0 &&
        blur <= 12 &&
        Number.isInteger(blur)
          ? blur
          : defaults.blur,
    };
  } catch {
    return fallback;
  }
}

const wallpaperKey = "devclub.wallpaper.v1";
function readWallpaper() {
  try {
    const src = localStorage.getItem(wallpaperKey);
    if (src && validWallpaper(src)) return src;
  } catch {
    return wallpapers.Campus;
  }
  return wallpapers.Campus;
}
export function usePreferences(hydrated: boolean) {
  const [background, setBackground] = useState(() =>
    typeof window === "undefined" ? wallpapers.Campus : readWallpaper(),
  );
  const wallpaper = hydrated ? background : wallpapers.Campus;
  const [failed, failWallpaper] = useState("");
  const [unsaved, setUnsaved] = useState(false);
  function chooseWallpaper(src: string) {
    failWallpaper("");
    setBackground(src);
    try {
      localStorage.setItem(wallpaperKey, src);
      setUnsaved(false);
    } catch {
      setUnsaved(true);
    }
  }
  const [saved, setSaved] = useState(() =>
    typeof window === "undefined" ? defaults : read(),
  );
  const preferences = hydrated ? saved : defaults;
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === wallpaperKey || event.key === null) {
        failWallpaper("");
        setBackground(readWallpaper());
        setUnsaved(false);
      }
      if (event.key !== key && event.key !== null) return;
      setSaved(read());
      setTemporary(false);
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = preferences.theme;
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    const original = meta?.content;
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    function apply() {
      const dark =
        preferences.mode === "Dark" ||
        (preferences.mode === "Auto" && scheme.matches);
      root.toggleAttribute("data-dark", dark);
      if (meta)
        meta.content = dark
          ? "#24252b"
          : getComputedStyle(root).getPropertyValue("--color-paper").trim();
    }
    apply();
    scheme.addEventListener("change", apply);
    return () => {
      scheme.removeEventListener("change", apply);
      root.removeAttribute("data-dark");
      delete root.dataset.theme;
      if (meta && original) meta.content = original;
    };
  }, [preferences.theme, preferences.mode]);
  function update(patch: Partial<Preferences>) {
    const next = { ...(temporary ? saved : read(saved)), ...patch };
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }
  return {
    preferences,
    update,
    temporary: temporary || unsaved,
    wallpaper,
    chooseWallpaper,
    wallpaperFailed: failed === wallpaper,
    failWallpaper,
  };
}
