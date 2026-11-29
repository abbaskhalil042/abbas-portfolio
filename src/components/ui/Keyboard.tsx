"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { stackGroups, type TechMark } from "@/lib/stack";
import { luminance } from "./TechIcon";

/** Modifier-key colour per group. */
const modColor: Record<string, string> = {
  Frontend: "bg-[#ffd3dd]",
  Backend: "bg-[#fde2b8]",
  Data: "bg-[#ddd6ff]",
  "Generative AI": "bg-[#161616] text-white",
  Delivery: "bg-[#cdeedb]",
};

/**
 * The stack as a mechanical keyboard. Every tool is a keycap that presses
 * on hover; typing a letter on a real keyboard presses the matching keys.
 */
export function Keyboard() {
  const [pressed, setPressed] = useState<Set<string>>(new Set());
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /input|textarea|select/i.test(t.tagName))) return;
      const letter = e.key.toLowerCase();
      const hits = stackGroups.flatMap((g) => g.tools.map((x) => x.name)).filter((n) => n.toLowerCase().startsWith(letter));
      if (!hits.length) return;
      setPressed((prev) => new Set(Array.from(prev).concat(hits)));
      timers.current.push(
        window.setTimeout(() => {
          setPressed((prev) => {
            const next = new Set(prev);
            hits.forEach((h) => next.delete(h));
            return next;
          });
        }, 220)
      );
    };
    window.addEventListener("keydown", onKey);
    const pending = timers.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      pending.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="relative rounded-[2.25rem] bg-gradient-to-b from-[#f1efeb] to-[#dcd7cf] p-3 shadow-[0_50px_90px_-45px_rgb(60_40_20/0.45),inset_0_2px_0_rgb(255_255_255/0.9),inset_0_-2px_0_rgb(0_0_0/0.06)] ring-1 ring-black/5 md:p-5">
      {/* Top strip */}
      <div className="flex items-center justify-between px-3 pb-4 pt-2 text-[11px] uppercase tracking-[0.2em] text-fg/45 md:px-4">
        <span>abbas · stack keyboard</span>
        <span className="flex items-center gap-4">
          <span className="hidden sm:inline">caps</span>
          <span aria-hidden className="size-2 rounded-full bg-[#ff375f] shadow-[0_0_10px_2px_rgb(255_55_95/0.7)]" />
          <span aria-hidden className="size-2 rounded-full bg-[#30d158] shadow-[0_0_10px_2px_rgb(48_209_88/0.6)]" />
        </span>
      </div>

      <div className="space-y-3 rounded-[1.6rem] bg-[#cfc9bf] p-2.5 sm:p-3 shadow-[inset_0_2px_8px_rgb(0_0_0/0.18)] md:space-y-4 md:p-5">
        {stackGroups.map((g, i) => (
          <div key={g.title} className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-stretch md:gap-3">
            {/* Modifier key */}
            <div
              className={cn(
                "keycap flex w-full items-center justify-between rounded-xl px-4 py-2.5 sm:w-40 sm:flex-col sm:items-start sm:rounded-2xl sm:py-3 md:w-48",
                modColor[g.title] ?? "bg-[#f6f3ef]"
              )}
            >
              <span className="text-[11px] opacity-60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="order-first font-display text-lg font-extrabold leading-none tracking-[-0.03em] sm:order-none sm:text-xl md:text-2xl">{g.title}</h3>
            </div>

            <ul
              data-lenis-prevent
              className="-mx-2.5 flex gap-2 overflow-x-auto px-2.5 pb-2 pt-0.5 [scrollbar-width:none] sm:contents [&::-webkit-scrollbar]:hidden"
              aria-label={`${g.title} tools`}
            >
              {g.tools.map((t) => (
                <li key={t.name} className="shrink-0">
                  <Key name={t.name} icon={t.icon} pressed={pressed.has(t.name)} />
                </li>
              ))}
              {g.extra?.map((x) => (
                <li key={x} className="shrink-0">
                  <span className="keycap grid h-[4.6rem] place-items-center rounded-2xl bg-gradient-to-b from-[#f4f1ec] to-[#e4ded5] whitespace-nowrap px-4 text-center text-xs font-medium text-fg/75 md:h-24 md:text-[13px]">
                    {x}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Key({ name, icon, pressed }: { name: string; icon: TechMark; pressed: boolean }) {
  // Very light brand colours vanish on a cream cap; draw those in ink.
  const fill = luminance(icon.hex) > 0.45 ? "#161616" : `#${icon.hex}`;
  return (
    <span
      className={cn(
        "keycap group flex size-[4.6rem] flex-col items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-b from-white to-[#ece7e0] md:size-24",
        pressed && "is-pressed"
      )}
    >
      {icon.text ? (
        <span className="font-display text-lg font-extrabold leading-none tracking-[-0.04em] md:text-xl" style={{ color: fill }}>
          {icon.text}
        </span>
      ) : (
        <svg viewBox="0 0 24 24" className="size-7 transition-transform duration-300 group-hover:scale-110 md:size-9" fill={fill} aria-hidden>
          <path d={icon.path} />
        </svg>
      )}
      <span className="max-w-full truncate px-1 text-[10px] font-medium text-[#3a3631] md:text-[11px]">{name}</span>
    </span>
  );
}
