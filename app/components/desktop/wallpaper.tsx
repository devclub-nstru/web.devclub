import Image from "next/image";
import { useDesktop } from "@/app/context/desktop-state";
import { wallpapers } from "@/app/lib/wallpaper";

export function Wallpaper({ preview = false }: { preview?: boolean }) {
  const {
    preferences: { brightness, blur, fit },
    wallpaper,
    wallpaperFailed,
    failWallpaper,
  } = useDesktop();
  const src = wallpaperFailed ? wallpapers.Campus : wallpaper;
  const campus = src === wallpapers.Campus && fit === "Fill";
  const style = {
    filter:
      [
        brightness === 100 ? "" : "brightness(" + brightness + "%)",
        blur ? "blur(" + blur + "px)" : "",
      ]
        .join(" ")
        .trim() || undefined,
  };
  const sizing =
    fit === "Fit"
      ? "object-contain"
      : fit === "Stretch"
        ? "object-fill"
        : "object-cover";
  const shared = {
    src,
    style,
    fill: true,
    unoptimized: true,
    onError: () => failWallpaper(src),
    className: blur ? "scale-110" : "",
  };
  if (preview)
    return (
      <Image
        {...shared}
        referrerPolicy="no-referrer"
        className={shared.className + " " + sizing}
        alt="Wallpaper preview"
      />
    );
  return (
    <>
      <Image
        {...shared}
        referrerPolicy="no-referrer"
        alt=""
        preload={campus}
        className={
          shared.className +
          " -z-10 hidden desktop:block " +
          (campus ? "" : sizing)
        }
      />
      <div
        className={
          "absolute inset-x-0 bottom-0 -z-10 overflow-hidden desktop:hidden " +
          (campus ? "h-[min(125vw,92%)] mask-t-from-85%" : "h-full")
        }
      >
        <Image
          {...shared}
          alt=""
          referrerPolicy="no-referrer"
          className={
            shared.className +
            " " +
            (campus
              ? "object-cover object-[81%_center] sm:object-[90%_center]"
              : sizing)
          }
        />
      </div>
    </>
  );
}
