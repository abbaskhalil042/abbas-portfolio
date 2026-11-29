# Abbas Khalil — Portfolio

Personal portfolio and engineering case studies. Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS, Framer Motion and Lenis. Tech logos come from Simple Icons (CC0).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static)
npm run lint     # ESLint 9 flat config (eslint.config.mjs)
```

## Structure

```
src/
  app/
    page.tsx                 Home: hero, about, work, capabilities, experience
    work/[slug]/page.tsx     Case studies (statically generated)
    opengraph-image.tsx      Generated social cards (also per case study)
    sitemap.ts, robots.ts    SEO routes
    template.tsx             Route-enter transition
  components/
    home/                    Home page sections
    work/                    Case-study pieces (pipeline diagram, schematic, cursor label)
    motion/                  Motion primitives (LineReveal, Reveal, WordScroll, ScreenFrame, Magnetic)
    Header, Contact, SmoothScroll, …
  lib/
    site.ts                  Profile, experience, education, capabilities, links
    projects.ts              Case-study content
  assets/                    Portrait, project screenshots, OG font (Instrument Serif, OFL)
public/abbas-khalil-resume.pdf
```

**Content lives in `src/lib/site.ts` and `src/lib/projects.ts`.** To add a project, add an entry to `projects`. Its page, sitemap entry and social card are generated automatically.

## Configuration

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) so canonical URLs, the sitemap and Open Graph images use the production domain. On Vercel the production URL is detected automatically.

## Design system

- **Theme:** warm paper background, ink-black type, one rose accent. Tokens are CSS variables in `globals.css`.
- **Type:** Bricolage Grotesque ExtraBold for display (with a rough-ink SVG filter on desktop), Inter Tight for text, Caveat for handwritten notes.
- **Hero:** studio portrait flanked by the name, floating tech-logo tiles with pointer parallax, hand-drawn scribbles that ink themselves in.
- **Illustration:** `components/ui/Doodles.tsx` (scribbles, arrows, underlines, circles, sparkles, tape); section doodles draw when scrolled into view (`InkObserver`).
- **Stack:** `lib/stack.ts` maps résumé skills to logos, rendered by `components/ui/TechIcon.tsx`.

## Verification builds

`NEXT_DIST_DIR=.next-verify npm run build` builds into a separate folder, so it never clashes with a running `npm run dev`.
