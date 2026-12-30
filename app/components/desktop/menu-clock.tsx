import { useEffect, useState } from "react";
import { useDesktop } from "@/app/context/desktop-state";

export function MenuClock() {
  const {
    preferences: { seconds, military, showDate },
  } = useDesktop();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let timer: number;
    function tick() {
      setNow(new Date());
      const interval = seconds ? 1000 : 60000;
      timer = window.setTimeout(tick, interval - (Date.now() % interval));
    }
    timer = window.setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, [seconds]);
  return (
    <time
      className="ms-3 hidden shrink-0 text-sm tabular-nums desktop:block"
      dateTime={now.toISOString()}
    >
      {showDate && (
        <span className="me-2">
          {now.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          })}
        </span>
      )}
      {now.toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: seconds ? "2-digit" : undefined,
        hour12: !military,
      })}
    </time>
  );
}
