"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { left } from "./content";
import { Glyph, Icon } from "./icons";
import fox from "./icon.svg";
import { Shortcuts } from "./shortcuts";
import { TooltipButton } from "./tooltip";
import { WindowFrame } from "./window-frame";
import type { Panel } from "./contents";
import type { WindowStatus } from "./window-motion";

type Entry = { name: Panel; status: WindowStatus };

const press =
  "transition-[background-color,scale] duration-150 ease-out motion-safe:active:not-focus-visible:scale-97 active:opacity-80";
const tool =
  "grid size-10 place-items-center rounded-lg hover:bg-ink/6 " + press;
const raised =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-orange-800/25 font-medium text-ink shadow-sm " +
  press;
export default function Home() {
  const [windows, setWindows] = useState<Entry[]>([]);
  const keyboardInput = useRef(false);
  const launcher = useRef<HTMLElement | null>(null);
  const active = windows.findLast((entry) => entry.status === "open")?.name;
  const dock = windows.filter((entry) => entry.status === "minimized");

  function open(name: Panel) {
    if (
      document.activeElement instanceof HTMLElement &&
      !document.activeElement.closest('[role="dialog"]')
    )
      launcher.current = document.activeElement;
    setWindows((previous) => [
      ...previous
        .filter((entry) => entry.name !== name)
        .map((entry): Entry =>
          entry.status === "open" &&
          (entry.name === "Search" || entry.name === "Menu")
            ? { ...entry, status: "closing" }
            : entry,
        ),
      { name, status: "open" },
    ]);
  }
  const dismiss = useCallback((name: Panel) => {
    setWindows((previous) => previous.filter((entry) => entry.name !== name));
  }, []);
  function changeStatus(name: Panel, status: WindowStatus) {
    setWindows((previous) =>
      previous.map((entry) =>
        entry.name === name ? { ...entry, status } : entry,
      ),
    );
  }
  useEffect(() => {
    if (!active && launcher.current?.isConnected)
      launcher.current.focus({ preventScroll: true });
    function keyboard(e: KeyboardEvent) {
      keyboardInput.current = true;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("Search");
      }
      if (e.key === "Escape" && active) dismiss(active);
    }
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, [active, dismiss]);
  return (
    <main
      onPointerDownCapture={() => {
        keyboardInput.current = false;
      }}
      className="relative isolate flex h-dvh min-h-80 flex-col overflow-clip bg-[#aabd81] pt-[max(0.625rem,env(safe-area-inset-top))] pr-[max(0.625rem,env(safe-area-inset-right))] pb-[max(0.625rem,env(safe-area-inset-bottom))] pl-[max(0.625rem,env(safe-area-inset-left))] text-ink"
    >
      <Image
        src="/campus.webp"
        alt=""
        fill
        preload
        unoptimized
        className="-z-10 hidden scale-[1.01] blur-[1.5px] desktop:block"
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[min(125vw,92%)] overflow-hidden mask-t-from-85% desktop:hidden">
        <Image
          src="/campus.webp"
          alt=""
          fill
          unoptimized
          className="scale-[1.01] object-cover object-[81%_center] blur-[1.5px] sm:object-[90%_center]"
        />
      </div>
      <header className="flex items-center rounded-lg border border-white/40 bg-paper/95 px-2 py-1.5 shadow-[0_2px_8px_#22361612] sm:pr-2 sm:pl-4">
        <h1 className="mr-auto flex items-center gap-2 px-1 text-xl font-normal tracking-tight desktop:mr-5">
          <Image src={fox} width={33} height={32} alt="" />
          DevClub
        </h1>
        <nav
          aria-label="Main"
          className="mr-auto hidden items-center desktop:flex"
        >
          {([...left.slice(0, 4), "Community"] as const).map((item) => (
            <TooltipButton
              key={item}
              tooltip={`Open ${item}`}
              placement="bottom"
              onClick={() => open(item)}
              className={
                "rounded-md px-2 py-2 text-sm font-normal hover:bg-ink/6 lg:px-3 lg:text-[15px] " +
                press
              }
            >
              {item}
            </TooltipButton>
          ))}
        </nav>
        <TooltipButton
          tooltip="Join DevClub"
          placement="bottom"
          className={
            raised +
            " mr-1 shrink-0 bg-tangerine px-3 py-1.5 text-sm hover:bg-orange-300 desktop:mr-0"
          }
          onClick={() => open("Community")}
        >
          <span>
            Join<span className="hidden sm:inline"> DevClub</span>
          </span>{" "}
          <Glyph name="external" />
        </TooltipButton>
        <TooltipButton
          aria-label="Open menu"
          tooltip="Open menu"
          placement="bottom"
          className={tool + " desktop:hidden"}
          onClick={() => open("Menu")}
        >
          <Glyph name="menu" />
        </TooltipButton>
      </header>

      <div className="relative mt-2 min-h-0 flex-1">
        <Shortcuts open={open} />
        <nav
          aria-label="Quick links"
          className="grid grid-cols-4 gap-1 pt-3 desktop:hidden"
        >
          {left.slice(0, 4).map((item) => (
            <TooltipButton
              key={item}
              tooltip={`Open ${item}`}
              placement="bottom"
              onClick={() => open(item)}
              className={
                "flex flex-col items-center gap-1 rounded-lg py-2 text-xs font-medium text-white text-shadow-[0_1px_3px_#203318,0_0_4px_#203318] hover:bg-white/15 active:bg-black/10 " +
                press
              }
            >
              <Icon name={item} />
              {item}
            </TooltipButton>
          ))}
        </nav>
        <div
          className={
            "[container-type:size] pointer-events-none absolute inset-x-0 top-0 z-20 " +
            (dock.length ? "bottom-16" : "bottom-0")
          }
        >
          {windows
            .toSorted((a, b) => a.name.localeCompare(b.name))
            .map(({ name, status }) => (
              <WindowFrame
                key={name}
                keyboard={keyboardInput}
                name={name}
                active={name === active}
                status={status}
                dismiss={dismiss}
                open={open}
                close={() => changeStatus(name, "closing")}
                minimize={() => changeStatus(name, "minimized")}
                offset={windows.findIndex((entry) => entry.name === name)}
              />
            ))}
        </div>
        {dock.length > 0 && (
          <nav
            aria-label="Minimized windows"
            className="absolute bottom-0 left-1/2 flex max-w-full -translate-x-1/2 gap-1 overflow-x-auto rounded-xl border border-white/40 bg-paper/95 p-1 shadow-lg"
          >
            {dock.map(({ name }) => (
              <TooltipButton
                key={name}
                id={`dock-${name}`}
                aria-label={`Restore ${name}`}
                tooltip={`Restore ${name}`}
                placement="top"
                onClick={() => open(name)}
                className={
                  "flex h-11 shrink-0 items-center gap-2 rounded-lg px-3 text-sm hover:bg-ink/6 " +
                  press
                }
              >
                {name === "Menu" || name === "Search" ? (
                  <Glyph name={name === "Menu" ? "menu" : "search"} />
                ) : (
                  <Icon name={name} />
                )}
                {name}
              </TooltipButton>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
}
