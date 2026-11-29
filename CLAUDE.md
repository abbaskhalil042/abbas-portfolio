# Abbas Khalil portfolio: project memory

Short context for future sessions. Read this before changing anything.

## Stack
Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind 3 · Framer Motion · Lenis · Simple Icons v13.
`npm run dev` · `npm run build` · `npm run lint` (ESLint 9 flat config, `eslint.config.mjs`).
Verification builds: `NEXT_DIST_DIR=.next-build npm run build` so they never touch the owner's `.next`.

## Approved design (refine it, do not redesign)
After many rejected directions, the owner approved this look:
- Warm paper `#F6F3EF`, ink `#161616`, one rose accent (`--accent`, rose-700). Light only, no dark mode.
- Swiss layout inspired by patricktischendorf.de: `( label )` rows with hairlines, outlined numerals, huge light headlines mixed with heavy display words.
- Fonts: Bricolage Grotesque ExtraBold (display, rough-ink SVG filter `#rough` on desktop), Inter Tight (text), Caveat (handwritten notes).
- Hero: studio portrait (`src/assets/portrait-studio.jpg`) between "Abbas" and "Khalil", pink glow, scribbles, floating tech-logo tiles with pointer parallax.
- Lots of hand-drawn illustration (`components/ui/Doodles.tsx`, `Laurel.tsx`); section doodles draw on scroll via `data-ink` + `InkObserver`.
- Skills: desktop = mechanical keyboard (`components/ui/Keyboard.tsx`, typing presses keys); phones = colourful sticky area cards that stack as you scroll (`MobileStack` in `Skills.tsx`). Rejected on phones: swipe-row keyboard, phone home-screen mockup.
- Projects: desktop = Swiss list with cursor-following preview; phones = colourful sticky cards that stack as you scroll (`MobileCards` in `Projects.tsx`).
- Experience on phones: role cards with a coloured header and a "Show N more" toggle (`MobileRoles` in `Experience.tsx`). The owner liked the stacking project cards, so reuse that card language on phones.
- Phones get their own layouts where the desktop design doesn't translate; don't just shrink desktop.

## Owner's rules (they have asked for each of these)
- No em dashes (—) anywhere in visible copy. Use commas, colons or full stops; date ranges as `2024 - 2026`.
- Navbar has NO background, blur or shadow. Items are self-contained pills; they invert to light over the dark footer.
- Hero must not be blurry (no blurred tiles).
- Achievement (Top 250 of 10,000+, Build What Moves India 2026) shows in the navbar pill and in About.
- Mobile matters: check every change at 390px and 360px with screenshots before reporting done.
- Never invent facts, metrics, links or availability. Source from the résumé or the public GitHub repos; ask if unsure.
- Do not commit or push unless asked.

## Where things live
- Content: `src/lib/site.ts` (profile, experience, education, achievement), `src/lib/projects.ts` (case studies), `src/lib/stack.ts` (skills and logos).
- Simple Icons stays on v13: v16 dropped OpenAI, AWS and LinkedIn. Groq has no icon, so it uses a text mark.
- SEO: metadata + JSON-LD graph in `src/app/layout.tsx`, per-project in `src/app/work/[slug]/page.tsx`, plus `sitemap.ts`, `robots.ts`, `manifest.ts`, OG images.

## Open items
- `NEXT_PUBLIC_SITE_URL` is not set yet (production domain unknown); canonical URLs and the sitemap depend on it.
- Coddy's old demo is offline, so only its GitHub link is shown.
- The Briefly screenshot shows the app's own test account ("Hello, ritik").
