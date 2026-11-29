"use client";

import { motion } from "framer-motion";
import type { Step } from "@/lib/projects";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "../motion/ease";

/**
 * The system as a sequence: numbered stages joined by a rule that draws
 * across as the diagram enters view. Horizontal on desktop, vertical on mobile.
 */
export function Pipeline({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <motion.ol
      className={cn("relative grid gap-y-10 md:grid-cols-5 md:gap-x-gutter", className)}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      {/* connecting rule */}
      <motion.span
        aria-hidden
        className="absolute left-0 right-0 top-[0.55rem] hidden h-px origin-left bg-fg md:block"
        variants={{ hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.6, ease: EASE_OUT } } }}
      />
      <motion.span
        aria-hidden
        className="absolute bottom-0 left-[0.55rem] top-0 w-px origin-top bg-fg/30 md:hidden"
        variants={{ hide: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1.6, ease: EASE_OUT } } }}
      />

      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          className="relative pl-10 md:pl-0"
          variants={{
            hide: { opacity: 0, y: 16 },
            show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT, delay: 0.2 + i * 0.12 } },
          }}
        >
          <span
            aria-hidden
            className={cn(
              "absolute left-0 top-0 block size-[1.1rem] rounded-full border border-fg",
              i === 2 ? "bg-accent border-accent" : "bg-surface"
            )}
          />
          <p className="font-mono text-xs text-muted md:mt-8">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 text-lg font-bold tracking-tight">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
        </motion.li>
      ))}
    </motion.ol>
  );
}
