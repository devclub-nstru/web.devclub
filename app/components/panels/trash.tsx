"use client";

import { useMemo } from "react";
import { Icon } from "@/app/components/ui/icons";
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

function FileTile({ file }: { file: TrashFile }) {
  return (
    <div
      aria-disabled="true"
      className="flex h-full w-full cursor-not-allowed flex-col items-center rounded-xl px-2 py-2.5 text-center"
    >
      <span className="grid size-12 place-items-center">
        <TrashFileIcon kind={file.icon} />
      </span>
      <span className="mt-2 w-full text-xs leading-snug font-medium text-balance wrap-break-word text-ink/90">
        {file.name}
      </span>
    </div>
  );
}

export function Trash() {
  const { items, restore } = useDesktop();
  const removed = useMemo(() => items.filter((item) => item.trashed), [items]);
  const recentFiles = trashFiles.filter((file) => file.section === "recent");
  const archiveFiles = trashFiles.filter((file) => file.section === "archive");

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 @sm:px-7 @3xl:px-10">
      <section aria-label="Recently deleted" className="mb-8">
        <SectionRule
          title="Recently deleted"
          count={removed.length + recentFiles.length}
        />
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] items-start gap-x-4 gap-y-5">
          {removed.map(({ id, name }) => (
            <li
              key={id}
              className="flex flex-col items-center rounded-xl px-2 py-2.5 text-center"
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
                className="mt-2 inline-flex h-7 items-center gap-1 rounded-tool border border-ink/15 bg-white px-2.5 text-xs font-medium text-ink shadow-xs"
              >
                Restore
              </button>
            </li>
          ))}
          {recentFiles.map((file) => (
            <li key={file.id} className="min-w-0">
              <FileTile file={file} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Archive (cannot be recovered)">
        <SectionRule
          title="Archive (cannot be recovered)"
          count={archiveFiles.length}
        />
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] items-start gap-x-4 gap-y-5">
          {archiveFiles.map((file) => (
            <li key={file.id} className="min-w-0">
              <FileTile file={file} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
