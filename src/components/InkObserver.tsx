"use client";

import { useEffect } from "react";

/** Adds `.inked` to each `[data-ink]` section as it enters the viewport,
 *  which un-pauses its hand-drawn stroke animations. */
export function InkObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-ink]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("inked");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -20% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
