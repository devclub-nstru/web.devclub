import { useState } from "react";
import { resources } from "@/app/data/resources";

const storageKey = "devclub.resources.v1";
const keys = new Set(
  resources.flatMap((item) => [
    item.id,
    ...item.steps.map((_, i) => item.id + ":" + i),
  ]),
);

function readProgress() {
  try {
    const parsed: unknown = JSON.parse(
      window.localStorage.getItem(storageKey) ?? "[]",
    );
    if (!Array.isArray(parsed))
      return { marks: new Set<string>(), warning: true };
    const marks = new Set(
      parsed.filter(
        (key): key is string => typeof key === "string" && keys.has(key),
      ),
    );
    return { marks, warning: false };
  } catch {
    return { marks: new Set<string>(), warning: true };
  }
}

export function useResourceProgress() {
  const [{ marks, warning }, setProgress] = useState(readProgress);
  function toggle(key: string) {
    const next = new Set(marks);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...next]));
      setProgress({ marks: next, warning: false });
    } catch {
      setProgress({ marks: next, warning: true });
    }
  }
  return { marks, toggle, warning };
}
