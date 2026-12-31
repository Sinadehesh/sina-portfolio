"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";

/** True from the first time the element reaches the middle of the screen. */
export function useSeen<T extends Element>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    }, { rootMargin: "-28% 0px -28% 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, seen];
}

/** Timeouts that stop when the component goes away, or when a new sequence starts. */
export function useTimers() {
  const timers = useRef<number[]>([]);
  const clear = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);
  const after = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  useEffect(() => clear, [clear]);
  return { after, clear };
}

/**
 * Drag anywhere on a wide area to set a value from 0 to 1, left to right.
 * On touch it waits for a sideways move or a tap, so scrolling past never changes the value.
 */
export function useDrag(onChange: (part: number) => void, inset = 0) {
  const from = useRef<{ x: number; live: boolean } | null>(null);
  const set = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const pad = box.width * inset;
    onChange(Math.min(1, Math.max(0, (e.clientX - box.left - pad) / (box.width - pad * 2))));
  };
  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      const live = e.pointerType === "mouse";
      from.current = { x: e.clientX, live };
      e.currentTarget.setPointerCapture(e.pointerId);
      if (live) set(e);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (!from.current) return;
      if (!from.current.live && Math.abs(e.clientX - from.current.x) > 6) from.current.live = true;
      if (from.current.live) set(e);
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => {
      if (from.current && !from.current.live) set(e);
      from.current = null;
    },
    onPointerCancel: () => { from.current = null; },
  };
}
