"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(callback: () => void): () => void {
  // O <Link> do Next troca o hash via pushState (sem "hashchange"), num momento posterior ao clique:
  // após clicar num link com hash, observar a URL a cada quadro até ela mudar (máx. ~1 s).
  const onClick = (event: MouseEvent) => {
    if (!(event.target instanceof Element) || !event.target.closest("a[href*='#']")) return;
    const before = window.location.href;
    let frames = 0;
    const watch = () => {
      if (window.location.href !== before) return callback();
      if (++frames < 60) requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);
  };
  listeners.add(callback);
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  document.addEventListener("click", onClick);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
    document.removeEventListener("click", onClick);
  };
}

/** Hash atual da URL, sem o "#". No servidor e na hidratação é "". */
export function useLocationHash(): string {
  return useSyncExternalStore(
    subscribe,
    () => decodeURIComponent(window.location.hash.slice(1)),
    () => "",
  );
}

/** Troca o hash sem rolar a página nem criar entrada no histórico. `null` remove o hash. */
export function replaceHash(hash: string | null): void {
  const { pathname, search } = window.location;
  window.history.replaceState(window.history.state, "", hash ? `#${hash}` : `${pathname}${search}`);
  listeners.forEach((listener) => listener());
}
