"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";

type Ctx = {
  scrollTo: (target: string | number, opts?: { immediate?: boolean }) => void;
  stop: () => void;
  start: () => void;
};

const ScrollContext = createContext<Ctx>({ scrollTo: () => {}, stop: () => {}, start: () => {} });
export const useSmoothScroll = () => useContext(ScrollContext);

const HEADER_OFFSET = -64;

/**
 * Lenis-based smooth scrolling. Skipped entirely for users who prefer
 * reduced motion — they get native scrolling with instant jumps.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ autoRaf: true, lerp: 0.11, wheelMultiplier: 1 });
    lenis.current = instance;

    // Arriving on /#section from another page: land on the section.
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) requestAnimationFrame(() => instance.scrollTo(el as HTMLElement, { offset: HEADER_OFFSET, immediate: true }));
    }
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  // New route → start at the top, or land on the targeted section.
  // Deferred a frame: the router commits the new URL (and its hash) after
  // this effect runs.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      // Lenis caches page dimensions; refresh them for the new route first.
      lenis.current?.resize();
      const el = window.location.hash ? document.querySelector(window.location.hash) : null;
      // Discount the page-enter transform that may still be mid-animation.
      const wrap = el?.closest(".page-in");
      const shift = wrap ? new DOMMatrixReadOnly(getComputedStyle(wrap).transform).m42 : 0;
      const top = el ? el.getBoundingClientRect().top - shift + window.scrollY + HEADER_OFFSET : 0;
      if (lenis.current) lenis.current.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo({ top });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  const scrollTo = useCallback<Ctx["scrollTo"]>((target, opts) => {
    if (lenis.current) {
      lenis.current.scrollTo(target as string | number, {
        offset: typeof target === "string" ? HEADER_OFFSET : 0,
        duration: 1.4,
        immediate: opts?.immediate,
      });
      return;
    }
    if (typeof target === "number") window.scrollTo({ top: target });
    else document.querySelector(target)?.scrollIntoView();
  }, []);

  const stop = useCallback(() => lenis.current?.stop(), []);
  const start = useCallback(() => lenis.current?.start(), []);

  return <ScrollContext.Provider value={{ scrollTo, stop, start }}>{children}</ScrollContext.Provider>;
}
