"use client";

import { useSyncExternalStore } from "react";

// Ticks once a minute. The server renders nothing, so the static HTML never holds a stale time.
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

export function LocalTime({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date()),
    () => null,
  );

  if (!time) return null;
  return <span className="tabular-nums">{time} local time</span>;
}
