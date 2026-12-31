"use client";

import { useSite } from "@/app/context/site";
import { useMemo, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useIsPresent,
  useReducedMotion,
} from "motion/react";
import { Ban, RotateCcw, Search, Undo2, X } from "lucide-react";
import { Icon, type Shortcut } from "@/app/components/ui/icons";
import { WindowTools, toolLink } from "@/app/components/window/window-tools";
import { useDesktop } from "@/app/context/desktop-state";
import { type TrashFile } from "@/app/data/trash";
import { TrashFileIcon } from "./trash-icons";

const trashSpring = {
  type: "spring",
  stiffness: 540,
  damping: 38,
  mass: 0.78,
} as const;

function SectionRule({ title, count }: { title: string; count: number }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <h3 className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-ink">
        <span aria-hidden="true" className="text-ink/45">
          —
        </span>
        <span>{title}</span>
        <motion.span
          key={count}
          initial={{ scale: 0.88, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={trashSpring}
          className="font-normal text-ink/60 tabular-nums"
        >
          ({count})
        </motion.span>
      </h3>
      <div aria-hidden="true" className="h-px min-w-6 flex-1 bg-ink/15" />
    </div>
  );
}

function ShortcutTile({
  id,
  name,
  reduced,
  onRestore,
}: {
  id: Shortcut;
  name: string;
  reduced: boolean;
  onRestore: () => void;
}) {
  const { copy } = useSite();

  const present = useIsPresent();

  return (
    <motion.li
      layout={reduced ? false : "position"}
      inert={!present}
      initial={reduced ? false : { opacity: 0, scale: 0.9, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={
        reduced
          ? { opacity: 0, transition: { duration: 0.08 } }
          : {
              opacity: 0,
              scale: 0.88,
              y: -6,
              transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] },
            }
      }
      transition={trashSpring}
      className="group flex flex-col items-center rounded-xl border border-ink/12 bg-(--color-surface) px-2 py-2.5 text-center shadow-xs transition-[border-color,box-shadow] duration-150 ease-out hover:border-violet-300 hover:shadow-sm"
    >
      <span className="grid size-12 place-items-center transition-transform duration-150 ease-out group-hover:-translate-y-0.5 [&>svg]:size-11">
        <Icon name={id} />
      </span>
      <span className="mt-2 w-full text-xs/snug font-medium wrap-anywhere text-ink">
        {name}
      </span>
      <motion.button
        type="button"
        aria-label={"Restore " + name}
        whileTap={reduced ? undefined : { scale: 0.94 }}
        onClick={onRestore}
        className="group/btn mt-2 inline-flex h-7 items-center gap-1 rounded-tool border border-ink/15 bg-paper px-2.5 text-xs font-medium text-ink transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-950 dark:border-black/35 dark:hover:border-violet-400/50 dark:hover:bg-violet-500/18 dark:hover:text-violet-100"
      >
        <Undo2 className="size-3 transition-transform duration-150 ease-out group-hover/btn:-rotate-12" />
        {copy["trash"]["Restore"]}
      </motion.button>
    </motion.li>
  );
}

function RestrictedFileTile({
  file,
  reduced,
}: {
  file: TrashFile;
  reduced: boolean;
}) {
  const [nudge, setNudge] = useState(0);

  return (
    <motion.div
      aria-disabled="true"
      onClick={() => {
        if (!reduced) setNudge((v) => v + 1);
      }}
      animate={nudge > 0 && !reduced ? { x: [0, -3.5, 3.5, -2, 0] } : { x: 0 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      key={nudge > 0 ? nudge : "rest"}
      className="group flex size-full cursor-not-allowed flex-col items-center rounded-xl px-2 py-2.5 text-center transition-colors duration-150 ease-out hover:bg-ink/4"
    >
      <span className="relative grid size-12 place-items-center transition-[opacity,transform] duration-150 ease-out group-hover:-translate-y-0.5 group-hover:opacity-65">
        <TrashFileIcon kind={file.icon} />
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -bottom-0.5 grid size-4.5 scale-75 place-items-center rounded-full border border-ink/20 bg-paper text-ink/80 opacity-0 shadow-xs transition-[opacity,transform] duration-150 ease-out dark:border-black/40 pointer-fine:group-hover:scale-100 pointer-fine:group-hover:opacity-100"
        >
          <Ban className="size-2.5" />
        </span>
      </span>
      <span className="mt-2 w-full text-xs/snug font-medium text-balance wrap-break-word text-ink/90 transition-opacity duration-150 ease-out group-hover:opacity-70">
        {file.name}
      </span>
    </motion.div>
  );
}

export function Trash() {
  const { trashFiles, copy } = useSite();

  const { items, commit, restore } = useDesktop();
  const [query, setQuery] = useState("");
  const [lastRestored, setLastRestored] = useState<{
    ids: Shortcut[];
    label: string;
  } | null>(null);
  const reduced = !!useReducedMotion();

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
    [needle, trashFiles],
  );

  const archiveFiles = useMemo(
    () =>
      trashFiles.filter(
        (file) =>
          file.section === "archive" &&
          (!needle || file.name.toLowerCase().includes(needle)),
      ),
    [needle, trashFiles],
  );

  const recentCount = matchingShortcuts.length + recentFiles.length;
  const hasAnyResults = recentCount > 0 || archiveFiles.length > 0;

  function handleRestoreOne(id: Shortcut, name: string) {
    setLastRestored({ ids: [id], label: name });
    restore(id);
  }

  function handleRestoreAll() {
    if (!removed.length) return;
    setLastRestored({
      ids: removed.map((entry) => entry.id),
      label:
        removed.length === 1 ? removed[0].name : `${removed.length} shortcuts`,
    });
    restore();
  }

  function moveBackToTrash() {
    if (!lastRestored) return;
    const ids = new Set(lastRestored.ids);
    commit(
      items.map((item) =>
        item.id !== "Trash" && ids.has(item.id)
          ? { ...item, trashed: true }
          : item,
      ),
    );
    setLastRestored(null);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-5xl px-4 py-5 @sm:px-7 @3xl:px-10">
        <WindowTools label="Search Trash" value={query} change={setQuery}>
          <AnimatePresence initial={false}>
            {removed.length > 0 && (
              <motion.button
                type="button"
                aria-label="Restore all"
                title="Restore all"
                initial={reduced ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.94,
                        transition: { duration: 0.12 },
                      }
                }
                whileTap={reduced ? undefined : { scale: 0.96 }}
                transition={trashSpring}
                className={toolLink}
                onClick={handleRestoreAll}
              >
                <Undo2 />
                <span className="hidden @2xl:inline">
                  {copy["trash"]["Restore all"]}
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </WindowTools>

        <AnimatePresence initial={false}>
          {lastRestored && (
            <motion.div
              role="status"
              initial={reduced ? false : { opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: -6,
                      scale: 0.97,
                      transition: { duration: 0.14 },
                    }
              }
              transition={trashSpring}
              className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ink/15 bg-(--color-surface) px-3.5 py-2.5 text-sm shadow-xs dark:border-black/35"
            >
              <span className="text-ink/85">
                {copy["trash"]["Restored"]}{" "}
                <strong className="font-semibold text-ink">
                  {lastRestored.label}
                </strong>{" "}
                {copy["trash"]["to Desktop"]}
              </span>
              <div className="flex items-center gap-1.5">
                <motion.button
                  type="button"
                  whileTap={reduced ? undefined : { scale: 0.95 }}
                  onClick={moveBackToTrash}
                  className="inline-flex h-7 items-center gap-1 rounded-tool border border-ink/15 bg-paper px-2.5 text-xs font-medium text-ink transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-950 dark:border-black/35 dark:hover:border-violet-400/50 dark:hover:bg-violet-500/18 dark:hover:text-violet-100"
                >
                  <RotateCcw className="size-3" />
                  {copy["trash"]["Move back"]}
                </motion.button>
                <button
                  type="button"
                  aria-label="Dismiss restore status"
                  onClick={() => setLastRestored(null)}
                  className="grid size-7 place-items-center rounded-tool text-ink/60 transition-colors hover:bg-ink/6 hover:text-ink"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {recentCount > 0 && (
          <section aria-label="Recently deleted" className="mb-8">
            <SectionRule title="Recently deleted" count={recentCount} />
            <motion.ul
              layout={reduced ? false : "position"}
              transition={trashSpring}
              className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] items-start gap-x-4 gap-y-5"
            >
              <AnimatePresence initial={false} mode="popLayout">
                {matchingShortcuts.map(({ id, name }) => (
                  <ShortcutTile
                    key={"shortcut-" + id}
                    id={id}
                    name={name}
                    reduced={reduced}
                    onRestore={() => handleRestoreOne(id, name)}
                  />
                ))}
                {recentFiles.map((file) => (
                  <motion.li
                    key={file.id}
                    layout={reduced ? false : "position"}
                    transition={trashSpring}
                    className="min-w-0"
                  >
                    <RestrictedFileTile file={file} reduced={reduced} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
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
                  <RestrictedFileTile file={file} reduced={reduced} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {!hasAnyResults && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={trashSpring}
            className="grid justify-items-center gap-3 py-14 text-center"
          >
            <Search />
            <p className="text-sm text-ink/75">
              {copy["trash"]["No matching files in Trash"]}
            </p>
            <button
              type="button"
              className={toolLink}
              onClick={() => setQuery("")}
            >
              <RotateCcw className="size-4" />
              {copy["trash"]["Show all files"]}
            </button>
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}
