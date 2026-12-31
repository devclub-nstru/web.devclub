import { useSite } from "@/app/context/site";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { cloudFileUrl, cloudPhotoUrl, type CloudPhoto } from "@/app/data/cloud";
import { ArrowUpRight, ImageOff } from "../ui/doodles";

export function PreviewImage({
  photo,
  zoom,
  rotation,
  onToggleZoom,
  step,
  keyboard,
  canStep,
}: {
  photo: CloudPhoto;
  zoom: number;
  rotation: number;
  onToggleZoom: () => void;
  step: (delta: number) => void;
  keyboard: boolean;
  canStep: boolean;
}) {
  const { copy } = useSite();

  const area = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const reduced = useReducedMotion();
  const gesture = useRef<{
    id: number;
    left: number;
    top: number;
    startX: number;
    startY: number;
    time: number;
    dragged: boolean;
    image: boolean;
  } | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  useLayoutEffect(() => {
    const node = area.current;
    if (!node) return;
    const measure = () =>
      setSize({ width: node.clientWidth, height: node.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const sideways = rotation % 180 !== 0;
  const w = sideways ? photo.height : photo.width;
  const h = sideways ? photo.width : photo.height;
  const base = Math.min(size.width / photo.width, size.height / photo.height);
  const fit = Math.min(size.width / w, size.height / h);
  const horizontal = Math.max(0, (w * fit * zoom - size.width) / 2);
  const vertical = Math.max(0, (h * fit * zoom - size.height) / 2);
  useLayoutEffect(() => {
    x.jump(Math.max(-horizontal, Math.min(horizontal, x.get())));
    y.jump(Math.max(-vertical, Math.min(vertical, y.get())));
  }, [horizontal, vertical, x, y, rotation]);
  const pan = zoom > 1;
  return (
    <div ref={area} className="relative grid size-full place-items-center">
      {failed ? (
        <div className="grid justify-items-center gap-2 px-10 text-center text-sm text-ink/75">
          <ImageOff size={30} />
          <p>{copy["cloud-image"]["Preview unavailable"]}</p>
          <a
            href={photo.image || cloudFileUrl(photo.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-violet-800 underline dark:text-violet-300"
          >
            {copy["cloud-image"]["Open in Google Drive"]}{" "}
            <ArrowUpRight size={16} />
          </a>
        </div>
      ) : (
        <>
          {!loaded && (
            <span
              className="absolute size-7 rounded-full border-2 border-ink/10 border-t-violet-500 motion-safe:animate-spin"
              aria-hidden="true"
            />
          )}
          <motion.div
            style={{ x, y }}
            className={
              "absolute inset-0 grid place-items-center " +
              (pan
                ? "cursor-grab touch-pinch-zoom active:cursor-grabbing"
                : "touch-pan-y touch-pinch-zoom")
            }
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              x.stop();
              y.stop();
              gesture.current = {
                id: event.pointerId,
                left: x.get(),
                top: y.get(),
                startX: event.clientX,
                startY: event.clientY,
                time: event.timeStamp,
                dragged: false,
                image: event.target instanceof HTMLImageElement,
              };
            }}
            onPointerMove={(event) => {
              const start = gesture.current;
              if (!start || event.pointerId !== start.id) return;
              const dx = event.clientX - start.startX,
                dy = event.clientY - start.startY;
              if (!start.dragged && Math.hypot(dx, dy) < 5) return;
              start.dragged = true;
              if (pan) {
                x.set(
                  Math.max(-horizontal, Math.min(horizontal, start.left + dx)),
                );
                y.set(Math.max(-vertical, Math.min(vertical, start.top + dy)));
              } else if (canStep && !reduced) x.set(dx * 0.32);
            }}
            onPointerUp={(event) => {
              const start = gesture.current;
              if (!start || start.id !== event.pointerId) return;
              gesture.current = null;
              if (!start.dragged) {
                if (start.image) onToggleZoom();
                return;
              }
              if (pan || !canStep) return;
              const dx = event.clientX - start.startX;
              const speed =
                (dx * 1000) / Math.max(1, event.timeStamp - start.time);
              if (
                Math.abs(dx) > Math.abs(event.clientY - start.startY) &&
                (Math.abs(dx) > Math.min(96, size.width * 0.24) ||
                  (Math.abs(dx) > 15 && Math.abs(speed) > 500))
              )
                step(dx < 0 ? 1 : -1);
              else if (!reduced)
                animate(x, 0, {
                  type: "spring",
                  stiffness: 560,
                  damping: 40,
                  velocity: x.getVelocity(),
                });
            }}
            onLostPointerCapture={(event) => {
              if (gesture.current?.id !== event.pointerId) return;
              gesture.current = null;
              if (!pan) x.jump(0);
            }}
          >
            <Image
              data-id={photo.id}
              src={photo.image || cloudPhotoUrl(photo.id, 900)}
              alt={photo.title}
              width={photo.width}
              height={photo.height}
              loading="eager"
              draggable={false}
              unoptimized
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              style={{
                width: base ? photo.width * base : undefined,
                height: base ? photo.height * base : undefined,
                transform: `rotate(${rotation}deg) scale(${base ? (fit * zoom) / base : 1})`,
              }}
              className={
                "max-h-full max-w-full origin-center rounded-lg object-contain shadow-md select-none " +
                (loaded ? "opacity-100 " : "opacity-0 ") +
                (pan ? "" : "cursor-zoom-in ") +
                (keyboard
                  ? ""
                  : "motion-safe:transition-[transform,opacity] motion-safe:duration-200 motion-safe:ease-settle")
              }
            />
          </motion.div>
        </>
      )}
    </div>
  );
}
