import { allTech, stackGroups, type Tech } from "@/lib/stack";
import { cn } from "@/lib/cn";
import { Reveal } from "../motion/Reveal";
import { CircleMark, Sparkle } from "../ui/Doodles";
import { Keyboard } from "../ui/Keyboard";
import { TechIcon } from "../ui/TechIcon";

export function Skills() {
  const half = Math.ceil(allTech.length / 2);
  return (
    <section id="skills" aria-labelledby="skills-title" data-ink className="section relative overflow-x-clip bg-surface">
      <div className="container">
        <div className="label-row">
          <span>( tech stack )</span>
          <span>03</span>
        </div>
        <Reveal className="mt-14 flex flex-wrap items-end justify-between gap-6">
          <h2 id="skills-title" className="headline max-w-3xl text-5xl md:text-8xl">
            Tools I{" "}
            <span className="relative inline-block px-2 font-display font-extrabold tracking-[-0.04em]">
              build
              <CircleMark className="absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)] text-accent" />
            </span>{" "}
            with.
          </h2>
          <div className="max-w-sm">
            <p className="text-lg text-muted">Frontend first, full stack by habit. These are the tools I use every day.</p>
            <p className="mt-3 font-hand text-2xl text-accent">
              {allTech.length} tools, {stackGroups.length} areas
            </p>
          </div>
        </Reveal>
      </div>

      {/* Two marquee rows, opposite directions */}
      <div
        aria-hidden
        className="mt-12 space-y-4 md:mt-16 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
      >
        <MarqueeRow tools={allTech.slice(0, half)} />
        <div className="hidden md:block">
          <MarqueeRow tools={allTech.slice(half)} reverse />
        </div>
      </div>

      {/* Keyboard */}
      <div className="container mt-12 md:mt-16">
        <Reveal className="hidden md:block">
          <Keyboard />
        </Reveal>
        <MobileStack />
        <p aria-hidden className="mt-6 hidden text-center font-hand text-2xl text-accent md:block">
          psst, try typing on your keyboard
        </p>
      </div>
    </section>
  );
}

function MarqueeRow({ tools, reverse }: { tools: Tech[]; reverse?: boolean }) {
  const loop = [...tools, ...tools, ...tools, ...tools]; // even count so -50% loops seamlessly
  return (
    <div className="marquee overflow-hidden py-2">
      <div className={cn("marquee-track flex w-max gap-4", reverse && "[animation-direction:reverse]")}>
        {loop.map((t, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-full border border-border/10 bg-bg py-2 pl-2 pr-5 shadow-[0_8px_20px_-14px_rgb(0_0_0/0.3)]"
          >
            <TechIcon icon={t.icon} className="w-10" />
            <span className="whitespace-nowrap text-sm font-medium">{t.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const tone: Record<string, { card: string; dark?: boolean }> = {
  Frontend: { card: "bg-[#ffe1e8]" },
  Backend: { card: "bg-[#fde7c7]" },
  Data: { card: "bg-[#e6e1ff]" },
  "Generative AI": { card: "bg-[#161616] text-[#f6f3ef]", dark: true },
  Delivery: { card: "bg-[#d9f0e2]" },
};

/** Phones only: one colourful card per area, stacking as you scroll (same language as the project cards). */
function MobileStack() {
  return (
    <ol className="space-y-6 md:hidden">
      {stackGroups.map((g, i) => {
        const t = tone[g.title] ?? { card: "bg-surface" };
        return (
          <li key={g.title} className="sticky" style={{ top: `${5.5 + i * 0.75}rem` }}>
            <article
              className={cn(
                "rounded-[2rem] border border-black/5 p-5 shadow-[0_-12px_40px_-24px_rgb(0_0_0/0.35)]",
                t.card
              )}
            >
              <div className={cn("flex items-center justify-between text-xs font-medium", t.dark ? "text-white/60" : "text-fg/60")}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>
                  {g.tools.length + (g.extra?.length ?? 0)} skills
                </span>
              </div>
              <h3 className="display mt-3 flex items-center gap-2 text-[2.6rem]">
                {g.title}
                {t.dark && <Sparkle className="size-6 shrink-0 text-[#ff8fab]" />}
              </h3>
              <p className={cn("mt-2 text-[15px] leading-snug", t.dark ? "text-white/70" : "text-fg/70")}>{g.blurb}</p>

              <ul className="mt-5 grid grid-cols-4 gap-x-3 gap-y-4" aria-label={`${g.title} tools`}>
                {g.tools.map((tool) => (
                  <li key={tool.name} className="flex flex-col items-center gap-1.5">
                    <TechIcon icon={tool.icon} className={cn("w-full max-w-[3.6rem]", t.dark && "ring-1 ring-white/15")} />
                    <span className={cn("w-full truncate text-center text-[10.5px] font-medium", t.dark ? "text-white/75" : "text-fg/75")}>
                      {tool.name}
                    </span>
                  </li>
                ))}
              </ul>

              {g.extra && (
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`More ${g.title} skills`}>
                  {g.extra.map((x) => (
                    <li
                      key={x}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-medium",
                        t.dark ? "bg-white/10 text-white/80" : "bg-white/70 text-fg/75"
                      )}
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
