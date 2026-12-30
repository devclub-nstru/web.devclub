import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCw,
  X,
  ZoomIn,
  ZoomOut,
} from "@/app/components/ui/doodles";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cloudFileUrl, cloudPhotoUrl, type CloudPhoto } from "@/app/data/cloud";
import { springCurve } from "@/app/hooks/window-motion";

const openSpring = springCurve(520, 0.88, 260);
const closeSpring = springCurve(540, 0.92, 210);
const zoomSpring = springCurve(500, 0.9, 250);

const slideVariants = {
  enter: ({ dir, reduced }: { dir: number; reduced: boolean }) =>
    reduced || dir === 0
      ? { x: 0, opacity: 1, scale: 1 }
      : { x: dir > 0 ? 56 : -56, opacity: 0, scale: 0.985 },
  center: { x: 0, opacity: 1, scale: 1 },
  exit: ({ dir, reduced }: { dir: number; reduced: boolean }) =>
    reduced || dir === 0
      ? { x: 0, opacity: 0, scale: 1 }
      : { x: dir > 0 ? -56 : 56, opacity: 0, scale: 0.985 },
};

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function flipFrames(from: DOMRect, to: DOMRect): Keyframe[] {
  const dx = from.left - to.left + (from.width - to.width) / 2;
  const dy = from.top - to.top + (from.height - to.height) / 2;
  const sx = from.width / to.width;
  const sy = from.height / to.height;
  return [
    { transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` },
    { transform: "none" },
  ];
}

function PreviewImage({
  photo,
  zoom,
  rotation,
  onToggleZoom,
  imgRef,
}: {
  photo: CloudPhoto;
  zoom: number;
  rotation: number;
  onToggleZoom: () => void;
  imgRef: (node: HTMLImageElement | null) => void;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="rounded-xl border border-white/15 bg-white/8 px-6 py-8 text-center text-sm text-white/80">
        <p className="font-medium text-white">{photo.title}</p>
        <p className="mt-1 text-xs text-white/65">
          Preview image could not be loaded right now.
        </p>
        <a
          href={cloudFileUrl(photo.id)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-violet-300 underline"
        >
          Open in Google Drive
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    );
  }

  return (
    <Image
      ref={imgRef}
      src={cloudPhotoUrl(photo.id, 900)}
      alt={photo.title}
      width={photo.width}
      height={photo.height}
      priority
      unoptimized
      referrerPolicy="no-referrer"
      onClick={onToggleZoom}
      onError={() => setFailed(true)}
      style={{
        aspectRatio: `${photo.width} / ${photo.height}`,
        transform: `rotate(${rotation}deg) scale(${zoom})`,
      }}
      className={
        "h-auto max-h-full w-auto max-w-full origin-center rounded-lg object-contain shadow-2xl select-none motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle " +
        (zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in")
      }
    />
  );
}

export function CloudPreview({
  photos,
  photo,
  onSelect,
  onClose,
  originRect,
  getThumbRect,
}: {
  photos: readonly CloudPhoto[];
  photo: CloudPhoto;
  onSelect: (photo: CloudPhoto) => void;
  onClose: () => void;
  originRect: DOMRect | null;
  getThumbRect: (id: string) => DOMRect | null;
}) {
  const [maximized, setMaximized] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [direction, setDirection] = useState(0);
  const reduceMotion = !!useReducedMotion();

  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLImageElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const maximizeSnapshot = useRef<DOMRect | null>(null);
  const isClosing = useRef(false);
  const mountedRef = useRef(false);
  const activeAnimation = useRef<Animation | null>(null);

  const index = photos.indexOf(photo);

  const selectAt = useCallback(
    (nextPhoto: CloudPhoto, explicitDir?: number) => {
      if (isClosing.current || nextPhoto.id === photo.id) return;
      const nextIndex = photos.indexOf(nextPhoto);
      const dir =
        explicitDir ?? (nextIndex > index ? 1 : nextIndex < index ? -1 : 0);
      setDirection(dir);
      setZoom(1);
      setRotation(0);
      onSelect(nextPhoto);
    },
    [index, onSelect, photo.id, photos],
  );

  const step = useCallback(
    (delta: number) => {
      if (!photos.length) return;
      const next = photos[(index + delta + photos.length) % photos.length];
      selectAt(next, delta > 0 ? 1 : -1);
    },
    [index, photos, selectAt],
  );

  const handleClose = useCallback(() => {
    if (isClosing.current) return;
    isClosing.current = true;
    activeAnimation.current?.cancel();

    const backdrop = backdropRef.current;
    const dialog = dialogRef.current;
    const media = mediaRef.current;
    const targetRect = getThumbRect(photo.id);
    const fromRect = media?.getBoundingClientRect();

    if (
      reducedMotion() ||
      !backdrop ||
      !dialog ||
      !media ||
      !fromRect?.width ||
      !targetRect?.width
    ) {
      onClose();
      return;
    }

    backdrop.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: closeSpring.duration,
      easing: "ease-out",
      fill: "forwards",
    });

    dialog.animate(
      [
        { opacity: 1, backgroundColor: "var(--color-paper)" },
        { opacity: 0, backgroundColor: "transparent" },
      ],
      {
        duration: 150,
        easing: "ease-out",
        fill: "forwards",
      },
    );

    const dx =
      targetRect.left - fromRect.left + (targetRect.width - fromRect.width) / 2;
    const dy =
      targetRect.top - fromRect.top + (targetRect.height - fromRect.height) / 2;
    const sx = targetRect.width / fromRect.width;
    const sy = targetRect.height / fromRect.height;

    const anim = media.animate(
      [
        { transform: "none" },
        { transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` },
      ],
      {
        duration: closeSpring.duration,
        easing: CSS.supports("animation-timing-function", closeSpring.easing)
          ? closeSpring.easing
          : "ease-out",
        fill: "forwards",
      },
    );
    activeAnimation.current = anim;
    anim.finished.then(onClose, onClose);
  }, [getThumbRect, onClose, photo.id]);

  useLayoutEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    closeButtonRef.current?.focus({ preventScroll: true });

    if (reducedMotion()) return;
    const backdrop = backdropRef.current;
    const dialog = dialogRef.current;
    const media = mediaRef.current;

    backdrop?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 170,
      easing: "ease-out",
    });

    if (dialog && originRect?.width && media) {
      const toRect = media.getBoundingClientRect();
      if (toRect.width) {
        const anim = media.animate(flipFrames(originRect, toRect), {
          duration: openSpring.duration,
          easing: CSS.supports("animation-timing-function", openSpring.easing)
            ? openSpring.easing
            : "ease-out",
        });
        activeAnimation.current = anim;
      }
      dialog.animate(
        [
          { opacity: 0, transform: "scale(0.965)" },
          { opacity: 1, transform: "scale(1)" },
        ],
        {
          duration: openSpring.duration,
          easing: CSS.supports("animation-timing-function", openSpring.easing)
            ? openSpring.easing
            : "ease-out",
        },
      );
    } else if (dialog) {
      dialog.animate(
        [
          { opacity: 0, transform: "scale(0.95)" },
          { opacity: 1, transform: "scale(1)" },
        ],
        {
          duration: openSpring.duration,
          easing: CSS.supports("animation-timing-function", openSpring.easing)
            ? openSpring.easing
            : "ease-out",
        },
      );
    }
  }, [originRect]);

  useLayoutEffect(() => {
    const before = maximizeSnapshot.current;
    maximizeSnapshot.current = null;
    const dialog = dialogRef.current;
    if (!before || !dialog || reducedMotion()) return;
    const after = dialog.getBoundingClientRect();
    if (!after.width) return;
    dialog.animate(flipFrames(before, after), {
      duration: zoomSpring.duration,
      easing: CSS.supports("animation-timing-function", zoomSpring.easing)
        ? zoomSpring.easing
        : "ease-out",
    });
  }, [maximized]);

  useEffect(() => {
    if (!photos.length) return;
    const offsets = [-2, -1, 1, 2];
    for (const offset of offsets) {
      const neighbor = photos[(index + offset + photos.length) % photos.length];
      if (!neighbor || neighbor.id === photo.id) continue;
      const preloader = new window.Image();
      preloader.referrerPolicy = "no-referrer";
      preloader.src = cloudPhotoUrl(neighbor.id, 900);
    }
  }, [index, photo.id, photos]);

  useEffect(() => {
    const item = stripRef.current?.querySelector<HTMLElement>(
      `[data-preview-thumb="${photo.id}"]`,
    );
    item?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [photo.id]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        handleClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
        return;
      }
      if (event.key === "-") {
        event.preventDefault();
        setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
        return;
      }
      if (event.key.toLowerCase() === "r" && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setRotation((r) => (r + 90) % 360);
      }
    }
    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", onKeyDown, { capture: true });
  }, [handleClose, step]);

  function toggleMaximize() {
    maximizeSnapshot.current =
      dialogRef.current?.getBoundingClientRect() ?? null;
    setMaximized((value) => !value);
  }

  return createPortal(
    <div
      data-preview-open=""
      className="fixed inset-0 z-250 flex items-center justify-center p-2 sm:p-5"
    >
      <div
        ref={backdropRef}
        onClick={handleClose}
        className="absolute inset-0 bg-ink/45 backdrop-blur-xs"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={"Preview: " + photo.title}
        className={
          "flex flex-col overflow-hidden border border-ink/25 bg-paper shadow-2xl outline-none " +
          (maximized
            ? "fixed inset-2 rounded-xl sm:inset-3"
            : "relative h-[min(46rem,calc(100dvh-1.5rem))] w-[min(64rem,calc(100vw-1rem))] rounded-2xl")
        }
      >
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 bg-paper px-3 py-2 select-none">
          <div className="flex min-w-0 items-center gap-1.5">
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close preview"
              title="Close (Esc)"
              onClick={handleClose}
              className="grid size-8 shrink-0 place-items-center rounded-tool border border-transparent text-ink/80 transition-colors hover:border-red-600/35 hover:bg-red-500/12 hover:text-red-700 motion-safe:active:scale-92"
            >
              <X className="size-4" />
            </button>
            <button
              type="button"
              aria-label={
                maximized ? "Restore preview size" : "Maximize preview"
              }
              aria-pressed={maximized}
              title={maximized ? "Restore window" : "Maximize window"}
              onClick={toggleMaximize}
              className="grid size-8 shrink-0 place-items-center rounded-tool border border-transparent text-ink/80 transition-colors hover:border-ink/15 hover:bg-ink/6 hover:text-ink motion-safe:active:scale-92"
            >
              {maximized ? (
                <Minimize2 className="size-4" />
              ) : (
                <Maximize2 className="size-4" />
              )}
            </button>
            <div className="ml-1 min-w-0">
              <h2 className="truncate text-sm font-semibold tracking-tight text-ink">
                {photo.title}
              </h2>
              <p className="text-xs text-ink/60 tabular-nums">
                {photo.width} × {photo.height} · {index + 1} / {photos.length}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoom <= 0.75}
              onClick={() =>
                setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))
              }
              className="grid size-8 place-items-center rounded-tool border border-ink/12 bg-white text-ink/80 transition-colors hover:border-ink/30 disabled:opacity-40 motion-safe:active:scale-95"
            >
              <ZoomOut className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Reset zoom"
              onClick={() => setZoom(1)}
              className="min-w-12 rounded-tool px-1.5 py-1 text-center text-xs font-medium text-ink/75 tabular-nums hover:bg-ink/6"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              disabled={zoom >= 2.5}
              onClick={() =>
                setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))
              }
              className="grid size-8 place-items-center rounded-tool border border-ink/12 bg-white text-ink/80 transition-colors hover:border-ink/30 disabled:opacity-40 motion-safe:active:scale-95"
            >
              <ZoomIn className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Rotate clockwise"
              title="Rotate 90° (R)"
              onClick={() => setRotation((r) => (r + 90) % 360)}
              className="grid size-8 place-items-center rounded-tool border border-ink/12 bg-white text-ink/80 transition-colors hover:border-ink/30 motion-safe:active:scale-95"
            >
              <RotateCw className="size-4" />
            </button>
          </div>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#1e1d24]">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => step(-1)}
            className="absolute top-1/2 left-3 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white shadow-md transition-colors hover:bg-black/75 motion-safe:active:scale-92"
          >
            <ChevronLeft className="size-5" />
          </button>

          <AnimatePresence
            mode="popLayout"
            initial={false}
            custom={{ dir: direction, reduced: reduceMotion }}
          >
            <motion.div
              key={photo.id}
              custom={{ dir: direction, reduced: reduceMotion }}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      x: {
                        type: "spring",
                        stiffness: 460,
                        damping: 34,
                        mass: 0.72,
                      },
                      opacity: { duration: 0.16, ease: "easeOut" },
                      scale: { duration: 0.2, ease: "easeOut" },
                    }
              }
              className={
                "flex size-full [scrollbar-width:none] items-center justify-center overscroll-contain p-4 sm:p-8 [&::-webkit-scrollbar]:hidden " +
                (zoom > 1 ? "overflow-auto" : "overflow-hidden")
              }
            >
              <PreviewImage
                photo={photo}
                zoom={zoom}
                rotation={rotation}
                onToggleZoom={() => setZoom((z) => (z === 1 ? 1.6 : 1))}
                imgRef={(node) => {
                  mediaRef.current = node;
                }}
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            aria-label="Next photo"
            onClick={() => step(1)}
            className="absolute top-1/2 right-3 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white shadow-md transition-colors hover:bg-black/75 motion-safe:active:scale-92"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        <nav
          ref={stripRef}
          aria-label="Preview thumbnails"
          className="flex shrink-0 [scrollbar-width:none] items-center gap-1.5 overflow-x-auto border-t border-ink/15 bg-paper px-3 py-2 [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((item) => {
            const active = item.id === photo.id;
            return (
              <button
                key={item.id}
                type="button"
                data-preview-thumb={item.id}
                aria-label={item.title}
                aria-current={active ? "true" : undefined}
                onClick={() => selectAt(item)}
                className={
                  "relative h-11 w-11 shrink-0 overflow-hidden rounded-md border transition-[transform,border-color,opacity] duration-150 " +
                  (active
                    ? "scale-105 border-violet-600 ring-2 ring-violet-300"
                    : "border-ink/15 opacity-65 hover:opacity-100")
                }
              >
                <Image
                  src={cloudPhotoUrl(item.id, 180)}
                  alt=""
                  width={180}
                  height={Math.round((180 * item.height) / item.width)}
                  loading="lazy"
                  unoptimized
                  referrerPolicy="no-referrer"
                  className="size-full object-cover"
                />
              </button>
            );
          })}
        </nav>
      </div>
    </div>,
    document.body,
  );
}
