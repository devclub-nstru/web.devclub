import { useState } from "react";
import { cloudPhotos } from "@/app/data/cloud";

const storageKey = "devclub.cloud.bookmarks.v1";

function readBookmarks() {
  const saved = new Set<string>();
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return { saved, warning: false };
    const ids: unknown = JSON.parse(raw);
    if (!Array.isArray(ids)) return { saved, warning: true };
    for (const photo of cloudPhotos)
      if (ids.includes(photo.id)) saved.add(photo.id);
    return { saved, warning: false };
  } catch {
    return { saved, warning: true };
  }
}

export function useCloudBookmarks() {
  const [{ saved, warning }, setState] = useState(readBookmarks);
  function toggle(id: string) {
    const next = new Set(saved);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...next]));
      setState({ saved: next, warning: false });
    } catch {
      setState({ saved: next, warning: true });
    }
  }
  return { saved, warning, toggle };
}
