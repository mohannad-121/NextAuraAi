import { useEffect, useState } from "react";

const COUNT_CACHE_KEY = "nextaura-last-confirmed-visitor-count";
const CACHE_MAX_AGE_MS = 24 * 60 * 60 * 1_000;

let visitorCountRequest: Promise<number> | null = null;

function readCachedCount() {
  try {
    const cached = JSON.parse(window.localStorage.getItem(COUNT_CACHE_KEY) ?? "null") as {
      count?: unknown;
      timestamp?: unknown;
    } | null;
    if (
      cached &&
      Number.isSafeInteger(cached.count) &&
      Number(cached.count) >= 0 &&
      typeof cached.timestamp === "number" &&
      Date.now() - cached.timestamp <= CACHE_MAX_AGE_MS
    ) {
      return Number(cached.count);
    }
  } catch {
    // The confirmed server value will replace an unavailable or invalid cache.
  }
  return null;
}

function cacheCount(count: number) {
  try {
    window.localStorage.setItem(COUNT_CACHE_KEY, JSON.stringify({ count, timestamp: Date.now() }));
  } catch {
    // Counting remains functional when browser storage is unavailable.
  }
}

function requestVisitorCount(force = false) {
  if (force) visitorCountRequest = null;
  if (!visitorCountRequest) {
    // Supabase is loaded on demand so it stays out of the first-paint bundle.
    visitorCountRequest = Promise.all([import("@/lib/supabase"), import("@/lib/anonymousVisitor")])
      .then(([{ getSupabaseClient }, { getAnonymousVisitorId }]) => {
        const supabase = getSupabaseClient();
        if (!supabase) throw new Error("SUPABASE_CONFIG_MISSING");
        return supabase.rpc("register_site_visitor", {
          p_visitor_id: getAnonymousVisitorId(),
          p_path: window.location.pathname,
        });
      })
      .then(({ data, error }) => {
        if (error) throw new Error(error.code || "VISITOR_DATABASE_FAILED");

        const row = Array.isArray(data) ? data[0] : data;
        const count = Number((row as { total_count?: unknown } | null)?.total_count);
        if (!Number.isSafeInteger(count) || count < 0) {
          throw new Error("VISITOR_RESPONSE_INVALID");
        }

        cacheCount(count);
        return count;
      });
  }
  return visitorCountRequest!;
}

/**
 * Registers this visit (same Supabase RPC as before) and returns the confirmed total.
 * Returns the cached count first, then the server value; null when unavailable.
 */
export function useVisitorCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    setCount(readCachedCount());
    void requestVisitorCount()
      .then(setCount)
      .catch((error) => {
        if (import.meta.env.DEV) {
          console.error("[visitor-counter] registration failed", {
            code: error instanceof Error ? error.message : "VISITOR_COUNT_UNAVAILABLE",
          });
        }
      });
  }, []);

  return count;
}
