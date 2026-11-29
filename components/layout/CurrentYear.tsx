"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// The year is read in the browser only, so the server prerender never calls
// new Date() (Cache Components treats that as uncached data).
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year}</>;
}
