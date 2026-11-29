import { allTech } from "@/lib/stack";
import { education, experience } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Reveal } from "../motion/Reveal";
import { CurlyArrow, Sparkle, Tape, Underline } from "../ui/Doodles";
import { TechIcon } from "../ui/TechIcon";

const badge = ["bg-[#ffe1e8]", "bg-[#fde7c7]"];

/** Résumé stack names → logo, where we have one. */
const iconFor = (name: string) => allTech.find((t) => t.name.toLowerCase() === name.toLowerCase());

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" data-ink className="section relative">
      <div className="container">
        <div className="label-row">
          <span>( experience )</span>
          <span>04</span>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.85fr_1.6fr] lg:gap-16">
          {/* Sticky intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="exp-title" className="headline text-5xl md:text-7xl">
              Where I’ve{" "}
              <span className="relative inline-block font-display font-extrabold tracking-[-0.04em]">
                worked.
                <Underline className="absolute -bottom-2 left-0 h-4 w-full text-accent" />
              </span>
            </h2>
            <p className="mt-8 max-w-sm text-lg text-muted">
              From MERN training in Patna to building production interfaces for an AI platform in Gurugram.
            </p>
            <div aria-hidden className="mt-8 hidden items-center gap-2 lg:flex">
              <span className="-rotate-3 font-hand text-2xl text-accent">the journey so far</span>
              <CurlyArrow className="h-12 w-12 -rotate-45 text-accent" delay={0.5} />
            </div>
          </div>

          {/* Timeline */}
          <MobileRoles />

          <ol className="relative hidden space-y-8 md:block md:pl-12">
            <span aria-hidden className="absolute bottom-6 left-[1.1rem] top-6 hidden border-l-2 border-dashed border-fg/20 md:block" />
            {experience.map((role, i) => {
              const current = role.period.toLowerCase().includes("present");
              return (
                <li key={role.company} className="relative">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-12 top-9 hidden size-6 place-items-center rounded-full border-2 border-fg bg-bg md:grid",
                      current && "border-accent"
                    )}
                  >
                    {current && <span className="size-2 animate-ping rounded-full bg-accent" />}
                  </span>
                  <Reveal delay={i * 0.06}>
                    <article className="relative rounded-[2rem] border border-border/10 bg-surface p-6 shadow-[0_24px_50px_-34px_rgb(0_0_0/0.35)] md:p-10">
                      <Tape className={cn("-top-3", i % 2 ? "left-10 rotate-3" : "right-10 -rotate-3")} />
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span
                            aria-hidden
                            className={cn("grid size-14 shrink-0 place-items-center rounded-2xl font-display text-2xl font-extrabold", badge[i % 2])}
                          >
                            {role.company[0]}
                          </span>
                          <div>
                            <h3 className="display text-3xl md:text-4xl">{role.company}</h3>
                            <p className="mt-1 font-hand text-2xl leading-none text-accent">{role.title}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          {current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9f0e2] px-3 py-1 font-medium text-[#14532d]">
                              <span aria-hidden className="size-1.5 rounded-full bg-[#16a34a]" /> Current
                            </span>
                          )}
                          <span className="rounded-full bg-subtle px-3 py-1">{role.period}</span>
                          <span className="rounded-full bg-subtle px-3 py-1">{role.location}</span>
                        </div>
                      </div>

                      <p className="mt-6 text-pretty text-lg leading-relaxed md:mt-7 md:text-2xl">{role.summary}</p>

                      <ul className="mt-6 grid gap-3">
                        {role.points.map((pt) => (
                          <li key={pt} className="flex gap-3 leading-relaxed text-muted">
                            <Sparkle className="mt-1.5 size-3 shrink-0 text-accent" />
                            {pt}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 border-t border-border/10 pt-6">
                        <p className="text-xs uppercase tracking-[0.16em] text-muted">Stack</p>
                        <ul className="mt-3 flex flex-wrap items-center gap-3" aria-label="Technologies">
                          {role.stack.map((name) => {
                            const t = iconFor(name);
                            return t ? (
                              <li key={name} className="flex items-center gap-2 rounded-full bg-bg py-1 pl-1 pr-3 text-sm">
                                <TechIcon icon={t.icon} className="w-7" />
                                {name}
                              </li>
                            ) : (
                              <li key={name} className="rounded-full bg-bg px-3 py-1.5 text-sm">
                                {name}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Education: big Swiss-style rows */}
        <div className="mt-28 md:mt-36">
          <div className="label-row">
            <span>( education )</span>
            <span>05</span>
          </div>
          <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
            <h3 className="headline text-5xl md:text-8xl">
              Where I <span className="font-display font-extrabold tracking-[-0.04em]">studied.</span>
            </h3>
            <GradCap className="h-20 w-24 -rotate-12 text-fg md:h-24 md:w-28" />
          </div>

          <ol className="mt-12 border-t border-border/15">
            {education.map((e, i) => {
              const [from, to] = e.period.split(" - ");
              return (
                <li key={e.degree} className="group border-b border-border/15">
                  <Reveal delay={i * 0.06}>
                    <article className="grid items-center gap-6 py-10 transition-colors duration-500 md:grid-cols-[13rem_1fr_11rem] md:gap-10 lg:grid-cols-[18rem_1fr_12rem] md:px-4 md:py-14 md:hover:bg-surface">
                      <p className="outline-num text-6xl transition-colors duration-500 group-hover:[-webkit-text-stroke-color:rgb(var(--accent))] md:text-8xl">
                        {from.slice(2)}<span className="mx-1">/</span>{to.slice(2)}
                      </p>
                      <div>
                        <h4 className="text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl">{e.degree}</h4>
                        <p className="mt-2 text-lg text-muted">
                          {e.school} · {e.period}
                        </p>
                      </div>
                      <div className="flex items-baseline gap-2 md:flex-col md:items-end md:gap-0">
                        <p className="display text-6xl md:text-7xl">{e.note.replace("CGPA ", "")}</p>
                        <p className="font-hand text-2xl text-accent">CGPA / 10</p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Hand-drawn graduation cap. */
function GradCap({ className }: { className?: string }) {
  const d = { "--len": 400, "--dur": "1.4s" } as React.CSSProperties;
  return (
    <svg viewBox="0 0 120 100" fill="none" aria-hidden className={className}>
      <path d="M8 38 L60 14 L112 38 L60 62 Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" className="draw" style={d} />
      <path d="M30 49 V74 C 44 86, 76 86, 90 74 V49" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" className="draw" style={d} />
      <path d="M104 41 V70" stroke="rgb(var(--accent))" strokeWidth="3.5" strokeLinecap="round" className="draw" style={d} />
      <circle cx="104" cy="76" r="6" fill="rgb(var(--accent))" />
    </svg>
  );
}

const headerTone = ["bg-[#ffe1e8]", "bg-[#fde7c7]"];

/** Phones only: compact role cards with a coloured header and collapsible highlights. */
function MobileRoles() {
  return (
    <ol className="space-y-6 md:hidden">
      {experience.map((role, i) => {
        const current = role.period.toLowerCase().includes("present");
        const shown = role.points.slice(0, 2);
        const rest = role.points.slice(2);
        return (
          <li key={role.company}>
            <Reveal delay={i * 0.06}>
              <article className="overflow-hidden rounded-[2rem] border border-border/10 bg-surface shadow-[0_24px_50px_-34px_rgb(0_0_0/0.35)]">
                <header className={cn("relative p-5 pb-6", headerTone[i % 2])}>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                    {current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[#14532d]">
                        <span className="relative flex size-1.5">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#16a34a] opacity-70" />
                          <span className="relative inline-flex size-1.5 rounded-full bg-[#16a34a]" />
                        </span>
                        Current
                      </span>
                    )}
                    <span className="rounded-full bg-white/70 px-2.5 py-1">{role.period}</span>
                    <span className="rounded-full bg-white/70 px-2.5 py-1">{role.location}</span>
                  </div>
                  <h3 className="display mt-5 text-[2.5rem]">{role.company}</h3>
                  <p className="mt-1 font-hand text-2xl leading-none text-accent">{role.title}</p>
                  <Sparkle className="absolute right-5 top-5 size-6 text-accent" />
                </header>

                <div className="p-5">
                  <p className="text-[17px] leading-relaxed">{role.summary}</p>

                  <ul className="mt-4 space-y-2.5">
                    {shown.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                        <Sparkle className="mt-[0.45rem] size-2.5 shrink-0 text-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  {rest.length > 0 && (
                    <details className="group mt-2.5">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-fg/15 px-3 py-1.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">Show {rest.length} more</span>
                        <span className="hidden group-open:inline">Show less</span>
                        <span aria-hidden className="transition-transform group-open:rotate-180">↓</span>
                      </summary>
                      <ul className="mt-3 space-y-2.5">
                        {rest.map((pt) => (
                          <li key={pt} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                            <Sparkle className="mt-[0.45rem] size-2.5 shrink-0 text-accent" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}

                  <ul className="mt-5 flex flex-wrap gap-2 border-t border-border/10 pt-5" aria-label="Technologies">
                    {role.stack.map((name) => {
                      const t = iconFor(name);
                      return (
                        <li
                          key={name}
                          className={cn("flex items-center gap-1.5 rounded-full bg-bg text-xs font-medium", t ? "py-1 pl-1 pr-2.5" : "px-3 py-1.5")}
                        >
                          {t && <TechIcon icon={t.icon} className="w-6" />}
                          {name}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
