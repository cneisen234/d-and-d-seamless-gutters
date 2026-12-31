import { useEffect, useSyncExternalStore } from "react";
import type { Typed } from "@/lib/checks";

// What someone typed, kept until it's sent: through a refusal or a refresh. It goes when they leave the page.
// Held here as well, for a browser that keeps nothing.

const NOTHING = "{}";
const held = new Map<string, string>();
const watching = new Set<() => void>();

/** Whether this is the page they were on, opened again, and not one they came to. */
const isRefresh = () => performance.getEntriesByType("navigation").some((entry) => (entry as PerformanceNavigationTiming).type === "reload");

function read(key: string): string {
  let text = held.get(key);
  if (text === undefined) {
    try {
      text = sessionStorage.getItem(key) ?? NOTHING;
      if (!isRefresh()) {
        sessionStorage.removeItem(key);
        text = NOTHING;
      }
    } catch {
      // on purpose: a browser that keeps nothing kept nothing
      text = NOTHING;
    }
    held.set(key, text);
  }
  return text;
}

const now = (key: string) => JSON.parse(read(key)) as Typed;

function write(key: string, typed: Typed) {
  held.set(key, JSON.stringify(typed));
  try {
    if (Object.keys(typed).length) sessionStorage.setItem(key, JSON.stringify(typed));
    else sessionStorage.removeItem(key);
  } catch {
    // on purpose: a browser that keeps nothing still has it in `held`
  }
  for (const tell of watching) tell();
}

/** Where the form goes along to. Getting there isn't leaving it. */
let goingTo: string | null = null;

export const takeAlong = (to: string) => {
  goingTo = to;
};

/** Runs as the form goes. On the same page it's only drawn again. */
function leave(key: string, page: string) {
  if (location.pathname === page) return;
  if (location.pathname !== goingTo) write(key, {});
  goingTo = null;
}

const watch = (tell: () => void) => {
  watching.add(tell);
  return () => {
    watching.delete(tell);
  };
};

export function useKept(name: string) {
  const key = `kept:${name}`;
  const text = useSyncExternalStore(
    watch,
    () => read(key),
    () => NOTHING,
  );
  useEffect(() => {
    const page = location.pathname;
    return () => leave(key, page);
  }, [key]);
  return {
    kept: JSON.parse(text) as Typed,
    keep: (change: Typed) => write(key, { ...now(key), ...change }),
    /** Lets go of what was sent. What was typed since then stays. */
    forget: (sent: Typed) => write(key, Object.fromEntries(Object.entries(now(key)).filter(([n, typed]) => typed !== sent[n]))),
  };
}
