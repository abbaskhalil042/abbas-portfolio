import { MapPin } from "lucide-react";
import { achievement } from "@/lib/site";
import { Reveal } from "../motion/Reveal";
import { CountUp } from "../ui/CountUp";
import { Sparkle, Squiggle, Tape, Underline } from "../ui/Doodles";
import { Laurel } from "../ui/Laurel";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" data-ink className="section relative overflow-x-clip">
      <div className="container">
        <div className="label-row">
          <span>( about me )</span>
          <span>01</span>
        </div>

        <div className="mt-14 grid items-center gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <Reveal>
            <h2 id="about-title" className="headline text-5xl md:text-7xl">
              Hi, I’m{" "}
              <span className="relative inline-block font-display font-extrabold tracking-[-0.04em]">
                Abbas!
                <Underline className="absolute -bottom-3 left-0 h-4 w-full text-accent" />
              </span>
            </h2>
            <div className="mt-10 max-w-xl space-y-5 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
              <p>
                I’m a full-stack developer with a frontend focus. At <strong className="font-semibold">Ekaleido</strong> I
                build production React and Next.js interfaces for an AI ad-creative platform: content generation,
                creative analytics, dashboards, search and filtering.
              </p>
              <p className="text-muted">
                Outside work I ship complete products end to end. An AI PDF summariser on LangChain and Gemini, a
                text-to-image generator with real payments, and a browser code editor.
              </p>
            </div>
          </Reveal>

          {/* Fact stickers */}
          <ul className="grid grid-cols-2 gap-5">
            <Sticker className="col-span-2 -rotate-1 bg-surface" tape="-top-3 left-10 -rotate-3" delay={0}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 text-sm text-muted">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#16a34a] opacity-70" />
                      <span className="relative inline-flex size-2 rounded-full bg-[#16a34a]" />
                    </span>
                    Currently
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Frontend Developer @ Ekaleido</p>
                  <p className="mt-1 text-sm text-muted">2025 - present</p>
                </div>
                <Squiggle className="hidden h-6 w-24 shrink-0 text-accent sm:block" />
              </div>
            </Sticker>
            <Sticker className="rotate-2 bg-[#fde7c7]" tape="-top-3 left-6 -rotate-6" delay={0.08}>
              <p className="display text-6xl">
                <CountUp to={3} />
              </p>
              <p className="mt-2 text-sm leading-snug">full-stack products shipped solo</p>
            </Sticker>
            <Sticker className="-rotate-2 bg-[#ffe1e8]" tape="-top-3 right-6 rotate-6" delay={0.16}>
              <MapPin className="size-8 text-accent" aria-hidden />
              <p className="mt-3 text-xl font-semibold leading-tight tracking-tight">Gurugram, India</p>
              <p className="mt-1 text-sm">where I build from</p>
            </Sticker>
            <Sticker className="col-span-2 rotate-1 bg-[#161616] text-[#f6f3ef]" tape="-top-3 right-12 rotate-2" delay={0.24}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-white/60">Learning right now</p>
                  <p className="mt-2 font-hand text-4xl leading-none text-[#ff8fab]">Generative AI & RAG</p>
                </div>
                <Sparkle className="size-9 shrink-0 text-[#ff8fab]" />
              </div>
            </Sticker>
          </ul>
        </div>

        <Achievement />
      </div>
    </section>
  );
}

/** Hackathon result as an award: laurel wreath, ribbon and stat stickers. */
function Achievement() {
  return (
    <Reveal className="mt-28 md:mt-36">
      <article
        id="achievement"
        aria-labelledby="achievement-title"
        className="relative"
      >

        <div className="label-row">
          <span>( achievement )</span>
          <span>2026</span>
        </div>
        <div className="relative mt-12 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <h3 id="achievement-title" className="display text-[2.6rem] md:text-6xl">
              Ranked in the top 250.
            </h3>
            <p className="mx-auto mt-5 max-w-md text-lg text-fg/75 lg:mx-0">
              Out of {achievement.of} participants nationwide in {achievement.title}, a software and innovation
              hackathon.
            </p>
            <p className="mt-6 font-hand text-2xl text-accent">proud of this one!</p>
          </div>

          {/* Award */}
          <div className="relative mx-auto w-72 md:w-80">
            {[
              "-left-4 top-8 rotate-12 bg-[#f59e0b]",
              "right-0 top-2 -rotate-12 bg-[#be123c]",
              "-right-6 top-1/2 rotate-45 bg-[#8b5cf6]",
              "-left-8 bottom-20 -rotate-[30deg] bg-[#16a34a]",
              "left-1/3 -top-3 rotate-[60deg] bg-[#8b5cf6]",
            ].map((c) => (
              <span key={c} aria-hidden className={`absolute h-2 w-5 rounded-sm opacity-80 ${c}`} />
            ))}
            <Sparkle className="absolute -right-2 bottom-24 size-6 text-[#f59e0b]" />
            <Sparkle className="absolute -left-2 top-1/3 size-4 text-[#be123c]" />
            <Laurel className="w-full" />
            <div className="absolute inset-0 flex flex-col items-center justify-center pb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#b45309]">Top</p>
              <p className="display text-[5.5rem] leading-none md:text-8xl">
                <CountUp to={250} />
              </p>
            </div>
            {/* Ribbon */}
            <svg viewBox="0 0 240 50" aria-hidden className="absolute inset-x-0 bottom-0 mx-auto w-60">
              <polygon points="0,14 30,14 30,46 0,46 12,30" fill="#9f1239" />
              <polygon points="240,14 210,14 210,46 240,46 228,30" fill="#9f1239" />
              <polygon points="30,46 40,40 40,46" fill="#7f1d1d" />
              <polygon points="210,46 200,40 200,46" fill="#7f1d1d" />
              <rect x="22" y="4" width="196" height="36" rx="5" fill="#be123c" />
              <text x="120" y="27" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700" letterSpacing="3">
                HACKATHON 2026
              </text>
            </svg>
          </div>

          {/* Stat stickers */}
          <ul className="mx-auto grid w-full max-w-sm gap-4 lg:mx-0 lg:justify-self-end">
            <li className="-rotate-2 rounded-2xl bg-white p-5 shadow-[0_18px_36px_-22px_rgb(0_0_0/0.35)]">
              <p className="display text-4xl">{achievement.of}</p>
              <p className="mt-1 text-sm text-muted">participants across India</p>
            </li>
            <li className="rotate-1 rounded-2xl bg-[#be123c] p-5 text-white shadow-[0_18px_36px_-22px_rgb(190_18_60/0.6)]">
              <p className="display text-4xl">Top 2.5%</p>
              <p className="mt-1 text-sm text-white/80">of everyone who took part</p>
            </li>
            <li className="-rotate-1 rounded-2xl bg-[#161616] p-5 text-white shadow-[0_18px_36px_-22px_rgb(0_0_0/0.5)]">
              <p className="display text-4xl">Nationwide</p>
              <p className="mt-1 text-sm text-white/70">software & innovation hackathon</p>
            </li>
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

function Sticker({
  className,
  tape,
  delay,
  children,
}: {
  className: string;
  tape: string;
  delay: number;
  children: React.ReactNode;
}) {
  const span = className.includes("col-span-2");
  return (
    <li className={span ? "col-span-2" : undefined}>
      <Reveal delay={delay} className="h-full">
        <div
          className={`relative h-full rounded-2xl p-6 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)] transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] ${className.replace("col-span-2", "")}`}
        >
          <Tape className={tape} />
          {children}
        </div>
      </Reveal>
    </li>
  );
}
