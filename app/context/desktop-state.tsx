import {
  createContext,
  useContext,
  useSyncExternalStore,
  useState,
  type ReactNode,
} from "react";
import {
  initial,
  readLayout,
  restoreItems,
  saveLayout,
  type DesktopItem,
} from "@/app/lib/icon-layout";
import type { Shortcut } from "@/app/components/ui/icons";
import { usePreferences } from "@/app/hooks/preferences";

import { useSite } from "./site";
const subscribe = () => () => undefined;
function useItems() {
  const { shortcuts } = useSite();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [saved, setItems] = useState(() =>
    typeof window === "undefined" ? initial : readLayout(),
  );
  const items = hydrated ? saved : initial;
  const [saveFailed, setSaveFailed] = useState(false);

  function commit(next: DesktopItem[]) {
    setItems(next);
    setSaveFailed(!saveLayout(next));
  }
  function change(
    id: Shortcut,
    patch: Partial<Pick<DesktopItem, "name" | "trashed">>,
  ) {
    if (id === "Trash") return;
    commit(
      items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }
  function label(id: string) {
    const name = items.find((item) => item.id === id)?.name;
    return name === id ? (shortcuts[id] ?? id) : (name ?? id);
  }
  return {
    ...usePreferences(hydrated),
    hydrated,
    items,
    commit,
    change,
    label,
    saveFailed,
    restore: (id?: Shortcut) => commit(restoreItems(items, id)),
  };
}

const DesktopContext = createContext<ReturnType<typeof useItems> | null>(null);
export function DesktopProvider({ children }: { children: ReactNode }) {
  const state = useItems();
  return (
    <DesktopContext.Provider value={state}>{children}</DesktopContext.Provider>
  );
}
export function useDesktop() {
  const state = useContext(DesktopContext);
  if (!state) throw Error("Missing desktop provider");
  return state;
}
