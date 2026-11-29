"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { projects } from "@/lib/projects";
import { socials } from "@/lib/site";
import { Reveal } from "../motion/Reveal";
import { CurlyArrow } from "../ui/Doodles";
import { EditorSchematic } from "../work/EditorSchematic";

/**
 * Swiss-style project index: outlined numeral + huge name per row. On
 * pointer devices a preview card follows the cursor; on touch the cover
 * shows inline.
 */
export function Projects() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      data-ink
      className="section relative"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
    >
      <div className="container">
        <div className="label-row">
          <span>( selected work )</span>
          <span>02</span>
        </div>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-6">
          <h2 id="projects-title" className="headline text-5xl md:text-8xl">
            Things I’ve <span className="font-display font-extrabold tracking-[-0.04em]">built.</span>
          </h2>
          <div aria-hidden className="hidden items-center gap-2 md:flex">
            <span className="-rotate-6 font-hand text-2xl text-accent">hover to peek</span>
            <CurlyArrow className="h-12 w-12 rotate-90 text-accent" delay={0.6} />
          </div>
        </div>

        <MobileCards />

        <ol className="mt-12 hidden border-t border-border/15 md:block" onPointerLeave={() => setActive(null)}>
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={p.slug} className="border-b border-border/15">
                <Reveal>
                  <Link
                    href={`/work/${p.slug}`}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    onFocus={() => setActive(null)}
                    className="group block py-8 md:py-14"
                  >
                    <div className={cn("flex flex-col items-start gap-1 md:flex-row md:items-center md:justify-between md:gap-6", flip && "md:flex-row-reverse")}>
                      <span className="outline-num text-5xl transition-colors duration-500 group-hover:[-webkit-text-stroke-color:rgb(var(--accent))] md:text-[9rem]">
                        {p.index}
                      </span>
                      <div className={cn("min-w-0 md:text-right", flip && "md:text-left")}>
                        <h3 className="headline text-[3.4rem] uppercase transition-transform duration-500 ease-out group-hover:-translate-y-1 md:text-[7.5rem]">
                          <span className="inline-flex items-center gap-4">
                            {p.name}
                            <ArrowUpRight
                              className="hidden size-12 -translate-x-3 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block"
                              aria-hidden
                            />
                          </span>
                        </h3>
                        <p className="mt-3 text-sm text-muted md:text-base">
                          {p.kind} · {p.year} · {p.stack.slice(0, 3).join(", ")}
                        </p>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex justify-center md:mt-12">
          <a href={socials[0].href} target="_blank" rel="noopener noreferrer" className="btn-primary">
            More on GitHub <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>

      {/* Cursor-following preview (pointer devices) */}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 4 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)]"
            >
              <div className="relative aspect-[16/10] w-[380px] overflow-hidden rounded-xl">
                {projects[active].cover ? (
                  <Image src={projects[active].cover!} alt="" fill sizes="380px" className="object-cover object-top" />
                ) : (
                  <EditorSchematic />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

const cardTone = ["bg-[#ffe1e8]", "bg-[#fde7c7]", "bg-[#e6e1ff]"];

/**
 * Phones only: each project is a colourful card. Cards are sticky with a
 * growing offset, so each one slides up over the last as you scroll.
 */
function MobileCards() {
  return (
    <ol className="mt-10 space-y-6 md:hidden">
      {projects.map((p, i) => (
        <li key={p.slug} className="sticky" style={{ top: `${5.5 + i * 0.9}rem` }}>
          <Link
            href={`/work/${p.slug}`}
            className={cn(
              "block rounded-[2rem] border border-black/5 p-5 shadow-[0_-12px_40px_-24px_rgb(0_0_0/0.35)] transition-transform active:scale-[0.98]",
              cardTone[i % cardTone.length]
            )}
          >
            <div className="flex items-center justify-between text-xs font-medium text-fg/60">
              <span>{p.index}</span>
              <span>
                {p.kind} · {p.year}
              </span>
            </div>
            <h3 className="display mt-3 text-[3.25rem]">{p.name}</h3>
            <p className="mt-2 text-[15px] leading-snug text-fg/70">{p.tagline}</p>

            <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-2xl bg-white shadow-[0_18px_30px_-20px_rgb(0_0_0/0.5)] ring-4 ring-white/70">
              {p.cover ? (
                <Image src={p.cover} alt={p.coverAlt ?? ""} fill sizes="92vw" className="object-cover object-top" />
              ) : (
                <EditorSchematic />
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                {p.stack.slice(0, 3).map((t) => (
                  <li key={t} className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-medium text-fg/75">
                    {t}
                  </li>
                ))}
              </ul>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-fg text-bg">
                <ArrowUpRight className="size-5" aria-hidden />
                <span className="sr-only">Read the {p.name} case study</span>
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
