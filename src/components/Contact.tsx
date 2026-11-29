"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { allTech } from "@/lib/stack";
import { nav, site, socials } from "@/lib/site";
import { Reveal } from "./motion/Reveal";
import { NavLink } from "./NavLink";
import { Scribble, Sparkle } from "./ui/Doodles";
import { SocialIcons } from "./ui/SocialIcons";
import { TechIcon } from "./ui/TechIcon";

/** Dark contact block + footer with a giant wordmark. */
export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer id="contact" aria-labelledby="contact-title" data-ink className="relative overflow-hidden bg-[#161616] text-[#f6f3ef]">
      <Scribble variant={1} className="pointer-events-none absolute inset-x-0 top-0 h-full w-full text-white/[0.07]" />

      <div className="container relative pb-10 pt-24 md:pt-36">
        <Reveal>
          <div className="flex items-center gap-3">
            {[allTech[0], allTech[1], allTech[9]].map((t) => (
              <TechIcon key={t.name} icon={t.icon} className="w-11" />
            ))}
            <Sparkle className="ml-1 size-7 text-accent" />
          </div>
          <h2 id="contact-title" className="display mt-8 max-w-5xl text-6xl uppercase md:text-[8.5rem]">
            Let’s build something!
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/70 md:text-xl">
            Have a role, a project or a question about something I’ve built? My inbox is open.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={`mailto:${site.email}`} className="btn bg-[#f6f3ef] px-6 py-3 text-[#161616] hover:-translate-y-0.5 hover:bg-accent hover:text-white">
              Email me
            </a>
            <button type="button" onClick={copy} className="btn border border-white/30 px-6 py-3 hover:-translate-y-0.5 hover:border-white">
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
            <a href={site.resume} download className="btn border border-white/30 px-6 py-3 hover:-translate-y-0.5 hover:border-white">
              Download résumé
            </a>
          </div>
          <p className="mt-8 break-all text-white/70">{site.email}</p>
        </Reveal>

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-12 sm:grid-cols-3 md:mt-24">
          <div>
            <p className="text-2xl font-medium tracking-tight">Website</p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {nav.map((n) => (
                <li key={n.href}>
                  <NavLink href={n.href} className="hover:text-white">
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-2xl font-medium tracking-tight">Socials</p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                    {s.label} <ArrowUpRight className="size-3" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-2xl font-medium tracking-tight">Based in</p>
            <p className="mt-4 text-sm text-white/70">{site.location}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-8 md:mt-20">
          <p aria-hidden className="display select-none text-[22vw] leading-[0.82] text-[#f6f3ef] md:text-[15vw] md:[filter:url(#rough)]">
            Abbas
            <br />
            Khalil<span className="text-accent">.</span>
          </p>
          <div className="pb-4">
            <p className="mb-4 font-hand text-2xl text-white/70">say hi on</p>
            <SocialIcons tone="dark" />
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <NavLink href="/#top" className="hover:text-white">
            Back to top ↑
          </NavLink>
        </div>
      </div>
    </footer>
  );
}
