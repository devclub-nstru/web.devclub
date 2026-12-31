import { useSite } from "@/app/context/site";
import Image from "next/image";
import { useDesktop } from "@/app/context/desktop-state";
import { wallpapers } from "@/app/lib/wallpaper";

export function Wallpaper({ preview = false }: { preview?: boolean }) {
  const { copy, wallpapers: published } = useSite();

  const {
    preferences: { brightness, blur, fit },
    wallpaper,
    wallpaperFailed,
    failWallpaper,
  } = useDesktop();
  const replacement = Object.entries(wallpapers).find(
    ([, url]) => url === wallpaper,
  )?.[0];
  const src = wallpaperFailed
    ? wallpapers.Campus
    : (Object.entries(published).find(([key]) => key === replacement)?.[1] ??
      wallpaper);
  const campus = wallpaper === wallpapers.Campus && fit === "Fill";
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
    onError: () => failWallpaper(wallpaper),
    className: blur ? "scale-110" : "",
  };
  if (preview)
    return (
      <Image
        {...shared}
        referrerPolicy="no-referrer"
        className={shared.className + " " + sizing}
        alt={copy["wallpaper"]["Wallpaper preview"]}
      />
    );
  return (
    <>
      <Image
        {...shared}
        referrerPolicy="no-referrer"
        alt=""
        data-startup=""
        loading={campus ? undefined : "eager"}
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
          data-startup=""
          loading="eager"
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
