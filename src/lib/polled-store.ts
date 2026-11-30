"use client";

import { useSyncExternalStore } from "react";

type StoreStatus = "loading" | "ready" | "error";

type StoreSnapshot<T> = {
  data: T;
  status: StoreStatus;
  error: string | null;
};

export function createPolledStore<T>(
  url: string,
  initial: T,
  parse: (value: unknown) => T,
) {
  const INITIAL: StoreSnapshot<T> = {
    data: initial,
    status: "loading",
    error: null,
  };

  let snapshot = INITIAL;
  const listeners = new Set<() => void>();
  let started = false;
  let interval: number | null = null;
  let inFlight: Promise<void> | null = null;
  let serializedData: string | undefined;
  let generation = 0;
  let controller: AbortController | null = null;

  function emit() {
    listeners.forEach((listener) => listener());
  }

  function setSnapshot(next: StoreSnapshot<T>) {
    const serialized = JSON.stringify(next.data);
    if (serialized === serializedData) next = { ...next, data: snapshot.data };
    if (
      next.data === snapshot.data &&
      next.status === snapshot.status &&
      next.error === snapshot.error
    ) return;
    serializedData = serialized;
    snapshot = next;
    emit();
  }

  async function fetchData() {
    if (inFlight) return inFlight;

    const currentGeneration = generation;
    const currentController = new AbortController();
    controller = currentController;
    inFlight = (async () => {
      try {
        const response = await fetch(url, {
          cache: "no-store",
          signal: AbortSignal.any([currentController.signal, AbortSignal.timeout(10_000)]),
        });
        if (response.status === 401) throw new Error("UNAUTHORIZED");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const value: unknown = await response.json();
        if (generation !== currentGeneration) return;
        setSnapshot({ data: parse(value), status: "ready", error: null });
      } catch (error) {
        if (generation !== currentGeneration) return;
        const unauthorized =
          error instanceof Error && error.message === "UNAUTHORIZED";
        setSnapshot({
          data: unauthorized ? initial : snapshot.data,
          status: unauthorized || snapshot.status !== "ready" ? "error" : "ready",
          error: unauthorized
            ? "Session expirée. Reconnectez-vous."
            : "Impossible de joindre le serveur.",
        });
      } finally {
        if (generation === currentGeneration) {
          inFlight = null;
          controller = null;
        }
      }
    })();

    return inFlight;
  }

  function refreshWhenVisible() {
    if (document.visibilityState === "visible") void fetchData();
  }

  function start() {
    if (started) return;
    started = true;
    void fetchData();
    interval = window.setInterval(refreshWhenVisible, 10_000);
    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);
  }

  function stop() {
    if (!started) return;
    started = false;
    if (interval !== null) {
      window.clearInterval(interval);
      interval = null;
    }
    window.removeEventListener("focus", refreshWhenVisible);
    document.removeEventListener("visibilitychange", refreshWhenVisible);
    generation += 1;
    controller?.abort();
    controller = null;
    inFlight = null;
    snapshot = INITIAL;
    serializedData = undefined;
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    if (listeners.size === 1) start();
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) stop();
    };
  }

  function getSnapshot() {
    return snapshot;
  }

  function getServerSnapshot() {
    return INITIAL;
  }

  // A mutation must not reuse a poll started before it changed the data.
  async function refresh() {
    if (inFlight) await inFlight;
    return fetchData();
  }

  function useStore() {
    const current = useSyncExternalStore(
      subscribe,
      getSnapshot,
      getServerSnapshot,
    );
    return { ...current, refresh };
  }

  return { useStore, refresh, subscribe, getSnapshot };
}
