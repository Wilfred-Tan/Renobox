# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ Next.js 16 — read the local docs first

The app uses **Next.js 16.2.10**, which has breaking changes from older/training-data conventions. Before writing any Next.js code (routing, `params`/`searchParams`, metadata, fonts, images, route handlers), read the relevant guide under `node_modules/next/dist/docs/`. This is also enforced by `AGENTS.md`. Notable gotchas already hit: `params` is a `Promise` in dynamic pages/`generateMetadata`; set `data-scroll-behavior="smooth"` on `<html>` when using CSS smooth scroll.

## Project location

The Next.js app lives at the **repo root** — `package.json`, `src/`, `public/`, etc. are all here directly (this used to be nested under a `website/` subfolder; it was flattened so hosting platforms that expect `package.json` at the repo root, e.g. GoDaddy Node.js Hosting, can deploy it without extra config). Sibling folders (`Website Samples/`, `Project Photos/`, `Company Logo/`, `Project Logos/`, `Company Project List/`) hold design-reference images and internal business data only — not code.

## Commands

```bash
npm run dev            # Turbopack dev server on :3000
npm run build          # production build via webpack (see Deployment below) — verifies generateStaticParams
npm run lint           # eslint (flat config, eslint-config-next)
npx tsc --noEmit       # type-check (no dedicated script)
```

The dev server is also wired into `.claude/launch.json` (`npm run dev`, port 3000) for the preview tools. There is **no test suite**. Treat `npm run build` + `npx tsc --noEmit` + `npm run lint` as the pre-delivery gate — the build catches App Router / static-generation errors that dev mode does not.

## Architecture

Marketing site for a Singapore renovation firm serving two audiences (commercial/F&B fit-outs and residential). Design direction (premium dark-editorial, warm charcoal + gold) was generated via the `ui-ux-pro-max` skill. App Router — all pages statically rendered except the dynamic `src/app/api/enquiry/route.ts` POST route handler.

**Styling — Tailwind CSS v4, CSS-first (no `tailwind.config.js`).** The entire theme is defined in `src/app/globals.css` via `@theme inline`. Design tokens are plain CSS variables promoted to Tailwind utilities:
- Colors are **semantic, not literal**: `ink` / `ink-soft` / `ink-elevated` (dark surfaces), `paper` / `paper-dim` (light surfaces), `muted`, `gold` / `gold-bright` / `gold-deep` (accent). Use them as utilities (`bg-ink`, `text-paper`, `text-gold-deep`, `border-ink/10`). Do not introduce raw hex in components.
- Fonts: `font-heading` (Bricolage Grotesque) and `font-body` (Inter), loaded via `next/font` in `src/app/layout.tsx` and exposed as `--font-bricolage` / `--font-inter`.
- Reduced-motion is globally honored in `globals.css`; the `animate-fade-up` keyframe is the standard entrance animation.

**Component tiers** under `src/components/`:
- `ui/` — primitives (`Button`, `Container`, `SectionHeading`, `Badge`, `PlaceholderImage`, `StatCounter`, `RevealOnScroll`, `CornerFrame`).
- `cards/`, `sections/`, `layout/`, `forms/` — composed from primitives.
- `Button` is polymorphic: pass `href` → renders `next/link`, otherwise a `<button>`; variants `primary | secondary | on-dark | ghost`. `cn()` (`src/lib/utils.ts`, clsx + tailwind-merge) is the class-merging helper. Path alias `@/*` → `src/*`.
- Client components are the exception, used only where an effect is required (`Nav`, `RevealOnScroll`, `StatCounter`, `TestimonialCarousel`, `PortfolioGrid`, `QuoteForm`, `ClientLogoMarquee` — drag/swipe-scrollable logo rows driven by `requestAnimationFrame`); scroll/reveal/count-up all use `IntersectionObserver`. Everything else is a Server Component.

**Content lives in `src/lib/data/`, not in pages** — `site.ts` (brand, contact, stats, `whatsappHref`, `siteUrl`), `projects.ts` (portfolio + `getProjectBySlug`, drives `/portfolio/[slug]` via `generateStaticParams`), `testimonials.ts`, `nav.ts`. Pages/components import from here so copy changes happen in one place. `sitemap.ts` and `robots.ts` also read from this data.

## Deployment

**Live at [renobox.sg](https://www.renobox.sg).** Hosted on **GoDaddy Node.js Hosting** (currently beta), connected via GitHub import — GitHub repo is [Wilfred-Tan/Renobox](https://github.com/Wilfred-Tan/Renobox) (`main` branch; `gh` CLI is authenticated locally and wired into git, so `git push` just works).

⚠️ **`npm run build` must keep the `--webpack` flag.** GoDaddy's build container blocks the port bind that Turbopack's `@tailwindcss/postcss` worker needs, failing with `TurbopackInternalError: ... Permission denied (os error 13)`. Do not remove `--webpack` from the `build` script without re-testing a deploy. `npm run dev` is unaffected and still uses Turbopack.

The app was moved from a nested `website/` subfolder to the repo root (see git history around commit `695db87`) specifically because GoDaddy's GitHub import expects `package.json` at the repo root and has no subfolder/monorepo option.

## ⚠️ Remaining placeholder content

Most of `src/lib/data/site.ts` is now real (brand name, phone, WhatsApp, address, UEN, stats) — it is **not** the original starter-template placeholder anymore. What's still outstanding:

- `site.socials` (Instagram/Facebook/LinkedIn) are still generic placeholder URLs — swap in real profile links when available.
- `site.certifications`: BCA Registered Contractor is confirmed; CaseTrust was removed because it isn't held. Don't add accreditations, licensing claims, or SFA/URA/fire-safety wording unless the owner confirms them.
- The `QuoteForm` (`src/components/forms/QuoteForm.tsx`) now sends real enquiries through `src/app/api/enquiry/route.ts` via Resend, to `william@renobox.com.sg` (BCC `wilfredtanwy@gmail.com`). Requires `RESEND_API_KEY` (and, once the `renobox.sg` sending domain is verified in Resend, `RESEND_FROM_ADDRESS`) set in the environment — see `.env.example`. The `ReviewForm` (`src/components/forms/ReviewForm.tsx`) still only simulates success and has the same gap.

## Content rules (owner decisions — keep these)

- **Positioning:** main contractor for brands first (F&B, retail, corporate offices), executing clients' own or their designers' drawings. Residential stays secondary; design support is a smaller option. Refurbishments and counter/furniture fabrication (own factory) are confirmed capabilities.
- **Never name Starbucks** — it appears as "International coffee chain" (its locations are fine). Corporate office clients are described generically, never named.
- **No claims:** no warranty periods, capacity figures, or turnaround times ("it's case by case"). No licensing mentions anywhere. Keep "BCA Registered Contractor", HDB permit applications and MCST approvals.
- **Phones:** call buttons (nav + homepage CTA) use the office landline `site.landlinePhone*` (+65 6789 7338); WhatsApp uses the mobile (+65 9679 1538); the footer shows both, labelled.
- **Photos:** no people (including reflections/customers/staff) and nothing messy (boxes, mops, tools, promo stands). Light cropping is fine. Prefer wide views that show the space over abstract close-ups. Keep galleries even (see below).
- **Nothing goes live without the owner's explicit OK.** Work on a branch; `main` is what GoDaddy deploys.

## Adding or changing project photos

1. Originals go in `Project Photos/<category>/<brand>/<YYYY MM - Brand @ Location>/`. Logos' originals go in `Project Logos/`.
2. Web copies go in `public/images/portfolio/<slug>/` — max 2000px long edge, JPEG q85 progressive. The first image in `projects.ts` `images[]` is the cover.
3. **Replacing a file at the same path serves the stale version** (next/image cache) — give replacements a new filename instead.
4. Run `python scripts/gen-image-sizes.py` after any photo change. It regenerates `src/lib/data/image-sizes.ts`; the gallery uses it to give landscape photos a full-width tile and pair portraits two to a row. Arrange so the portraits come out even (no empty cell).
5. Homepage picks are hand-curated in `src/app/page.tsx`: `featuredSlugs` (6 projects) and `commercialShowcase` / `officeShowcase` (slideshow photos).
6. Brand logos: `src/lib/data/clients.ts` (logo strip on home + About) and `src/lib/data/brands.ts` (Main Contractor table — multi-location brands only). Logo tiles are light with `mix-blend-multiply`, so logos should be dark-on-white (convert white-on-colour logos). Single-outlet brands go in `src/lib/data/trackRecord.ts`.

## Previewing on the owner's Windows PC

The owner previews in PowerShell from `C:\Users\wilfr\Desktop\Claude Code` (`npm.ps1` is blocked — always use `npm.cmd`): `git pull`, `Remove-Item -Recurse -Force .next`, `npm.cmd run build`, `npm.cmd start`, then http://localhost:3000. Common snags: a new PowerShell window starts in `C:\Users\wilfr` (cd first); `EADDRINUSE` means an old server is still running (Ctrl+C it); an unstyled page means a stale `.next` (delete and rebuild); `git pull` aborts if an untracked local file is in the way. The quote form on a local preview sends **real** emails via Resend — don't submit test enquiries. Never print or share the `RESEND_API_KEY` from `.env.local`.

## Open items

- Social links are placeholders; `ReviewForm` has no backend; GA4 not set up; the Resend API key should be rotated.
- KFC Ang Mo Kio's 2nd gallery photo has a seated diner — swap for an edited version (object-erase) if the owner supplies one.
- Pizza Hut Downtown East has only 2 usable photos; most originals are mid-construction.
