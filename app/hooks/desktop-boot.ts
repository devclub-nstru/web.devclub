import { useEffect, useRef, useState } from "react";
import { useDesktop } from "@/app/context/desktop-state";

export function useDesktopBoot() {
  const { hydrated, wallpaper, wallpaperFailed } = useDesktop();
  const desktop = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!hydrated || started) return;
    const timeout = window.setTimeout(() => setStarted(true), 5000);
    return () => clearTimeout(timeout);
  }, [hydrated, started]);

  useEffect(() => {
    const root = desktop.current;
    if (!root || !hydrated || started) return;
    let cancelled = false;
    let timer: number;
    const images = Array.from(
      root.querySelectorAll<HTMLImageElement>("img[data-startup]"),
    );
    const assets = images
      .filter((image) => image.offsetWidth > 0)
      .map((image) => image.decode());

    Promise.allSettled([document.fonts.ready, ...assets]).then(() => {
      if (cancelled) return;
      setReady(true);
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      timer = window.setTimeout(() => setStarted(true), reduced ? 0 : 200);
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [hydrated, started, wallpaper, wallpaperFailed]);
  return { desktop, hydrated, ready, started };
}
