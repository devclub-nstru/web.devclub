import { useCallback, useRef, useState } from "react";
import { byId, type Topic } from "../data/faq";
import { isTopic } from "../lib/help";

const key = "devclub.faq.v1";
type Preferences = {
  saved: string[];
  positive: string[];
  negative: string[];
  topic: Topic | "Overview";
};
const empty: Preferences = {
  saved: [],
  positive: [],
  negative: [],
  topic: "Overview",
};
function load() {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { data: empty, warning: false };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object")
      return { data: empty, warning: true };
    function list(value: unknown): string[] {
      if (!Array.isArray(value)) return [];
      return [
        ...new Set(
          value.filter(
            (id): id is string => typeof id === "string" && byId.has(id),
          ),
        ),
      ];
    }
    const data: Preferences = {
      saved: list("saved" in parsed && parsed.saved),
      positive: list("positive" in parsed && parsed.positive),
      negative: list("negative" in parsed && parsed.negative),
      topic:
        "topic" in parsed &&
        typeof parsed.topic === "string" &&
        isTopic(parsed.topic)
          ? parsed.topic
          : "Overview",
    };
    return { data, warning: false };
  } catch {
    return { data: empty, warning: true };
  }
}
export function toggle(values: string[], value: string) {
  return values.includes(value)
    ? values.filter((x) => x !== value)
    : [value, ...values];
}
export function useHelpStorage() {
  const [initial] = useState(load);
  const [data, renderData] = useState(initial.data);
  const [warning, setWarning] = useState(initial.warning);
  const snapshot = useRef(initial.data);
  const setData = useCallback((update: (value: Preferences) => Preferences) => {
    const next = update(snapshot.current);
    snapshot.current = next;
    renderData(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setWarning(true);
    }
  }, []);
  return { data, setData, warning };
}
