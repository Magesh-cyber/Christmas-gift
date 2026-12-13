"use client";

import { useEffect } from "react";

interface ScrollState {
  current: number;
  target: number;
  rafId: number | null;
  lastTime: number;
}

/**
 * Adds silky, frame-rate-independent wheel smoothing for `.workshop-scroll`
 * panels on desktop while leaving fine precision-touchpad gestures 1:1 native.
 */
export function SmoothPanelScroll() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const states = new WeakMap<HTMLElement, ScrollState>();
    const activeElements = new Set<HTMLElement>();

    const stopAnimation = (el: HTMLElement) => {
      const state = states.get(el);
      if (!state) return;
      if (state.rafId !== null) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      activeElements.delete(el);
    };

    const normalizeDelta = (e: WheelEvent, el: HTMLElement): number => {
      if (e.deltaMode === 1) return e.deltaY * 28;
      if (e.deltaMode === 2) return e.deltaY * (el.clientHeight * 0.85);
      return e.deltaY;
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const rawTarget = e.target as HTMLElement | null;
      const container = rawTarget?.closest(".workshop-scroll") as HTMLElement | null;
      if (!container) return;

      // Allow inner scrolling fields (if any) to scroll natively
      const innerScrollable = rawTarget?.closest("textarea, select") as HTMLElement | null;
      if (
        innerScrollable &&
        innerScrollable !== container &&
        innerScrollable.scrollHeight > innerScrollable.clientHeight + 2
      ) {
        return;
      }

      const maxScroll = container.scrollHeight - container.clientHeight;
      if (maxScroll <= 2) return;

      const delta = normalizeDelta(e, container);
      if (delta === 0) return;

      let state = states.get(container);
      const isAlreadyGliding = Boolean(state && state.rafId !== null);

      // Let micro-delta precision touchpads scroll 1:1 natively when idle
      if (!isAlreadyGliding && e.deltaMode === 0 && Math.abs(delta) < 36) {
        return;
      }

      const atTop = container.scrollTop <= 0.5 && delta < 0;
      const atBottom = container.scrollTop >= maxScroll - 0.5 && delta > 0;
      if (!isAlreadyGliding && (atTop || atBottom)) {
        return;
      }

      e.preventDefault();

      if (!state) {
        state = {
          current: container.scrollTop,
          target: container.scrollTop,
          rafId: null,
          lastTime: performance.now(),
        };
        states.set(container, state);
      } else if (state.rafId === null) {
        state.current = container.scrollTop;
        state.target = container.scrollTop;
        state.lastTime = performance.now();
      }

      state.target = Math.max(0, Math.min(maxScroll, state.target + delta));

      if (state.rafId === null) {
        activeElements.add(container);

        const tick = (now: number) => {
          const currentState = states.get(container);
          if (!currentState) return;

          const dt = Math.min(48, Math.max(4, now - currentState.lastTime));
          currentState.lastTime = now;

          const latestMax = container.scrollHeight - container.clientHeight;
          currentState.target = Math.max(0, Math.min(latestMax, currentState.target));

          const diff = currentState.target - currentState.current;
          if (Math.abs(diff) < 0.45) {
            container.scrollTo({ top: currentState.target, behavior: "instant" });
            currentState.current = currentState.target;
            currentState.rafId = null;
            activeElements.delete(container);
            return;
          }

          const alpha = 1 - Math.exp(-dt * 0.015);
          currentState.current += diff * alpha;
          container.scrollTo({ top: currentState.current, behavior: "instant" });
          currentState.rafId = requestAnimationFrame(tick);
        };

        state.rafId = requestAnimationFrame(tick);
      }
    };

    const handleInterrupt = (e: Event) => {
      const container = (e.target as HTMLElement | null)?.closest(
        ".workshop-scroll",
      ) as HTMLElement | null;
      if (container) {
        stopAnimation(container);
      }
    };

    document.addEventListener("wheel", handleWheel, { passive: false });
    document.addEventListener("pointerdown", handleInterrupt, { passive: true });
    document.addEventListener("touchstart", handleInterrupt, { passive: true });

    return () => {
      document.removeEventListener("wheel", handleWheel);
      document.removeEventListener("pointerdown", handleInterrupt);
      document.removeEventListener("touchstart", handleInterrupt);
      activeElements.forEach((el) => stopAnimation(el));
    };
  }, []);

  return null;
}
