import Image from "next/image";
import fox from "@/app/icon.svg";

export function BootScreen({
  logo,
  name = "DevClub",
  ready = false,
  hydrated = false,
}: {
  logo?: string;
  name?: string;
  ready?: boolean;
  hydrated?: boolean;
}) {
  return (
    <div
      role="status"
      aria-label="System startup"
      data-chrome=""
      className="fixed inset-0 z-70 grid place-items-center bg-paper px-6 text-ink"
    >
      <div className="flex w-48 max-w-full min-w-0 flex-col items-center gap-5">
        <Image
          src={logo || fox}
          className="h-15 w-16 object-contain"
          unoptimized
          loading="eager"
          alt=""
          width={64}
          height={60}
        />
        <div
          aria-hidden="true"
          className="h-1.5 w-full overflow-hidden rounded-full bg-ink/12"
        >
          <div
            className={
              "h-full origin-left rounded-full bg-tangerine motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out " +
              (ready ? "scale-x-100" : hydrated ? "scale-x-60" : "scale-x-20")
            }
          />
        </div>
        <p className="max-w-full truncate text-sm font-medium tracking-wide text-ink/75">
          Starting {name}…
        </p>
      </div>
    </div>
  );
}
