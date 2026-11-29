"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus, Trophy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { nav, site } from "@/lib/site";
import { NavLink } from "./NavLink";
import { useSmoothScroll } from "./SmoothScroll";
import { SocialIcons } from "./ui/SocialIcons";

/** Minimal header: lowercase wordmark + a pill that opens a full-screen menu. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // True while the header floats over a dark section (the footer), so the
  // ink-coloured pills flip to paper and stay visible.
  const [onDark, setOnDark] = useState(false);
  const { stop, start } = useSmoothScroll();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const dark = document.getElementById("contact");
      setOnDark(!!dark && dark.getBoundingClientRect().top < 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    stop();
    document.documentElement.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open, stop, start]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg focus:not-sr-only focus:fixed focus:left-1/2 focus:top-3 focus:-translate-x-1/2"
      >
        Skip to content
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="relative flex h-[4.5rem] items-center justify-between px-4 md:px-8 [&>*]:pointer-events-auto">
          <NavLink href="/#top" className="group flex items-center gap-2 sm:gap-3">
            <Logo inverted={onDark} />
            <span className="sr-only min-[380px]:hidden">{site.name}</span>
            <span className={cn("hidden whitespace-nowrap font-display text-base font-extrabold tracking-[-0.03em] transition-all duration-300 min-[380px]:block sm:text-xl", scrolled && "pointer-events-none -translate-x-2 opacity-0")}>
              Abbas Khalil<span className="text-accent">.</span>
            </span>
          </NavLink>

          <NavLink
            href="/#achievement"
            className="group absolute left-1/2 hidden -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#f2c46d] bg-gradient-to-r from-[#fff4d6] to-[#ffe1e8] py-1.5 pl-1.5 pr-4 text-sm transition-transform duration-300 hover:-translate-y-0.5 lg:inline-flex"
          >
            <span className="grid size-7 place-items-center rounded-full bg-[#f59e0b] text-white">
              <Trophy className="size-3.5" aria-hidden />
            </span>
            <span>
              <strong className="font-semibold">Top 250</strong>
              <span className="hidden text-fg/70 xl:inline"> · Build What Moves India 2026</span>
              <span className="text-fg/70 xl:hidden"> · Hackathon 2026</span>
            </span>
          </NavLink>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-5">
            <NavLink
              href="/#achievement"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#f2c46d] bg-[#fff4d6] py-1 pl-1 pr-3 text-xs font-semibold lg:hidden"
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#f59e0b] text-white">
                <Trophy className="size-3.5" aria-hidden />
              </span>
              Top 250<span className="sr-only"> · Build What Moves India 2026</span>
            </NavLink>
            <SocialIcons size="sm" className="hidden sm:flex" />
            <a href={site.resume} target="_blank" rel="noopener" className="hidden rounded-full border border-fg/15 bg-bg px-4 py-2 text-sm font-medium transition-colors hover:border-fg hover:bg-fg hover:text-bg lg:inline-flex">
              Résumé
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              className={cn(
                "group inline-flex items-center gap-2 rounded-full py-2 pl-3.5 pr-3 text-sm transition-colors hover:bg-accent hover:text-white sm:gap-3 sm:pl-4",
                onDark ? "bg-bg text-fg" : "bg-fg text-bg"
              )}
            >
              menu
              <Plus className="size-4 transition-transform duration-300 group-hover:rotate-90" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[70] flex flex-col bg-[#161616] text-[#f6f3ef]"
            initial={{ clipPath: "circle(0% at calc(100% - 3.5rem) 2rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3.5rem) 2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3.5rem) 2rem)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex h-16 items-center justify-between px-5 md:px-8">
              <span className="font-display text-xl font-extrabold tracking-[-0.03em]">
                Abbas Khalil<span className="text-accent">.</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="group inline-flex items-center gap-3 rounded-full bg-[#f6f3ef] py-2 pl-4 pr-3 text-sm text-[#161616]"
              >
                close
                <Plus className="size-4 rotate-45 transition-transform duration-300 group-hover:rotate-[135deg]" aria-hidden />
              </button>
            </div>

            <nav aria-label="Primary" className="flex flex-1 flex-col justify-center px-5 md:px-16">
              <ul>
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-white/10"
                  >
                    <NavLink
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-6 py-3 md:py-4"
                    >
                      <span className="w-8 text-sm text-white/50">0{i + 1}</span>
                      <span className="headline text-5xl transition-all duration-500 group-hover:translate-x-3 group-hover:text-accent md:text-8xl">
                        {item.label}
                      </span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <NavLink
              href="/#achievement"
              onClick={() => setOpen(false)}
              className="mx-5 mb-6 inline-flex items-center gap-2.5 self-start rounded-full bg-[#fff4d6] py-1.5 pl-1.5 pr-4 text-sm text-[#161616] md:mx-16"
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#f59e0b] text-white">
                <Trophy className="size-3.5" aria-hidden />
              </span>
              <span>
                <strong className="font-semibold">Top 250</strong> · Build What Moves India 2026
              </span>
            </NavLink>
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 pb-8 text-sm text-white/70 md:px-16">
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
              <div className="flex items-center gap-5">
                <a href={site.resume} target="_blank" rel="noopener" className="hover:text-white">
                  Résumé
                </a>
                <SocialIcons tone="dark" size="sm" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Monogram badge: ink circle, display-font initials, rose sparkle. */
function Logo({ inverted }: { inverted?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-11 place-items-center rounded-full transition-all duration-500 group-hover:rotate-[-12deg]",
        inverted ? "bg-bg text-fg" : "bg-fg text-bg"
      )}
    >
      <span className="font-display text-[15px] font-extrabold tracking-[-0.06em]">AK</span>
      <svg viewBox="0 0 40 40" className="absolute -right-1 -top-1 size-4 text-accent transition-transform duration-500 group-hover:rotate-90 group-hover:scale-125">
        <path d="M20 0 C 22 13, 27 18, 40 20 C 27 22, 22 27, 20 40 C 18 27, 13 22, 0 20 C 13 18, 18 13, 20 0 Z" fill="currentColor" />
      </svg>
    </span>
  );
}
