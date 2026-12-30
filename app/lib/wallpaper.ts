export const scenes = ["Campus", "Sunset", "Alpine", "Orbit"] as const;
export const wallpapers = {
  Campus: "/campus.webp",
  Sunset: "/sunset.svg",
  Alpine: "/alpine.svg",
  Orbit: "/orbit.svg",
} satisfies Record<(typeof scenes)[number], string>;

export function imageLink(value: string) {
  if (value.length > 4096 || !URL.canParse(value)) return null;
  const url = new URL(value);
  return url.protocol === "https:" &&
    !url.username &&
    !url.password &&
    url.href.length <= 4096
    ? url.href
    : null;
}

export function validWallpaper(value: string) {
  return (
    Object.values(wallpapers).includes(value) ||
    (value.length <= 1800000 &&
      /^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+=*$/.test(value)) ||
    imageLink(value) === value
  );
}

export async function photo(file: File) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 12 * 1024 * 1024
  )
    throw Error("Choose a JPEG, PNG or WebP image up to 12 MB.");
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) throw Error("This image could not be read.");
  try {
    const canvas = document.createElement("canvas");
    const ratio = Math.min(1, 2048 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
    canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("Image conversion unavailable.");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.88, 0.72, 0.55]) {
      const src = canvas.toDataURL("image/jpeg", quality);
      if (validWallpaper(src)) return src;
    }
    throw Error("Choose a smaller image.");
  } finally {
    bitmap.close();
  }
}

export async function loadLink(value: string, signal: AbortSignal) {
  const src = imageLink(value);
  if (!src) throw Error("Enter a direct HTTPS image link without credentials.");
  const image = new Image();
  image.referrerPolicy = "no-referrer";
  const stop = () => image.removeAttribute("src");
  const timer = window.setTimeout(stop, 12000);
  signal.addEventListener("abort", stop);
  try {
    image.src = src;
    await image.decode();
    return src;
  } catch {
    throw Error("Could not load that image. Check the link or upload a photo.");
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", stop);
  }
}
