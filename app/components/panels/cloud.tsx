import Image from "next/image";
import { ImageOff, Maximize2, Search } from "@/app/components/ui/doodles";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { cloudPhotoUrl, cloudPhotos, type CloudPhoto } from "@/app/data/cloud";
import { WindowTools, toolLink } from "../window/window-tools";
import { CloudPreview } from "./cloud-preview";

function PhotoTile({
  photo,
  onOpen,
  registerRef,
}: {
  photo: CloudPhoto;
  onOpen: (photo: CloudPhoto, trigger: HTMLButtonElement) => void;
  registerRef: (id: string, node: HTMLButtonElement | null) => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div className="mb-3.5 break-inside-avoid @sm:mb-4">
      <button
        ref={(node) => registerRef(photo.id, node)}
        type="button"
        aria-label={"Preview " + photo.title}
        onClick={(e) => onOpen(photo, e.currentTarget)}
        style={{ "--tilt": `${photo.tilt}deg` } as React.CSSProperties}
        className={
          "group/tile relative block overflow-hidden rounded-xl border border-ink/15 bg-white p-1.5 shadow-sm transition-[transform,rotate,scale,box-shadow,border-color] duration-250 ease-settle focus-visible:border-violet-600 focus-visible:outline-offset-2 motion-safe:rotate-(--tilt) motion-safe:hover:z-10 motion-safe:hover:scale-[1.03] motion-safe:hover:rotate-0 motion-safe:hover:border-violet-400 motion-safe:hover:shadow-md motion-safe:active:not-focus-visible:scale-97 motion-reduce:rotate-0 " +
          photo.widthClass +
          " " +
          photo.alignClass
        }
      >
        <div
          style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          className="relative w-full overflow-hidden rounded-lg bg-stone-200/70"
        >
          {errored ? (
            <div className="flex size-full flex-col items-center justify-center gap-1 p-3 text-center text-xs text-ink/60">
              <ImageOff className="size-4" />
              <span className="max-w-full truncate">{photo.title}</span>
            </div>
          ) : (
            <Image
              src={cloudPhotoUrl(photo.id, 900)}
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
                "size-full object-cover transition-[opacity,transform] duration-300 ease-out group-hover/tile:scale-[1.02] " +
                (loaded ? "opacity-100" : "opacity-0")
              }
            />
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 grid size-7 place-items-center rounded-full border border-white/25 bg-black/45 text-white opacity-0 backdrop-blur-xs transition-opacity duration-150 group-focus-visible/tile:opacity-100 pointer-fine:group-hover/tile:opacity-100"
          >
            <Maximize2 className="size-3.5" />
          </span>
        </div>
      </button>
    </div>
  );
}

export function Cloud() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<{
    photo: CloudPhoto;
    originRect: DOMRect | null;
  } | null>(null);

  const article = useRef<HTMLElement>(null);
  const tileRefs = useRef(new Map<string, HTMLButtonElement>());
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const visible = cloudPhotos.filter((photo) =>
    photo.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useLayoutEffect(() => {
    const viewport = article.current?.closest("[data-window-scroll]");
    if (viewport) viewport.scrollTop = 0;
  }, [query]);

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

  const handleOpen = useCallback(
    (photo: CloudPhoto, trigger: HTMLButtonElement) => {
      lastTrigger.current = trigger;
      const img = trigger.querySelector("img");
      const originRect = (img ?? trigger).getBoundingClientRect();
      setActive({ photo, originRect });
    },
    [],
  );

  const handleClose = useCallback(() => {
    const activeId = active?.photo.id;
    setActive(null);
    requestAnimationFrame(() => {
      const target =
        (activeId ? tileRefs.current.get(activeId) : null) ??
        lastTrigger.current;
      if (target?.isConnected) target.focus({ preventScroll: true });
    });
  }, [active]);

  return (
    <article
      ref={article}
      className="mx-auto max-w-5xl px-3 py-4 @sm:px-6 @3xl:px-10"
    >
      <WindowTools
        label="Search Drive photos"
        value={query}
        change={setQuery}
      />

      <h3 className="sr-only">Cloud photo archive</h3>
      <p role="status" className="sr-only">
        {visible.length + (visible.length === 1 ? " photo" : " photos")}
      </p>

      {visible.length ? (
        <div className="columns-2 gap-3.5 pt-1 @sm:gap-4 @min-[34rem]:columns-3 @min-[54rem]:columns-4">
          {visible.map((photo) => (
            <PhotoTile
              key={photo.id}
              photo={photo}
              onOpen={handleOpen}
              registerRef={registerRef}
            />
          ))}
        </div>
      ) : (
        <div className="grid justify-items-center gap-3 py-16">
          <Search />
          <p>No matching photos in this folder.</p>
          <button
            type="button"
            className={toolLink}
            onClick={() => setQuery("")}
          >
            Show all photos
          </button>
        </div>
      )}

      {active && (
        <CloudPreview
          photos={visible.length ? visible : cloudPhotos}
          photo={active.photo}
          onSelect={(photo) =>
            setActive((prev) =>
              prev ? { ...prev, photo } : { photo, originRect: null },
            )
          }
          onClose={handleClose}
          originRect={active.originRect}
          getThumbRect={getThumbRect}
        />
      )}
    </article>
  );
}
