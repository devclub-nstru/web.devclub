import { useCallback, useState } from "react";

const storageKey = "devclub.newsletter.v1";

type PersistedState = {
  bookmarks: string[];
  read: string[];
  history: string[];
};

function readStorage(validIds: ReadonlySet<string>): {
  bookmarks: Set<string>;
  read: Set<string>;
  history: string[];
  warning: boolean;
} {
  if (typeof window === "undefined") {
    return {
      bookmarks: new Set(),
      read: new Set(),
      history: [],
      warning: false,
    };
  }
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) {
      return {
        bookmarks: new Set(),
        read: new Set(),
        history: [],
        warning: false,
      };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return {
        bookmarks: new Set(),
        read: new Set(),
        history: [],
        warning: true,
      };
    }
    const record = parsed as Partial<PersistedState>;
    const pick = (list: unknown) =>
      Array.isArray(list)
        ? list.filter(
            (id): id is string => typeof id === "string" && validIds.has(id),
          )
        : [];
    return {
      bookmarks: new Set(pick(record.bookmarks)),
      read: new Set(pick(record.read)),
      history: pick(record.history).slice(0, 8),
      warning: false,
    };
  } catch {
    return {
      bookmarks: new Set(),
      read: new Set(),
      history: [],
      warning: true,
    };
  }
}

export function useNewsletterStorage(validIds: readonly string[]) {
  const [state, setState] = useState(() => readStorage(new Set(validIds)));

  const persist = useCallback(
    (next: {
      bookmarks: Set<string>;
      read: Set<string>;
      history: string[];
    }) => {
      try {
        window.localStorage.setItem(
          storageKey,
          JSON.stringify({
            bookmarks: [...next.bookmarks],
            read: [...next.read],
            history: next.history,
          }),
        );
        setState({ ...next, warning: false });
      } catch {
        setState({ ...next, warning: true });
      }
    },
    [],
  );

  const toggleBookmark = useCallback(
    (id: string) => {
      const bookmarks = new Set(state.bookmarks);
      if (bookmarks.has(id)) bookmarks.delete(id);
      else bookmarks.add(id);
      persist({ bookmarks, read: state.read, history: state.history });
    },
    [persist, state.bookmarks, state.history, state.read],
  );

  const markRead = useCallback(
    (id: string) => {
      const read = new Set(state.read);
      const history = [
        id,
        ...state.history.filter((entry) => entry !== id),
      ].slice(0, 8);
      if (state.read.has(id) && state.history[0] === id) return;
      read.add(id);
      persist({ bookmarks: state.bookmarks, read, history });
    },
    [persist, state.bookmarks, state.history, state.read],
  );

  const toggleRead = useCallback(
    (id: string) => {
      const read = new Set(state.read);
      if (read.has(id)) read.delete(id);
      else read.add(id);
      persist({ bookmarks: state.bookmarks, read, history: state.history });
    },
    [persist, state.bookmarks, state.history, state.read],
  );

  return {
    bookmarks: state.bookmarks,
    read: state.read,
    history: state.history,
    warning: state.warning,
    toggleBookmark,
    markRead,
    toggleRead,
  };
}
