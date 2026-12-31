import { useSite } from "@/app/context/site";
import Image from "next/image";
import { useInView } from "motion/react";
import {
  ImageOff,
  Maximize2,
  Search,
  Bookmark,
} from "@/app/components/ui/doodles";
import { Camera } from "./cloud-icons";
import { useCallback, useLayoutEffect, useRef, useState, useMemo } from "react";
import { cloudPhotoUrl, type CloudPhoto } from "@/app/data/cloud";
import { toolLink } from "../window/window-tools";
import { CloudTools, fitsFormat, type PhotoFormat } from "./cloud-tools";
import { useCloudBookmarks } from "@/app/hooks/cloud-bookmarks";
import { CloudPreview } from "./cloud-preview";

function PhotoTile({
  photo,
  grid,
  saved,
  toggle,
  onOpen,
  registerRef,
}: {
  photo: CloudPhoto;
  grid: boolean;
  saved: boolean;
  toggle: () => void;
  onOpen: (photo: CloudPhoto, keyboard: boolean) => void;
  registerRef: (id: string, node: HTMLButtonElement | null) => void;
}) {
  const tile = useRef<HTMLDivElement>(null);
  const nearby = useInView(tile, { once: true, margin: "180px 0px" });
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      ref={tile}
      style={
        {
          "--tilt": (grid ? 0 : photo.tilt * 0.45) + "deg",
        } as React.CSSProperties
      }
      className={
        "group/tile relative min-w-0 break-inside-avoid focus-within:z-10 focus-within:rotate-0 motion-safe:rotate-(--tilt) motion-safe:transition-[rotate,scale] motion-safe:duration-200 motion-safe:ease-settle motion-safe:pointer-fine:hover:z-10 motion-safe:pointer-fine:hover:scale-[1.015] motion-safe:pointer-fine:hover:rotate-0 " +
        (grid ? "" : "mb-3 @sm:mb-4")
      }
    >
      <button
        ref={(node) => registerRef(photo.id, node)}
        type="button"
        aria-label={"Preview " + photo.title}
        onClick={(e) => onOpen(photo, e.detail === 0)}
        className="block w-full overflow-hidden rounded-xl border border-ink/15 bg-(--color-surface) p-1 shadow-sm transition-colors hover:border-violet-400 focus-visible:border-violet-600 focus-visible:outline-offset-2 motion-safe:active:not-focus-visible:scale-97 @sm:p-1.5"
      >
        <div
          style={{
            aspectRatio: grid ? "1" : `${photo.width} / ${photo.height}`,
          }}
          className="relative grid w-full place-items-center overflow-hidden rounded-lg bg-ink/5"
        >
          {!loaded && !errored && (
            <Camera className="absolute size-7 opacity-30" />
          )}
          {errored ? (
            <div className="flex size-full flex-col items-center justify-center gap-1 p-3 text-center text-xs text-ink/60">
              <ImageOff className="size-4" />
              <span className="max-w-full truncate">{photo.title}</span>
            </div>
          ) : (
            nearby && (
              <picture
                className="absolute inset-0"
                style={{ aspectRatio: "inherit" }}
              >
                <source
                  srcSet={`${photo.image || cloudPhotoUrl(photo.id, 420)} 420w, ${photo.image || cloudPhotoUrl(photo.id, 900)} 900w`}
                  sizes="auto, 260px"
                />
                <Image
                  src={photo.image || cloudPhotoUrl(photo.id, 900)}
                  alt={photo.title}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  unoptimized
                  referrerPolicy="no-referrer"
                  onLoad={() => setLoaded(true)}
                  onError={() => setErrored(true)}
                  className={
                    "absolute inset-0 size-full object-cover transition-[opacity,scale] duration-200 ease-settle motion-safe:pointer-fine:group-hover/tile:scale-[1.025] " +
                    (loaded ? "opacity-100" : "opacity-0")
                  }
                />
              </picture>
            )
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 grid size-7 place-items-center rounded-tool border border-ink/15 bg-(--color-surface)/95 text-ink opacity-0 shadow-sm transition-opacity duration-150 group-focus-within/tile:opacity-100 pointer-fine:group-hover/tile:opacity-100"
          >
            <Maximize2 className="size-3.5" />
          </span>
        </div>
      </button>
      <button
        type="button"
        aria-label={(saved ? "Unsave " : "Save ") + photo.title}
        aria-pressed={saved}
        onClick={toggle}
        className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-tool border border-ink/15 bg-(--color-surface)/95 text-ink shadow-sm transition-[opacity,scale] duration-150 hover:bg-violet-50 motion-safe:active:not-focus-visible:scale-95 dark:hover:bg-violet-500/20 pointer-fine:opacity-0 pointer-fine:group-focus-within/tile:opacity-100 pointer-fine:group-hover/tile:opacity-100 pointer-fine:aria-pressed:opacity-100"
      >
        <Bookmark size={17} saved={saved} />
      </button>
    </div>
  );
}

export function Cloud() {
  const { cloudPhotos, copy } = useSite();

  const { saved, toggle, warning } = useCloudBookmarks();
  const [grid, setGrid] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [format, setFormat] = useState<PhotoFormat>("All photos");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<{
    photo: CloudPhoto;
    originRect: DOMRect | null;
  } | null>(null);

  const article = useRef<HTMLElement>(null);
  const tileRefs = useRef(new Map<string, HTMLButtonElement>());
  const returnId = useRef<string | null>(null);

  const { results, photos: visible } = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/);
    const results = cloudPhotos.filter(
      (photo) =>
        (!savedOnly || saved.has(photo.id)) &&
        terms.every((word) => photo.title.toLowerCase().includes(word)),
    );
    return {
      results,
      photos: results.filter((photo) => fitsFormat(photo, format)),
    };
  }, [query, format, savedOnly, saved, cloudPhotos]);
  function reset() {
    setQuery("");
    setSavedOnly(false);
    setFormat("All photos");
  }

  useLayoutEffect(() => {
    const viewport = article.current?.closest("[data-window-scroll]");
    if (viewport) viewport.scrollTop = 0;
  }, [query, format, savedOnly, grid]);

  const registerRef = useCallback(
    (id: string, node: HTMLButtonElement | null) => {
      if (node) tileRefs.current.set(id, node);
      else tileRefs.current.delete(id);
    },
    [],
  );

  const getThumbRect = useCallback((id: string) => {
    const tile = tileRefs.current.get(id);
    const img = tile?.querySelector("img");
    const rect = (img ?? tile)?.getBoundingClientRect();
    const viewport = article.current
      ?.closest("[data-window-scroll]")
      ?.getBoundingClientRect();
    if (!rect || !viewport) return rect ?? null;
    if (rect.bottom <= viewport.top || rect.top >= viewport.bottom) return null;
    return rect;
  }, []);

  function handleOpen(photo: CloudPhoto, keyboard: boolean) {
    setActive({ photo, originRect: keyboard ? null : getThumbRect(photo.id) });
  }
  function handleClose() {
    returnId.current = active?.photo.id ?? null;
    setActive(null);
  }
  useLayoutEffect(() => {
    if (active || !returnId.current) return;
    const target =
      tileRefs.current.get(returnId.current) ??
      article.current?.querySelector("button");
    returnId.current = null;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active]);
  function toggleActive(photo: CloudPhoto) {
    if (savedOnly && saved.has(photo.id)) {
      const next = visible[(visible.indexOf(photo) + 1) % visible.length];
      if (visible.length === 1) handleClose();
      else setActive({ photo: next, originRect: null });
    }
    toggle(photo.id);
  }
  return (
    <article
      ref={article}
      className="mx-auto max-w-5xl px-3 py-4 @sm:px-6 @3xl:px-10"
    >
      <CloudTools
        query={query}
        change={setQuery}
        photos={results}
        grid={grid}
        layout={setGrid}
        format={format}
        filter={setFormat}
        savedOnly={savedOnly}
        savedCount={saved.size}
        toggleSaved={() => setSavedOnly((value) => !value)}
      />
      {warning && (
        <p
          className="mb-3 rounded-md bg-amber-100 p-2 text-sm dark:bg-amber-500/20 dark:text-amber-100"
          role="alert"
        >
          {copy["cloud"]["Browser storage is unavailable Saved photos"]}
        </p>
      )}
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-ink/10 pb-3">
        <h3 className="flex items-center gap-2 font-semibold tracking-tight @sm:text-lg">
          <Camera size={22} />
          {savedOnly ? "Saved photos" : "Photo archive"}
        </h3>
        <p
          role="status"
          className="text-xs font-medium text-ink/65 tabular-nums"
        >
          {visible.length + (visible.length === 1 ? " photo" : " photos")}
        </p>
      </div>
      {visible.length ? (
        <div
          className={
            grid
              ? "grid grid-cols-2 gap-2 @sm:gap-3 @md:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5"
              : "columns-2 gap-3 @sm:gap-4 @min-[34rem]:columns-3 @min-[54rem]:columns-4"
          }
        >
          {visible.map((photo) => (
            <PhotoTile
              key={photo.id}
              grid={grid}
              saved={saved.has(photo.id)}
              toggle={() => toggle(photo.id)}
              photo={photo}
              onOpen={handleOpen}
              registerRef={registerRef}
            />
          ))}
        </div>
      ) : (
        <div className="grid justify-items-center gap-3 py-16">
          <Search />
          <p>
            {savedOnly && !saved.size
              ? "No saved photos yet."
              : "No matching photos in this folder."}
          </p>
          <button type="button" className={toolLink} onClick={reset}>
            {copy["cloud"]["Show all photos"]}
          </button>
        </div>
      )}

      {active && (
        <CloudPreview
          photos={visible}
          saved={saved.has(active.photo.id)}
          toggleSaved={() => toggleActive(active.photo)}
          photo={active.photo}
          onSelect={(photo) =>
            setActive((prev) => (prev ? { ...prev, photo } : null))
          }
          onClose={handleClose}
          originRect={active.originRect}
          getThumbRect={getThumbRect}
        />
      )}
    </article>
  );
}
