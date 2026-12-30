"use client";

import { useMemo, useRef, useState } from "react";
import { Ban, RotateCcw, Search, Undo2 } from "lucide-react";
import { Icon } from "@/app/components/ui/icons";
import { useTooltip } from "@/app/components/ui/tooltip";
import { WindowTools, toolLink } from "@/app/components/window/window-tools";
import { useDesktop } from "@/app/context/desktop-state";
import { trashFiles, type TrashFile } from "@/app/data/trash";
import { TrashFileIcon } from "./trash-icons";

function SectionRule({ title, count }: { title: string; count: number }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <h3 className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-ink">
        <span aria-hidden="true" className="text-ink/45">
          —
        </span>
        <span>{title}</span>
        <span className="font-normal text-ink/60 tabular-nums">({count})</span>
      </h3>
      <div aria-hidden="true" className="h-px min-w-6 flex-1 bg-ink/15" />
    </div>
  );
}

function RestrictedFileTile({ file }: { file: TrashFile }) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const { triggerProps, portal } = useTooltip<HTMLDivElement>({
    anchorRef,
    label: "Not accessible",
  });

  return (
    <>
      <div
        ref={anchorRef}
        aria-disabled="true"
        {...triggerProps}
        className="group flex h-full w-full cursor-not-allowed flex-col items-center rounded-xl px-2 py-2.5 text-center transition-colors duration-150 ease-out hover:bg-ink/4"
      >
        <span className="relative grid size-12 place-items-center transition-opacity duration-150 ease-out group-hover:opacity-65">
          <TrashFileIcon kind={file.icon} />
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -bottom-0.5 grid size-4.5 place-items-center rounded-full border border-ink/20 bg-paper text-ink/80 opacity-0 shadow-xs transition-opacity duration-150 ease-out pointer-fine:group-hover:opacity-100"
          >
            <Ban className="size-2.5" />
          </span>
        </span>
        <span className="mt-2 w-full text-xs leading-snug font-medium text-balance wrap-break-word text-ink/90 transition-opacity duration-150 ease-out group-hover:opacity-70">
          {file.name}
        </span>
      </div>
      {portal}
    </>
  );
}

export function Trash() {
  const { items, restore } = useDesktop();
  const [query, setQuery] = useState("");

  const removed = useMemo(() => items.filter((item) => item.trashed), [items]);
  const needle = query.trim().toLowerCase();

  const matchingShortcuts = useMemo(
    () =>
      removed.filter(
        ({ id, name }) =>
          !needle ||
          name.toLowerCase().includes(needle) ||
          id.toLowerCase().includes(needle),
      ),
    [needle, removed],
  );

  const recentFiles = useMemo(
    () =>
      trashFiles.filter(
        (file) =>
          file.section === "recent" &&
          (!needle || file.name.toLowerCase().includes(needle)),
      ),
    [needle],
  );

  const archiveFiles = useMemo(
    () =>
      trashFiles.filter(
        (file) =>
          file.section === "archive" &&
          (!needle || file.name.toLowerCase().includes(needle)),
      ),
    [needle],
  );

  const recentCount = matchingShortcuts.length + recentFiles.length;
  const hasAnyResults = recentCount > 0 || archiveFiles.length > 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 @sm:px-7 @3xl:px-10">
      <WindowTools label="Search Trash" value={query} change={setQuery}>
        {removed.length > 0 && (
          <button
            type="button"
            aria-label="Restore all"
            title="Restore all"
            className={toolLink}
            onClick={() => restore()}
          >
            <Undo2 />
            <span className="hidden @min-[42rem]:inline">Restore all</span>
          </button>
        )}
      </WindowTools>

      {recentCount > 0 && (
        <section aria-label="Recently deleted" className="mb-8">
          <SectionRule title="Recently deleted" count={recentCount} />
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] items-start gap-x-4 gap-y-5">
            {matchingShortcuts.map(({ id, name }) => (
              <li
                key={id}
                className="flex flex-col items-center rounded-xl px-2 py-2.5 text-center transition-colors duration-150 hover:bg-ink/5"
              >
                <span className="grid size-12 place-items-center [&>svg]:size-11">
                  <Icon name={id} />
                </span>
                <span className="mt-2 w-full text-xs leading-snug font-medium wrap-anywhere text-ink">
                  {name}
                </span>
                <button
                  type="button"
                  aria-label={"Restore " + name}
                  onClick={() => restore(id)}
                  className="mt-2 inline-flex h-7 items-center gap-1 rounded-tool border border-ink/15 bg-white px-2.5 text-xs font-medium text-ink shadow-xs transition-colors hover:bg-ink/8 motion-safe:active:scale-95"
                >
                  Restore
                </button>
              </li>
            ))}
            {recentFiles.map((file) => (
              <li key={file.id} className="min-w-0">
                <RestrictedFileTile file={file} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {archiveFiles.length > 0 && (
        <section aria-label="Archive (cannot be recovered)">
          <SectionRule
            title="Archive (cannot be recovered)"
            count={archiveFiles.length}
          />
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] items-start gap-x-4 gap-y-5">
            {archiveFiles.map((file) => (
              <li key={file.id} className="min-w-0">
                <RestrictedFileTile file={file} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {!hasAnyResults && (
        <div className="grid justify-items-center gap-3 py-14 text-center">
          <Search />
          <p className="text-sm text-ink/75">No matching files in Trash.</p>
          <button
            type="button"
            className={toolLink}
            onClick={() => setQuery("")}
          >
            <RotateCcw className="size-4" />
            Show all files
          </button>
        </div>
      )}
    </div>
  );
}
