import { useSite } from "@/app/context/site";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Upload, Check } from "lucide-react";
import { useDesktop } from "@/app/context/desktop-state";
import { scenes, wallpapers, photo, loadLink } from "@/app/lib/wallpaper";

export function WallpaperPicker() {
  const { copy, wallpapers: published } = useSite();

  const { wallpaper, chooseWallpaper } = useDesktop();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState("");
  const task = useRef<AbortController | null>(null);
  useEffect(() => () => task.current?.abort(), [wallpaper]);
  async function apply(source: File | string) {
    task.current?.abort();
    const controller = new AbortController();
    task.current = controller;
    setBusy(true);
    setError("");
    try {
      const url = await (typeof source === "string"
        ? loadLink(source.trim(), controller.signal)
        : photo(source));
      if (!controller.signal.aborted) {
        chooseWallpaper(url);
        setLink("");
      }
    } catch (reason) {
      if (!controller.signal.aborted)
        setError(
          reason instanceof Error
            ? reason.message
            : "Unable to use this image.",
        );
    } finally {
      if (task.current === controller) setBusy(false);
    }
  }
  return (
    <fieldset disabled={busy} className="min-w-0 space-y-3 disabled:opacity-70">
      <legend className="sr-only">
        {copy["wallpaper-picker"]["Wallpaper"]}
      </legend>
      <div className="grid grid-cols-2 gap-3 @sm:grid-cols-4">
        {scenes.map((scene) => (
          <button
            key={scene}
            aria-pressed={wallpaper === wallpapers[scene]}
            onClick={() => {
              setError("");
              chooseWallpaper(wallpapers[scene]);
            }}
            className="relative min-w-0 overflow-hidden rounded-xl border border-ink/15 pb-1.5 text-sm font-medium hover:bg-ink/5 aria-pressed:ring-2 aria-pressed:ring-ink motion-safe:active:not-focus-visible:scale-97 dark:border-black/35 dark:aria-pressed:ring-tangerine"
          >
            <Image
              src={published[scene]}
              width={160}
              height={100}
              unoptimized
              alt=""
              className="mb-1.5 aspect-8/5 w-full object-cover"
            />
            {wallpaper === wallpapers[scene] && (
              <Check className="absolute inset-e-1 top-1 size-5 rounded-full bg-paper p-0.5" />
            )}
            {scene}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-ink/15 px-3 text-sm font-medium hover:bg-ink/5 has-focus-visible:outline-2 dark:border-black/35">
          <Upload className="size-4" />
          {copy["wallpaper-picker"]["Choose photo"]}{" "}
          <input
            type="file"
            className="sr-only"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void apply(file);
            }}
          />
        </label>
        <span className="text-xs text-ink/70">
          {copy["wallpaper-picker"]["JPEG PNG or WebP up to"]}
        </span>
      </div>
      {wallpaper.startsWith("https:") && (
        <button
          type="button"
          className="min-h-10 text-sm underline"
          onClick={() => setLink(wallpaper)}
        >
          {copy["wallpaper-picker"]["Edit current link"]}
        </button>
      )}
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          void apply(link);
        }}
      >
        <input
          type="text"
          inputMode="url"
          aria-label="Image link"
          placeholder={copy["wallpaper-picker"]["HTTPS image link"]}
          autoComplete="off"
          maxLength={4096}
          value={link}
          onChange={(e) => {
            setError("");
            setLink(e.target.value);
          }}
          className="h-11 min-w-0 flex-1 rounded-lg border border-ink/20 bg-paper px-3 text-base dark:border-black/40"
        />
        <button
          disabled={!link.trim()}
          className="rounded-lg bg-tangerine px-3 text-sm font-semibold text-ink disabled:cursor-default disabled:opacity-60 dark:text-paper"
        >
          {copy["wallpaper-picker"]["Use link"]}
        </button>
      </form>
      <p className="text-xs text-ink/75">
        {busy
          ? "Reading image…"
          : "Photos stay in this browser. Links load from the image host each time."}
      </p>
      {error && (
        <p role="alert" className="text-sm font-medium">
          {error}
        </p>
      )}
    </fieldset>
  );
}
