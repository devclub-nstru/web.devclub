import { useState } from "react";
import { Compass } from "@/app/components/ui/doodles";
import { topics } from "@/app/data/faq";
import { type Section, isTopic } from "@/app/lib/help";
import { AvatarTracking } from "../avatar-tracking";
import { Pixel } from "./pixel";
import { TopicArt } from "./topic-art";
const hints = [
  "Press ⌘ or Ctrl + F to search all nine topics.",
  "Use ↑ and ↓ to move between questions.",
  "Bookmark a question to save it in this browser.",
  "Try searching for 42. I hid something there.",
  "You can copy a link straight to an open answer.",
  "Shift + F10 opens a shortcut’s menu.",
  "Try saying hello world in search.",
];

export function HelpHeader({
  section,
  search,
  count,
  thanks,
  reading,
  choose,
}: {
  section: Section;
  search: string;
  count: number;
  thanks: boolean;
  reading: boolean;
  choose: (section: Section) => void;
}) {
  const [tip, setTip] = useState(-1);
  const [clicks, setClicks] = useState(0);
  const activeTopic = isTopic(section) && !search ? section : null;
  const title = search
    ? "Search results"
    : section === "Overview"
      ? "Help Desk"
      : section;
  const description = search
    ? count + " matching " + (count === 1 ? "answer" : "answers")
    : activeTopic
      ? topics[activeTopic]
      : section === "Overview"
        ? "I’m Pixel. What would you like to figure out?"
        : section === "Saved"
          ? "Your bookmarked answers, kept in this browser."
          : section === "Dictionary"
            ? "A pocket guide to developer vocabulary."
            : "Two quick questions to point you in the right direction.";
  const mood =
    thanks && !search
      ? "thanks"
      : !search && clicks > 0 && clicks % 5 === 0
        ? "secret"
        : search && !count
          ? "lost"
          : reading
            ? "book"
            : search
              ? "search"
              : "hello";
  return (
    <header className="flex items-center justify-between gap-2 @sm:gap-4">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-3 @sm:gap-4">
          {activeTopic && <TopicArt topic={activeTopic} />}
          <div className="min-w-0 flex-1">
            <h3 className="text-2xl/tight font-semibold tracking-tight @sm:text-3xl @3xl:text-4xl">
              {title}
              <span className="text-sky-700 dark:text-sky-400">.</span>
            </h3>
            <p
              role="status"
              className="mt-1 max-w-lg text-sm/snug text-ink/70 @3xl:text-base"
            >
              {tip >= 0 && !search ? hints[tip] : description}
            </p>
          </div>
        </div>
        {section === "Overview" && !search && (
          <button
            className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-tool border border-sky-900/20 bg-sky-700 px-3 text-sm font-medium text-white shadow-sm hover:bg-sky-800 motion-safe:active:not-focus-visible:scale-97 dark:bg-sky-600 dark:hover:bg-sky-500"
            onClick={() => choose("Find my answer")}
          >
            <Compass size={16} />
            Find my answer
          </button>
        )}
      </div>
      {!activeTopic && (
        <AvatarTracking>
          <Pixel
            mood={mood}
            onTip={() => {
              setClicks((n) => n + 1);
              setTip(
                (old) =>
                  (old + 1 + Math.floor(Math.random() * (hints.length - 1))) %
                  hints.length,
              );
            }}
          />
        </AvatarTracking>
      )}
    </header>
  );
}
