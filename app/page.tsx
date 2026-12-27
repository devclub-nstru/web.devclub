"use client";

import Image from "next/image";
import { useState } from "react";
import { left } from "./content";
import { Glyph } from "./icons";
import fox from "./icon.svg";
import type { Panel } from "./contents";

const press =
  "transition-[background-color,scale] duration-150 ease-out motion-safe:active:not-focus-visible:scale-97 active:opacity-80";
const tool =
  "grid size-10 place-items-center rounded-lg hover:bg-ink/6 " + press;
const raised =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-orange-800/25 font-medium text-ink shadow-sm " +
  press;

export default function Home() {
  const [, setSelected] = useState<Panel | null>(null);
  return (
    <main className="relative isolate flex h-dvh min-h-80 flex-col overflow-clip bg-[#aabd81] pt-[max(0.625rem,env(safe-area-inset-top))] pr-[max(0.625rem,env(safe-area-inset-right))] pb-[max(0.625rem,env(safe-area-inset-bottom))] pl-[max(0.625rem,env(safe-area-inset-left))] text-ink">
      <Image
        src="/campus.webp"
        alt=""
        fill
        preload
        unoptimized
        className="-z-10 hidden desktop:block"
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[min(125vw,92%)] mask-t-from-85% desktop:hidden">
        <Image
          src="/campus.webp"
          alt=""
          fill
          unoptimized
          className="object-cover object-[81%_center] sm:object-[90%_center]"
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
            <button
              key={item}
              onClick={() => setSelected(item)}
              className={
                "rounded-md px-2 py-2 text-sm font-normal hover:bg-ink/6 lg:px-3 lg:text-[15px] " +
                press
              }
            >
              {item}
            </button>
          ))}
        </nav>
        <button
          className={
            raised +
            " mr-1 shrink-0 bg-tangerine px-3 py-1.5 text-sm hover:bg-orange-300 desktop:mr-0"
          }
          onClick={() => setSelected("Community")}
        >
          <span>
            Join<span className="hidden sm:inline"> DevClub</span>
          </span>{" "}
          <Glyph name="external" />
        </button>
        <button
          aria-label="Open menu"
          className={tool + " desktop:hidden"}
          onClick={() => setSelected("Menu")}
        >
          <Glyph name="menu" />
        </button>
      </header>
    </main>
  );
}
