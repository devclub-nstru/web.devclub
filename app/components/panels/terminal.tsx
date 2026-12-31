"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Panel } from "@/app/components/panels/contents";
import { useDesktop } from "@/app/context/desktop-state";
import type { CatalogV1 } from "@/app/lib/cli/catalog";
import {
  ADMIN_BOOTSTRAP_COMMAND,
  completeTerminalInput,
  runTerminalCommand,
  type TerminalLine,
} from "@/app/lib/cli/commands";

const MAX_LINES = 500;
const MAX_HISTORY = 100;
const PROMPT_USER = "(base) devclub@os ~ % ";

type OutputBlock = {
  id: number;
  command?: string;
  lines: TerminalLine[];
};

const toneClass: Record<TerminalLine["tone"], string> = {
  default: "text-[#ece7e1]",
  muted: "text-[#9f9994]",
  accent: "text-tangerine",
  success: "text-[#89ddc1]",
  error: "text-[#ff8577]",
};

export function Terminal({ open }: { open: (panel: Panel) => void }) {
  const router = useRouter();
  const { items, restore } = useDesktop();
  const [blocks, setBlocks] = useState<OutputBlock[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [draftBeforeHistory, setDraftBeforeHistory] = useState("");
  const [input, setInput] = useState("");
  const [cursor, setCursor] = useState(0);
  const [focused, setFocused] = useState(true);
  const [busy, setBusy] = useState(false);

  const nextId = useRef(1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [blocks, input]);

  async function loadCatalog(): Promise<CatalogV1> {
    const response = await fetch("/api/v1/catalog", {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      throw new Error(`Catalog API returned HTTP ${response.status}`);
    }
    const payload = (await response.json()) as CatalogV1;
    if (payload.schemaVersion !== 1 || !payload.data) {
      throw new Error("Unsupported catalog schema version.");
    }

    return payload;
  }

  function appendBlock(
    command: string | undefined,
    rawLines: Omit<TerminalLine, "id">[],
  ) {
    const taggedLines: TerminalLine[] = rawLines.map((entry) => ({
      ...entry,
      id: nextId.current++,
    }));
    const blockId = nextId.current++;
    setBlocks((previous) => {
      const next = [...previous, { id: blockId, command, lines: taggedLines }];
      let total = next.reduce((sum, item) => sum + item.lines.length + 1, 0);
      while (total > MAX_LINES && next.length > 1) {
        const dropped = next.shift();
        if (dropped) total -= dropped.lines.length + 1;
      }
      return next;
    });
  }

  async function execute(raw: string) {
    const trimmed = raw.trim();
    const updatedHistory = trimmed
      ? [...commandHistory, trimmed].slice(-MAX_HISTORY)
      : commandHistory;

    if (trimmed) {
      setCommandHistory(updatedHistory);
    }
    setHistoryIndex(-1);
    setDraftBeforeHistory("");
    setInput("");
    setCursor(0);

    if (!trimmed) {
      appendBlock("", []);
      return;
    }

    if (trimmed.replace(/\s+/g, " ") === ADMIN_BOOTSTRAP_COMMAND) {
      router.push("/admin");
      return;
    }
    setBusy(true);
    try {
      const result = await runTerminalCommand(trimmed, {
        items,
        history: updatedHistory,
        loadCatalog,
        open,
        restore,
        clear: () => setBlocks([]),
      });
      if (!result.clear) {
        appendBlock(trimmed, result.lines);
      }
    } finally {
      setBusy(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.ctrlKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      setBlocks([]);
      return;
    }

    if (event.ctrlKey && event.key.toLowerCase() === "c") {
      event.preventDefault();
      appendBlock(`${input}^C`, []);
      setInput("");
      setCursor(0);
      setHistoryIndex(-1);
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const completed = completeTerminalInput(input);
      if (completed.value !== input) {
        setInput(completed.value);
        setCursor(completed.value.length);
      } else if (completed.suggestions.length > 0) {
        appendBlock(input, [
          { text: completed.suggestions.join("  "), tone: "muted" },
        ]);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      if (!commandHistory.length) return;
      event.preventDefault();
      const nextIdx =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);
      if (historyIndex === -1) {
        setDraftBeforeHistory(input);
      }
      const nextValue = commandHistory[nextIdx];
      setHistoryIndex(nextIdx);
      setInput(nextValue);
      setCursor(nextValue.length);
      return;
    }

    if (event.key === "ArrowDown") {
      if (historyIndex === -1) return;
      event.preventDefault();
      if (historyIndex >= commandHistory.length - 1) {
        setHistoryIndex(-1);
        setInput(draftBeforeHistory);
        setCursor(draftBeforeHistory.length);
      } else {
        const nextIdx = historyIndex + 1;
        const nextValue = commandHistory[nextIdx];
        setHistoryIndex(nextIdx);
        setInput(nextValue);
        setCursor(nextValue.length);
      }
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      if (!busy) {
        void execute(input);
      }
    }
  }

  const beforeCaret = input.slice(0, cursor);
  const atCaret = input.slice(cursor, cursor + 1);
  const afterCaret = input.slice(cursor + 1);

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex min-h-full cursor-text flex-col bg-[#1f1c1d] px-4 py-3 font-mono text-[13px] leading-relaxed text-[#ece7e1] select-text selection:bg-[#c7c3c0] selection:text-[#1f1c1d]"
    >
      <div aria-live="polite" className="space-y-2">
        {blocks.map((block) => (
          <div key={block.id} className="space-y-0.5">
            {block.command !== undefined && (
              <div className="wrap-anywhere whitespace-pre-wrap">
                <span className="text-[#d9d4cf]">{PROMPT_USER}</span>
                <span>{block.command}</span>
              </div>
            )}
            {block.lines.map((entry) => (
              <pre
                key={entry.id}
                className={
                  "m-0 font-mono text-[13px] leading-relaxed wrap-anywhere whitespace-pre-wrap " +
                  toneClass[entry.tone]
                }
              >
                {entry.text}
              </pre>
            ))}
          </div>
        ))}
      </div>

      <div className="relative flex flex-wrap items-baseline pt-0.5">
        <span className="shrink-0 whitespace-pre text-[#d9d4cf]">
          {PROMPT_USER}
        </span>
        <div className="relative min-w-0 flex-1">
          <div
            aria-hidden="true"
            className="min-h-5 wrap-anywhere whitespace-pre-wrap text-[#ece7e1]"
          >
            <span>{beforeCaret}</span>
            <span
              className={
                "inline-block min-w-[0.58em] align-text-bottom leading-tight " +
                (focused
                  ? "bg-[#b9b4b0] text-[#1f1c1d] motion-safe:animate-pulse"
                  : "border border-[#b9b4b0]/70 text-[#ece7e1]")
              }
            >
              {atCaret || "\u00a0"}
            </span>
            <span>{afterCaret}</span>
          </div>
          <input
            ref={inputRef}
            type="text"
            aria-label="Terminal command input"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            disabled={busy}
            value={input}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(event) => {
              setInput(event.target.value);
              setCursor(
                event.target.selectionStart ?? event.target.value.length,
              );
            }}
            onSelect={(event) => {
              const target = event.currentTarget;
              setCursor(target.selectionStart ?? target.value.length);
            }}
            onKeyDown={handleKeyDown}
            className="absolute inset-0 size-full cursor-text bg-transparent font-mono text-[13px] leading-relaxed text-transparent caret-transparent outline-none"
          />
        </div>
      </div>

      <div ref={bottomRef} className="h-2 shrink-0" />
    </div>
  );
}
