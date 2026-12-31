import { useSite } from "@/app/context/site";
import { ContextMenu } from "@base-ui/react/context-menu";
import { useState, type ReactNode } from "react";
import { Glyph } from "@/app/components/ui/icons";
import { useDesktop } from "@/app/context/desktop-state";
import type { Shortcut } from "@/app/components/ui/icons";
import { arrangeLayout, type DesktopItem } from "@/app/lib/icon-layout";

const popup =
  "min-w-52 origin-(--transform-origin) rounded-md border border-ink/15 bg-paper p-1 text-sm text-ink shadow-menu outline-none transition-[opacity,scale,translate] duration-200 ease-settle data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-100 motion-safe:data-starting-style:scale-97 motion-safe:data-starting-style:-translate-y-1 motion-safe:data-ending-style:scale-98 motion-safe:data-ending-style:-translate-y-0.5 data-ending-style:ease-out dark:border-black/45";
const item =
  "flex min-h-10 cursor-pointer items-center gap-2.5 rounded-sm px-3 outline-none select-none data-highlighted:bg-ink/6 data-popup-open:bg-ink/6 active:bg-ink/10 [&>svg]:size-4";

export function DesktopMenu({
  children,
  open,
  clear,
  rename,
  editing,
}: {
  children: ReactNode;
  open: (id: Shortcut | "Settings") => void;
  clear: () => void;
  rename: (id: Shortcut) => void;
  editing: boolean;
}) {
  const { copy } = useSite();

  const { items, commit, restore, change } = useDesktop();
  const [target, setTarget] = useState<DesktopItem>();

  function identify(element: EventTarget) {
    const id =
      element instanceof Element
        ? element.closest<HTMLElement>("[data-shortcut]")?.dataset.shortcut
        : undefined;
    setTarget(items.find((entry) => entry.id === id && !entry.trashed));
  }
  function arrange(order: "asc" | "desc" | "reset") {
    clear();
    commit(arrangeLayout(items, order));
  }
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger
        role="group"
        onContextMenuCapture={(event) => identify(event.target)}
        onTouchStartCapture={(event) => identify(event.target)}
        aria-label="Desktop"
        tabIndex={0}
        onKeyDown={(event) => {
          if (
            event.key !== "ContextMenu" &&
            !(event.shiftKey && event.key === "F10")
          )
            return;
          event.preventDefault();
          const trigger =
            event.target instanceof Element
              ? event.target
              : event.currentTarget;
          const rect = trigger.getBoundingClientRect();
          trigger.dispatchEvent(
            new MouseEvent("contextmenu", {
              bubbles: true,
              cancelable: true,
              clientX: rect.x + rect.width / 2,
              clientY: rect.y + rect.height / 2,
            }),
          );
        }}
        className="absolute inset-0 hidden rounded-lg desktop:block"
      >
        {children}
      </ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner className="z-60" collisionPadding={8}>
          <ContextMenu.Popup
            data-chrome=""
            finalFocus={editing ? false : undefined}
            aria-label="Desktop options"
            className={popup}
          >
            {target ? (
              <>
                <ContextMenu.Item
                  className={item}
                  onClick={() => {
                    clear();
                    open(target.id);
                  }}
                >
                  <Glyph name="open" />
                  {copy["desktop-menu"]["Open"]}
                </ContextMenu.Item>
                {target.id === "Trash" ? (
                  <ContextMenu.Item
                    disabled={!items.some((entry) => entry.trashed)}
                    className={
                      item +
                      " data-disabled:cursor-default data-disabled:opacity-45"
                    }
                    onClick={() => restore()}
                  >
                    <Glyph name="undo" />
                    {copy["desktop-menu"]["Restore all"]}
                  </ContextMenu.Item>
                ) : (
                  <>
                    <ContextMenu.Item
                      className={item}
                      onClick={() => rename(target.id)}
                    >
                      <Glyph name="rename" />
                      {copy["desktop-menu"]["Rename"]}
                    </ContextMenu.Item>
                    <ContextMenu.Separator className="mx-2 my-1 h-px bg-ink/10" />
                    <ContextMenu.Item
                      className={
                        item + " text-red-700 [html[data-dark]_&]:text-red-300"
                      }
                      onClick={() => {
                        clear();
                        change(target.id, { trashed: true });
                      }}
                    >
                      <Glyph name="trash" />
                      {copy["desktop-menu"]["Move to Trash"]}
                    </ContextMenu.Item>
                  </>
                )}
              </>
            ) : (
              <>
                <ContextMenu.Item
                  className={item}
                  onClick={() => window.location.reload()}
                >
                  <Glyph name="refresh" />
                  {copy["desktop-menu"]["Refresh"]}
                </ContextMenu.Item>
                <ContextMenu.Separator className="mx-2 my-1 h-px bg-ink/10" />
                <ContextMenu.SubmenuRoot>
                  <ContextMenu.SubmenuTrigger
                    delay={0}
                    closeDelay={150}
                    className={item}
                  >
                    <Glyph name="sort" />
                    <span className="flex-1">
                      {copy["desktop-menu"]["Sort icons"]}
                    </span>
                    <Glyph name="chevron" />
                  </ContextMenu.SubmenuTrigger>
                  <ContextMenu.Portal>
                    <ContextMenu.Positioner
                      className="z-60"
                      sideOffset={6}
                      collisionPadding={8}
                    >
                      <ContextMenu.Popup
                        data-chrome=""
                        aria-label="Sort icons"
                        className={popup}
                      >
                        <ContextMenu.Item
                          className={item}
                          onClick={() => arrange("asc")}
                        >
                          {copy["desktop-menu"]["Name A Z"]}
                        </ContextMenu.Item>
                        <ContextMenu.Item
                          className={item}
                          onClick={() => arrange("desc")}
                        >
                          {copy["desktop-menu"]["Name Z A"]}
                        </ContextMenu.Item>
                      </ContextMenu.Popup>
                    </ContextMenu.Positioner>
                  </ContextMenu.Portal>
                </ContextMenu.SubmenuRoot>
                <ContextMenu.Item
                  className={item}
                  onClick={() => arrange("reset")}
                >
                  <Glyph name="grid" />
                  {copy["desktop-menu"]["Reset positions"]}
                </ContextMenu.Item>
                <ContextMenu.Separator className="mx-2 my-1 h-px bg-ink/10" />
                <ContextMenu.Item
                  className={item}
                  onClick={() => {
                    clear();
                    open("Settings");
                  }}
                >
                  <Glyph name="settings" />
                  {copy["desktop-menu"]["Settings"]}
                </ContextMenu.Item>
              </>
            )}
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}
