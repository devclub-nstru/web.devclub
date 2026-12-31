"use client";
import { useEffect, useState } from "react";
import type { Changes, Snapshot, Field } from "../content/editor";
import { eventEntry } from "../content/event-entry";
import { control, EditorField } from "./field";

const button =
  "rounded-tool px-3 py-2 font-medium transition-colors hover:bg-ink/5 disabled:opacity-45";
const row =
  "rounded-tool flex w-full items-center justify-between gap-2 px-3 py-2 text-left hover:bg-ink/5 aria-current:bg-ink/10 aria-current:font-semibold";

export default function Dashboard({ initial }: { initial: Snapshot }) {
  const { history, version } = initial;
  const [added, setAdded] = useState<typeof initial.entries>([]);
  const entries = [...initial.entries, ...added];
  const [draft, setDraft] = useState(initial.changes);
  const [section, setSection] = useState("Site");
  const [selection, select] = useState("");
  const [query, search] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const dirty = new Set(
    [...Object.keys(initial.changes), ...Object.keys(draft)].filter(
      (key) => draft[key] !== initial.changes[key],
    ),
  );
  const sections = [...new Set(entries.map((entry) => entry.section))];
  const matches = entries.filter(
    (entry) =>
      entry.section === section &&
      [
        entry.title,
        ...entry.fields.flatMap((field) => [
          field.label,
          initial.changes[field.key] ?? field.value,
        ]),
      ].some((s) => s.toLowerCase().includes(query.trim().toLowerCase())),
  );
  const active = matches.find((entry) => entry.id === selection) ?? matches[0];
  const edited = dirty.size > 0;
  useEffect(() => {
    if (!edited) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [edited]);
  function change(field: Field, value: string) {
    setDraft((prev) => {
      const next = { ...prev };
      if (value === field.value && !/^event\/[^/]+\/title$/.test(field.key))
        delete next[field.key];
      else next[field.key] = value;
      return next;
    });
    setError("");
  }
  async function request(
    task:
      { changes: Changes } | { restore: number } | { file: File; field: Field },
  ) {
    const upload = "file" in task;
    if (upload && task.file.size > 8388608) {
      setError("Choose an image up to 8 MiB.");
      return;
    }
    if (
      "restore" in task &&
      !confirm(
        "Replace published content and discard your draft? This creates a new revision.",
      )
    )
      return;
    setBusy(upload ? "Uploading…" : "Publishing…");
    setError("");
    try {
      const res = await fetch(
        upload ? "/api/admin/images" : "/api/admin/publish",
        {
          method: "POST",
          body: upload ? task.file : JSON.stringify({ version, ...task }),
          headers: {
            "Content-Type": upload ? task.file.type : "application/json",
          },
        },
      );
      const result = await res.json();
      if (!res.ok) {
        setError(result.error || "Please try again.");
        return;
      }
      if (upload) change(task.field, result.url);
      else {
        setDraft(initial.changes);
        setTimeout(() => location.reload(), 100);
        return;
      }
    } catch {
      setError(
        "Connection lost. Check the latest revision before trying again.",
      );
    } finally {
      setBusy("");
    }
  }
  function switchTo(name: string) {
    setSection(name);
    select("");
    search("");
  }
  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-paper text-sm text-ink">
      <header className="flex flex-wrap items-center gap-2 px-4 py-3 md:px-6">
        <h1 className="mr-auto text-xl font-semibold tracking-tight">
          DevClub <span className="text-ink/60">Studio</span>
        </h1>
        <a className={button} href="/" target="_blank" rel="noopener">
          View site ↗
        </a>
        <form method="post" action="/auth/logout">
          <button className={button}>Sign out</button>
        </form>
        <div className="flex w-full items-center justify-end gap-2 md:w-auto">
          <span className="mr-auto text-ink/70 md:mx-3" role="status">
            {busy || (edited ? dirty.size + " unsaved" : "Revision " + version)}
          </span>
          {edited && (
            <button
              disabled={!!busy}
              className={button}
              onClick={() => {
                if (confirm("Discard all unpublished edits?")) {
                  setAdded([]);
                  setDraft(initial.changes);
                  setError("");
                }
              }}
            >
              Discard
            </button>
          )}
          <button
            disabled={!!busy || !edited}
            className="rounded-tool bg-tangerine px-4 py-2 font-semibold shadow-xs transition-colors hover:bg-orange-300 disabled:opacity-50"
            onClick={() => request({ changes: draft })}
          >
            Publish changes
          </button>
        </div>
      </header>
      {error && (
        <p role="alert" className="bg-red-50 px-6 py-2 text-red-800">
          {error}
        </p>
      )}
      <div className="grid min-h-0 flex-1 grid-rows-[auto_auto_1fr] md:grid-cols-[11rem_14rem_1fr] md:grid-rows-1 lg:grid-cols-[13rem_18rem_1fr]">
        <nav
          aria-label="Content sections"
          className="hidden overflow-y-auto p-3 md:block"
        >
          {sections.map((name) => (
            <button
              key={name}
              className={row}
              aria-current={section === name}
              onClick={() => switchTo(name)}
            >
              {name}
              <span className="text-xs text-ink/60 tabular-nums">
                {entries.filter((item) => item.section === name).length}
              </span>
            </button>
          ))}
        </nav>
        <select
          aria-label="Section"
          className={control + " md:hidden"}
          value={section}
          onChange={(e) => switchTo(e.target.value)}
        >
          {sections.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <aside className="flex min-h-0 flex-col gap-2 bg-ink/4 p-3">
          {section === "Events" && (
            <button
              className={button}
              disabled={!!busy}
              onClick={() => {
                const item = eventEntry("event/" + crypto.randomUUID());
                setAdded((prev) => [...prev, item]);
                setDraft((prev) => ({ ...prev, [item.fields[0].key]: "" }));
                select(item.id);
                search("");
              }}
            >
              Add event
            </button>
          )}
          <input
            type="search"
            className={control}
            placeholder={"Search " + section.toLowerCase()}
            aria-label="Search section"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <div className="hidden overflow-y-auto md:block">
            {matches.map((item) => (
              <button
                className={row}
                key={item.id}
                aria-current={active === item}
                onClick={() => select(item.id)}
              >
                <span className="truncate">{item.title}</span>
                {item.fields.some((field) => dirty.has(field.key)) && (
                  <span
                    aria-label="Edited"
                    className="size-2 shrink-0 rounded-full bg-amber-600"
                  />
                )}
              </button>
            ))}
          </div>
          {active && (
            <select
              aria-label="Record"
              className={control + " md:hidden"}
              value={active.id}
              onChange={(e) => select(e.target.value)}
            >
              {matches.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          )}
          <select
            disabled={!!busy || !version}
            aria-label="Revision history"
            className={control + " mt-auto"}
            value=""
            onChange={(e) => request({ restore: Number(e.target.value) })}
          >
            <option value="" disabled>
              Restore revision
            </option>
            {history
              .filter((item) => item.version < version)
              .map((item) => (
                <option key={item.version} value={item.version}>
                  #{item.version} ·{" "}
                  {new Date(item.published)
                    .toISOString()
                    .slice(0, 16)
                    .replace("T", " ")}{" "}
                  UTC
                </option>
              ))}
            <option value="0">Bundled defaults</option>
          </select>
        </aside>
        <section
          key={active?.id}
          className="min-w-0 overflow-y-auto bg-white p-5 md:p-8 lg:p-12"
        >
          {active ? (
            <div className="mx-auto max-w-2xl">
              <p className="font-medium text-ink/60">{section}</p>
              <h2 className="mt-1 mb-7 text-2xl font-semibold tracking-tight wrap-anywhere">
                {active.title}
              </h2>
              <fieldset disabled={!!busy} className="min-w-0 space-y-5">
                {active.fields.map((field) => (
                  <EditorField
                    key={field.key}
                    field={field}
                    value={draft[field.key] ?? field.value}
                    change={(v) => change(field, v)}
                    upload={(file) => request({ file, field })}
                  />
                ))}
              </fieldset>
            </div>
          ) : (
            <p>No matching entries in {section}.</p>
          )}
        </section>
      </div>
    </main>
  );
}
