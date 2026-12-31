"use client";

import { useSite } from "@/app/context/site";
import { BootScreen } from "./boot-screen";
import { useDesktopBoot } from "@/app/hooks/desktop-boot";
import { Wallpaper } from "./wallpaper";
import { MenuClock } from "./menu-clock";
import { AnimatePresence } from "motion/react";
import Image from "next/image";
import {
  type RefObject,
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { FloatingDock } from "@/app/components/ui/floating-dock";
import { left } from "@/app/data/content";
import { Glyph, Icon } from "@/app/components/ui/icons";
import fox from "@/app/icon.svg";
import { DesktopProvider, useDesktop } from "@/app/context/desktop-state";
import { NewsletterProvider } from "@/app/context/newsletter-state";
import type { NewsletterIssue } from "@/app/data/newsletter";
import { Navigation } from "@/app/components/layout/navigation";
import { Shortcuts } from "@/app/components/desktop/shortcuts";
import { TooltipButton } from "@/app/components/ui/tooltip";
import { WindowFrame } from "@/app/components/window/window-frame";
import type { Panel } from "@/app/components/panels/contents";
import {
  useWindowSnapshots,
  type WindowStatus,
} from "@/app/hooks/window-motion";

type Entry = { name: Panel; status: WindowStatus };

const press =
  "transition-[background-color,scale] duration-150 ease-out motion-safe:active:not-focus-visible:scale-97 active:opacity-80";
const tool =
  "grid size-10 place-items-center rounded-lg hover:bg-ink/6 " + press;
const raised =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-orange-800/25 font-medium text-ink dark:text-paper shadow-sm " +
  press;

export function DesktopShell({
  issues,
}: {
  issues: readonly NewsletterIssue[];
}) {
  return (
    <NewsletterProvider issues={issues}>
      <DesktopProvider>
        <Desktop />
      </DesktopProvider>
    </NewsletterProvider>
  );
}

function Desktop() {
  const { copy, brand } = useSite();
  const { desktop, hydrated, ready, started } = useDesktopBoot();
  return (
    <>
      {!started && (
        <BootScreen
          name={copy["desktop-shell"]["DevClub"]}
          logo={brand.logo}
          hydrated={hydrated}
          ready={ready}
        />
      )}
      <DesktopSurface desktop={desktop} started={started} />
    </>
  );
}

function DesktopSurface({
  desktop,
  started,
}: {
  desktop: RefObject<HTMLElement | null>;
  started: boolean;
}) {
  const { copy, brand } = useSite();
  const { label, items, preferences } = useDesktop();

  const [windows, setWindows] = useState<Entry[]>([]);
  const keyboardInput = useRef(false);
  const { layer, snapshots, capture } = useWindowSnapshots();
  const launcher = useRef<HTMLElement | null>(null);
  const active = windows.findLast((entry) => entry.status === "open")?.name;
  const dock = windows.filter((entry) => entry.status === "minimized");

  function open(name: Panel) {
    if (dock.some((item) => item.name === name)) capture(name);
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
    if (status === "minimized") capture(name);
    setWindows((previous) =>
      previous.map((entry) =>
        entry.name === name ? { ...entry, status } : entry,
      ),
    );
  }
  const openLinkedHelp = useEffectEvent(() => open("FAQ"));
  const openLinkedPanel = useEffectEvent((panel: Panel) => open(panel));
  useEffect(() => {
    const hashPanels: Record<string, Panel> = {
      about: "About",
      "join-devclub": "Join DevClub",
      projects: "Projects",
      events: "Events",
      resources: "Resources",
      terminal: "Terminal",
      community: "Community",
      newsletter: "Newsletter",
      cloud: "Cloud",
      faq: "FAQ",
      trash: "Trash",
      settings: "Settings",
    };
    function follow() {
      const hash = window.location.hash;
      if (/^#faq\/[a-z-]+$/.test(hash)) {
        openLinkedHelp();
        return;
      }
      const match = /^#panel\/([a-z-]+)$/.exec(hash);
      if (match && hashPanels[match[1]]) {
        openLinkedPanel(hashPanels[match[1]]);
      }
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  const openSearch = useEffectEvent(() => open("Search"));
  useEffect(() => {
    if (!active && launcher.current?.isConnected)
      launcher.current.focus({ preventScroll: true });
    function keyboard(e: KeyboardEvent) {
      if (
        e.defaultPrevented ||
        (e.target instanceof Element &&
          e.target.closest('[role="menu"],textarea'))
      )
        return;
      keyboardInput.current = true;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
      if (e.key === "Escape" && active) {
        if (e.target instanceof Element && e.target.closest('[role="listbox"]'))
          return;
        if (document.querySelector('[role="combobox"][aria-expanded="true"]'))
          return;
        dismiss(active);
      }
    }
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, [active, dismiss]);
  return (
    <main
      ref={desktop}
      inert={!started}
      data-fit={preferences.fit === "Fit" || undefined}
      onPointerDownCapture={() => {
        keyboardInput.current = false;
      }}
      className="relative isolate flex h-dvh min-h-80 flex-col overflow-clip bg-[#aabd81] pt-[max(0.625rem,env(safe-area-inset-top))] pr-[max(0.625rem,env(safe-area-inset-right))] pb-[max(0.625rem,env(safe-area-inset-bottom))] pl-[max(0.625rem,env(safe-area-inset-left))] text-ink inert:invisible data-fit:bg-zinc-900"
    >
      <Wallpaper />
      <header
        data-chrome=""
        data-solid={preferences.solid || undefined}
        className="flex items-center rounded-lg border border-white/40 bg-paper/95 px-2 py-1.5 text-ink shadow-[0_2px_8px_#22361612] data-solid:bg-paper sm:pr-2 sm:pl-4 dark:border-black/40"
      >
        <h1 className="mr-auto flex items-center gap-2 px-1 text-xl font-normal tracking-tight desktop:mr-5">
          <Image
            unoptimized
            data-startup=""
            loading="eager"
            src={brand.logo || fox}
            width={33}
            height={32}
            alt=""
          />
          {copy["desktop-shell"]["DevClub"]}
        </h1>
        <Navigation open={open} />
        {preferences.clock && <MenuClock />}
        <TooltipButton
          tooltip="Join DevClub"
          placement="bottom"
          className={
            raised +
            " mr-1 shrink-0 bg-tangerine px-3 py-1.5 text-sm text-ink hover:bg-orange-300 dark:text-paper desktop:hidden"
          }
          onClick={() => open("Join DevClub")}
        >
          <span>
            {copy["desktop-shell"]["Join"]}
            <span className="hidden sm:inline">
              {" "}
              {copy["desktop-shell"]["DevClub"]}
            </span>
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

      <div
        data-size={preferences.size}
        data-labels={preferences.labels || undefined}
        className="group/workspace relative mt-2 min-h-0 flex-1"
      >
        <Shortcuts open={open} />
        <nav
          aria-label="Quick links"
          data-hidden={!preferences.shortcuts || undefined}
          className="grid grid-cols-4 gap-1 pt-3 data-hidden:hidden desktop:hidden group-data-[size=Large]/workspace:[&_button>svg]:size-11 group-data-[size=Small]/workspace:[&_button>svg]:size-7"
        >
          {left
            .filter(
              (id) => !items.some((entry) => entry.id === id && entry.trashed),
            )
            .map((item) => (
              <TooltipButton
                key={item}
                tooltip={`Open ${label(item)}`}
                placement="bottom"
                onClick={() => open(item)}
                className={
                  "flex flex-col items-center gap-1 rounded-lg py-2 text-xs font-medium text-white text-shadow-[0_1px_3px_#203318,0_0_4px_#203318] hover:bg-white/15 active:bg-black/10 " +
                  press
                }
              >
                <Icon name={item} />
                <span className="max-w-full truncate rounded px-1 group-data-labels/workspace:bg-black/65">
                  {label(item)}
                </span>
              </TooltipButton>
            ))}
        </nav>
        <div
          ref={layer}
          className={
            "@container-size pointer-events-none absolute inset-x-0 top-0 z-20 " +
            (dock.length ? "bottom-16" : "bottom-0")
          }
        >
          {windows
            .toSorted((a, b) => a.name.localeCompare(b.name))
            .map(({ name, status }) => (
              <WindowFrame
                key={name}
                keyboard={keyboardInput}
                snapshots={snapshots}
                dockVisible={dock.length > 0}
                name={name}
                active={started && name === active}
                status={status}
                dismiss={dismiss}
                open={open}
                close={() => changeStatus(name, "closing")}
                minimize={() => changeStatus(name, "minimized")}
                offset={windows.findIndex((entry) => entry.name === name)}
              />
            ))}
        </div>
        <div
          data-chrome=""
          data-align={preferences.alignment}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center data-[align=End]:justify-end data-[align=Start]:justify-start"
        >
          <AnimatePresence>
            {dock.length > 0 && (
              <FloatingDock
                items={dock.map(({ name }) => ({
                  id: `dock-${name}`,
                  title: label(name),
                  ariaLabel: `Restore ${label(name)}`,
                  onClick: () => open(name),
                  icon:
                    name === "Settings" ? (
                      <Glyph name="settings" />
                    ) : name === "Menu" || name === "Search" ? (
                      <Glyph name={name === "Menu" ? "menu" : "search"} />
                    ) : (
                      <Icon
                        name={name === "Join DevClub" ? "Community" : name}
                      />
                    ),
                }))}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
