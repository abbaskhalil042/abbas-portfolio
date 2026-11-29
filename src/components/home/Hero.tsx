"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import portrait from "@/assets/portrait-studio.jpg";
import { cn } from "@/lib/cn";
import { heroTech, type Tech } from "@/lib/stack";
import { CurlyArrow, Scribble, Sparkle } from "../ui/Doodles";
import { TechIcon } from "../ui/TechIcon";

type Floater = {
  tech: Tech;
  pos: string; // tailwind position classes
  size: string;
  depth: number; // parallax strength (px)
  rot: number;
  mobile?: boolean;
  delay: number;
};

const floaters: Floater[] = [
  { tech: heroTech.react, pos: "left-[2%] top-[38%] md:left-[2.5%] md:top-[15%]", size: "w-10 md:w-16 xl:w-20", depth: 34, rot: -12, mobile: true, delay: 0.5 },
  { tech: heroTech.next, pos: "right-[2%] top-[60%] md:right-[17%] md:top-[9%]", size: "w-10 md:w-16 xl:w-[4.5rem]", depth: -26, rot: 10, mobile: true, delay: 0.6 },
  { tech: heroTech.ts, pos: "right-[2%] top-[36%] md:right-[2.5%] md:top-[24%]", size: "w-10 md:w-16 xl:w-20", depth: 40, rot: 14, mobile: true, delay: 0.7 },
  { tech: heroTech.node, pos: "left-[2%] top-[62%] md:left-[2.5%] md:top-[62%]", size: "w-10 md:w-16 xl:w-[4.5rem]", depth: -30, rot: 8, mobile: true, delay: 0.8 },
  { tech: heroTech.mongo, pos: "left-[22%] bottom-[12%]", size: "w-16", depth: 22, rot: -16, delay: 0.9 },
  { tech: heroTech.tailwind, pos: "left-[37%] bottom-[8%]", size: "w-16", depth: -36, rot: -8, delay: 1 },
  { tech: heroTech.python, pos: "left-[36%] top-[11%]", size: "w-14", depth: 18, rot: 18, delay: 1.1 },
  { tech: heroTech.docker, pos: "right-[3%] bottom-[7%]", size: "w-14", depth: 28, rot: 12, delay: 1.3 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  // Pointer parallax: one listener writes CSS variables; tiles read them.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", String((e.clientX / window.innerWidth) * 2 - 1));
        el.style.setProperty("--my", String((e.clientY / window.innerHeight) * 2 - 1));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col overflow-hidden pb-6 pt-20 md:pt-24"
    >

      {/* Soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[120vw] w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full md:h-[85vw] md:w-[85vw]"
        style={{
          background:
            "radial-gradient(closest-side, rgb(244 114 152 / 0.75), rgb(249 168 180 / 0.45) 40%, rgb(253 214 196 / 0.25) 62%, transparent 78%)",
        }}
      />

      {/* Scribbles */}
      <Scribble className="pointer-events-none absolute inset-x-0 top-[6%] h-[82%] w-full text-fg/30" />
      <Scribble variant={1} delay={0.9} className="pointer-events-none absolute inset-x-0 top-[4%] hidden h-[86%] w-full text-fg/15 md:block" />

      {/* Floating stack icons */}
      {floaters.map((f) => (
        <div
          key={f.tech.name}
          aria-hidden
          className={cn("pointer-events-none absolute z-0 transition-transform duration-700 ease-out", f.pos, !f.mobile && "hidden md:block")}
          style={{ transform: `translate3d(calc(var(--mx, 0) * ${f.depth}px), calc(var(--my, 0) * ${f.depth}px), 0)` }}
        >
          <div className="pop" style={{ "--rise-delay": `${f.delay}s` } as React.CSSProperties}>
            <div
              className="float"
              style={
                {
                  "--rot": `${f.rot}deg`,
                  "--float-dur": `${5 + (f.depth % 4)}s`,
                  "--float-delay": `${-f.delay * 2}s`,
                } as React.CSSProperties
              }
            >
              <TechIcon icon={f.tech.icon} className={f.size} />
            </div>
          </div>
        </div>
      ))}

      {/* Composition */}
      <div className="container relative z-10 flex flex-1 items-center justify-center">
        <div className="relative w-full max-w-5xl">
          <p className="rise mb-4 text-center text-base font-light md:mb-0 md:text-left md:text-xl" style={{ "--rise-delay": "0.05s" } as React.CSSProperties}>
            Portfolio <span className="text-muted">/ 2026</span>
          </p>

          <h1
            aria-label="Abbas Khalil"
            className="grid grid-cols-1 items-center justify-items-center gap-3 md:grid-cols-[1fr_auto_1fr] md:gap-10 lg:gap-14"
          >
            <span
              className="rise display text-[clamp(4.5rem,22vw,7rem)] md:self-start md:justify-self-end md:pt-4 md:text-[clamp(4.5rem,min(8.6vw,15vh),9.5rem)] md:[filter:url(#rough)]"
              style={{ "--rise-delay": "0.12s" } as React.CSSProperties}
            >
              Abbas
            </span>

            <span className="settle relative block">
              <span className="relative block w-[min(62vw,280px)] rotate-[-3deg] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgb(80_20_30/0.55)] ring-[6px] ring-white md:w-[clamp(210px,min(21vw,40vh),320px)]">
                <Image
                  src={portrait}
                  alt="Portrait of Abbas Khalil in a black sweater, lit warmly against a dark background."
                  priority
                  sizes="(min-width: 768px) 330px, 62vw"
                  quality={75}
                  className="aspect-[3/4] w-full object-cover"
                />
              </span>
              <Sparkle className="pop absolute -bottom-5 -right-5 size-10 text-accent" />
              <Sparkle className="pop absolute -left-6 -top-4 size-6 text-fg" />
            </span>

            <span
              className="rise display text-[clamp(4.5rem,22vw,7rem)] md:self-end md:justify-self-start md:pb-4 md:text-[clamp(4.5rem,min(8.6vw,15vh),9.5rem)] md:[filter:url(#rough)]"
              style={{ "--rise-delay": "0.18s" } as React.CSSProperties}
            >
              Khalil
            </span>
          </h1>

          {/* Annotation */}
          <div aria-hidden className="pointer-events-none absolute left-[61%] top-0 hidden -translate-y-4 items-start gap-1 lg:flex">
            <span className="pop -rotate-6 font-hand text-3xl text-accent" style={{ "--rise-delay": "1.4s" } as React.CSSProperties}>
              that’s me!
            </span>
            <CurlyArrow className="mt-6 h-16 w-16 -scale-x-100 text-accent" />
          </div>

          <p
            className="rise mt-6 text-center text-2xl font-light tracking-tight md:mt-2 md:text-right md:text-4xl"
            style={{ "--rise-delay": "0.35s" } as React.CSSProperties}
          >
            ( full-stack developer )
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container relative z-10 mt-10 grid grid-cols-2 items-end gap-4 text-sm md:grid-cols-3">
        <p className="rise" style={{ "--rise-delay": "0.5s" } as React.CSSProperties}>
          Frontend Developer
          <br />
          <span className="text-muted">at Ekaleido</span>
        </p>
        <p className="rise hidden text-center md:block" style={{ "--rise-delay": "0.55s" } as React.CSSProperties}>
          ( scroll )
        </p>
        <p className="rise text-right" style={{ "--rise-delay": "0.6s" } as React.CSSProperties}>
          Based in
          <br />
          <span className="text-muted">Gurugram, India</span>
        </p>
      </div>
    </section>
  );
}
