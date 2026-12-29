import { createContext, useContext, useLayoutEffect, useState } from "react";

type Move = (pointer: boolean) => void;
export type HistoryControls = { back?: Move; forward?: Move };
export const WindowHistory = createContext<
  ((controls: HistoryControls) => void) | null
>(null);

export function useWindowHistory<T>(initial: T) {
  const register = useContext(WindowHistory);
  const [history, setHistory] = useState({
    entries: [initial],
    index: 0,
    pointer: false,
  });
  const { entries, index, pointer } = history;
  useLayoutEffect(() => {
    if (!register) return;
    function move(offset: number, fromPointer: boolean) {
      setHistory((previous) => {
        const next = previous.index + offset;
        return next < 0 || next >= previous.entries.length
          ? previous
          : { ...previous, index: next, pointer: fromPointer };
      });
    }
    register({
      back: index > 0 ? (fromPointer) => move(-1, fromPointer) : undefined,
      forward:
        index + 1 < entries.length
          ? (fromPointer) => move(1, fromPointer)
          : undefined,
    });
  }, [index, entries.length, register]);
  function visit(value: T, fromPointer = false) {
    setHistory((previous) => {
      if (Object.is(previous.entries[previous.index], value)) return previous;
      const next = previous.entries.slice(0, previous.index + 1);
      next.push(value);
      return { entries: next, index: next.length - 1, pointer: fromPointer };
    });
  }
  function reset() {
    setHistory({ entries: [initial], index: 0, pointer: false });
  }
  return { value: entries[index], visit, reset, pointer, index };
}
