import { useSite } from "@/app/context/site";
import { useState } from "react";
import { ArrowRight, RotateCcw, Terminal } from "@/app/components/ui/doodles";

import { toolLink } from "../../window/window-tools";
import type { Panel } from "../contents";

const row =
  "group flex min-h-12 w-full items-center justify-between gap-2 border-b border-ink/10 px-1 py-3 text-left text-sm font-medium hover:text-sky-800 dark:hover:text-sky-300 @sm:text-base";
const arrow =
  "size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:pointer-fine:group-hover:translate-x-1";

export function Guide({
  jump,
  open,
}: {
  jump: (id: string) => void;
  open: (panel: Panel) => void;
}) {
  const { routes, byId, copy } = useSite();

  const [route, setRoute] = useState<(typeof routes)[number]>();
  const [id, setId] = useState("");
  const result = byId.get(id);
  return (
    <section className="mt-3">
      <h4
        aria-live="polite"
        className="border-b border-ink/15 py-3 text-lg font-semibold"
      >
        <span className="mr-3 text-sm text-sky-800 dark:text-sky-300">
          {result ? "03" : route ? "02" : "01"}
        </span>
        {result
          ? "Pixel’s recommendation"
          : (route?.prompt ?? "What would you like to do?")}
      </h4>
      {result ? (
        <>
          <button className={row} onClick={() => jump(result.id)}>
            {result.title}
            <ArrowRight className={arrow} />
          </button>
          <p className="my-4 text-sm/relaxed text-ink/80">{result.body}</p>
          <button className={toolLink} onClick={() => open(result.panel)}>
            {copy["guide"]["Open"]} {result.panel}
            <ArrowRight />
          </button>
        </>
      ) : route ? (
        route.choices.map(([text, value]) => (
          <button className={row} key={text} onClick={() => setId(value)}>
            {text}
            <ArrowRight className={arrow} />
          </button>
        ))
      ) : (
        routes.map((item) => (
          <button
            className={row}
            key={item.goal}
            onClick={() => setRoute(item)}
          >
            {item.goal}
            <ArrowRight className={arrow} />
          </button>
        ))
      )}
      {route && (
        <button
          className="mt-5 flex items-center gap-1 text-sm text-sky-800 hover:underline dark:text-sky-300"
          onClick={() => {
            setId("");
            setRoute(undefined);
          }}
        >
          <RotateCcw size={14} />
          {copy["guide"]["Start over"]}
        </button>
      )}
    </section>
  );
}
export function Dictionary({ jump }: { jump: (id: string) => void }) {
  const { dictionary, copy } = useSite();

  return (
    <dl>
      {dictionary.map(([term, text, id]) => (
        <div key={term} className="border-b border-ink/10 py-3">
          <dt className="font-semibold">{term}</dt>
          <dd className="text-sm/relaxed text-ink/80">
            {text}
            <button
              className="ml-2 text-sky-800 underline dark:text-sky-300"
              onClick={() => jump(id)}
            >
              {copy["guide"]["See example"]}
            </button>
          </dd>
        </div>
      ))}
    </dl>
  );
}
export function Secret({
  query,
  unlock,
}: {
  query: string;
  unlock: () => void;
}) {
  const { copy } = useSite();

  if (query === "hello world")
    return (
      <div className="my-4 rounded-lg bg-slate-900 p-4 font-mono text-sm text-emerald-300">
        <Terminal className="mb-3 size-5" />$ echo &quot;Hello, DevClub!&quot;
        <br />
        {copy["guide"]["Hello DevClub"]}{" "}
        <span className="motion-safe:animate-pulse">▊</span>
      </div>
    );
  if (query === "42" || query === "dictionary")
    return (
      <div className="space-y-3 py-6">
        <p>
          {query === "42"
            ? "The answer to life, the universe and everything. Pixel also found the source code."
            : "You found Pixel’s pocket reference."}
        </p>
        <button className={toolLink} onClick={unlock}>
          {copy["guide"]["Open developer dictionary"]}
        </button>
      </div>
    );
  if (query === "404")
    return (
      <div className="grid justify-items-center gap-3 py-6">
        <svg
          viewBox="0 0 172 74"
          aria-hidden="true"
          className="w-40"
          fill="none"
          stroke="#343349"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="6"
        >
          <path d="M25 6L6 44H44M35 31V64M145 6L126 44H164M155 31V64" />
          <rect x="58" y="9" width="53" height="55" rx="10" fill="#aadcff" />
          <path d="M72 26v4m24 -4v4M75 50Q84 40 94 50" />
        </svg>
        {copy["guide"]["Pixel looked under the desktop No"]}
      </div>
    );
  return null;
}
