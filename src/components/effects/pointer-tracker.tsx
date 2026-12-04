"use client";

import { useEffect } from "react";

/**
 * Passa a posição do cursor para o elemento `[data-pointer]` mais próximo, em `--spot-x`/`--spot-y`.
 * Um único listener para a página toda, limitado a um frame; só em dispositivos com mouse.
 */
export function PointerTracker(): null {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      const target = last?.target;
      if (!(target instanceof Element)) return;
      const element = target.closest<HTMLElement>("[data-pointer]");
      if (!element || !last) return;
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--spot-x", `${last.clientX - rect.left}px`);
      element.style.setProperty("--spot-y", `${last.clientY - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
