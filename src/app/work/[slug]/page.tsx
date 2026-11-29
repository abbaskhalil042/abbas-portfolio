import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { siGithub } from "simple-icons";
import { Contact } from "@/components/Contact";
import { Reveal } from "@/components/motion/Reveal";
import { EditorSchematic } from "@/components/work/EditorSchematic";
import { Pipeline } from "@/components/work/Pipeline";
import { cn } from "@/lib/cn";
import { getNextProject, getProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.name}: ${p.kind} case study`;
  return {
    title,
    description: p.summary,
    keywords: [p.name, p.kind, ...p.stack, site.name, "case study"],
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: "article", url: `/work/${p.slug}`, title, description: p.summary },
    twitter: { card: "summary_large_image", title, description: p.summary },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = getNextProject(p.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: p.name,
        description: p.summary,
        codeRepository: p.links.code,
        programmingLanguage: p.stack,
        dateCreated: p.year,
        author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
        ...(p.links.live ? { url: p.links.live } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/#projects` },
          { "@type": "ListItem", position: 3, name: p.name, item: `${site.url}/work/${p.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        {/* ── Header ── */}
        <section className="relative overflow-hidden pb-14 pt-24 md:pt-32">
          <div className="container">
            <Link
              href="/#projects"
              className="link-more text-[15px]"
            >
              <ArrowLeft className="size-4" aria-hidden /> All projects
            </Link>

            <div className="rise mt-10 max-w-4xl">
              <p className="eyebrow text-gradient inline-block">
                {p.kind} · {p.timeline}
              </p>
              <h1 className="display mt-3 text-6xl md:text-9xl">{p.name}</h1>
              <p className="mt-6 text-pretty text-xl text-muted md:text-2xl">{p.summary}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {p.links.live && (
                  <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="btn-primary px-5 py-2.5">
                    <ExternalLink className="size-4" aria-hidden /> Live site
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                <a href={p.links.code} target="_blank" rel="noopener noreferrer" className="btn-ghost px-5 py-2.5">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden><path d={siGithub.path} /></svg> Source code
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>

            {/* Meta */}
            <dl className="rise mt-12 grid gap-4 sm:grid-cols-3" style={{ animationDelay: "0.1s" }}>
              <div className="card p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Role</dt>
                <dd className="mt-1.5 text-sm font-medium">{p.role}</dd>
              </div>
              <div className="card p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Timeline</dt>
                <dd className="mt-1.5 text-sm font-medium">{p.timeline}</dd>
              </div>
              <div className="card p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Stack</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ── Cover ── */}
        <div className="container">
          <div className="card overflow-hidden p-2 md:p-3">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-subtle">
              {p.cover ? (
                <Image
                  src={p.cover}
                  alt={p.coverAlt ?? ""}
                  fill
                  priority
                  placeholder="blur"
                  sizes="(min-width: 1200px) 1150px, 95vw"
                  className="object-cover object-top"
                />
              ) : (
                <EditorSchematic />
              )}
            </div>
          </div>
        </div>

        {/* ── Story ── */}
        <div className="container mt-20 max-w-3xl space-y-16 md:mt-28">
          <Chapter title="The problem">
            {p.problem.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </Chapter>

          <Chapter title="What I built">
            <ul className="space-y-3">
              {p.built.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Chapter>
        </div>

        <section className="container mt-20 md:mt-28" aria-labelledby="how">
          <Reveal className="card p-6 md:p-10">
            <p className="eyebrow">How it works</p>
            <h2 id="how" className="mt-2 display text-3xl md:text-5xl">
              {p.pipelineTitle}
            </h2>
            <Pipeline steps={p.pipeline} className="mt-10" />
          </Reveal>
        </section>

        <section className="container mt-20 md:mt-28" aria-labelledby="decisions">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Engineering decisions</p>
            <h2 id="decisions" className="mt-2 display text-3xl md:text-5xl">
              Challenges &amp; trade-offs
            </h2>
          </Reveal>
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {p.decisions.map((d, i) => (
              <li key={d.title}>
                <Reveal delay={(i % 2) * 0.06} className="card h-full p-6">
                  <span className="grid size-8 place-items-center rounded-lg bg-accent-soft font-mono text-sm font-medium text-accent">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold tracking-tight">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {p.shots.length > 0 && (
          <section className="container mt-20 md:mt-28" aria-labelledby="screens">
            <Reveal>
              <p className="eyebrow">Screens</p>
              <h2 id="screens" className="mt-2 display text-3xl md:text-5xl">
                A closer look
              </h2>
            </Reveal>
            <div className="mt-8 grid items-start gap-5 md:grid-cols-12">
              {p.shots.map((s) => (
                <figure key={s.caption} className={s.frame === "mobile" ? "md:col-span-4" : "md:col-span-8"}>
                  <Reveal className="card overflow-hidden p-2">
                    <div className={cn("overflow-hidden rounded-xl border border-border bg-subtle", s.frame === "mobile" && "mx-auto max-w-[18rem]")}>
                      <Image
                        src={s.src}
                        alt={s.alt}
                        placeholder="blur"
                        sizes={s.frame === "mobile" ? "(min-width: 768px) 30vw, 80vw" : "(min-width: 768px) 65vw, 95vw"}
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="px-2 pb-1 pt-3 text-sm text-muted">{s.caption}</figcaption>
                  </Reveal>
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="container mt-20 max-w-3xl md:mt-28">
          <Chapter title="Outcome">
            {p.outcome.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </Chapter>
        </div>

        {/* ── Next ── */}
        <section className="container py-20 md:py-28" aria-label="Next project">
          <Link
            href={`/work/${next.slug}`}
            className="card group flex items-center justify-between gap-6 p-6 transition-all duration-300 hover:-translate-y-1 md:p-8"
          >
            <span>
              <span className="eyebrow">Next project</span>
              <span className="mt-2 block display text-3xl md:text-5xl">{next.name}</span>
              <span className="mt-1 block text-muted">{next.kind}</span>
            </span>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-accent-fg transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="size-5" aria-hidden />
            </span>
          </Link>
        </section>
      </main>
      <Contact />
    </>
  );
}

function Chapter({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <h2 className="display text-3xl md:text-5xl">{title}</h2>
      <div className="mt-5 space-y-4 text-pretty text-lg leading-relaxed text-muted">{children}</div>
    </Reveal>
  );
}
