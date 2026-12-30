# Youth Policy Lab (YPL) website: project notes for Claude

Read this first. It sums up what has been built, the rules the project follows, and what is still left to do.

## What this is
The website for **Youth Policy Lab (YPL)**, a youth-led policy research initiative based in Gurugram, Haryana, India. It should look editorial and credible, like a think tank site.

- **Repo:** https://github.com/aak120/YPL (branch `main`; public, with no secrets in it)
- **Live:** https://ypl-one.vercel.app/ (Vercel project `ypl`, team `youth-policy-lab`; deploys automatically on every push to `main`. `ypl-h832` is an unused duplicate the owner may delete.)
- **Database and file storage:** Supabase. `supabase/schema.sql` has already been run on the owner's project.

## Hard rules (from the original brief; never break them)
- **Never invent content.** No made-up people, publications, statistics, events, partners, testimonials, logos or dates. Empty sections show an honest empty state ("in preparation"), never placeholders.
- **No dead buttons.** Every link and button must work.
- **Never claim a submission was saved when it wasn't.** If the database is missing, the form says so (HTTP 503 with a "notConfigured" error).
- **Applicant privacy (applicants may be minors).** Applications are never public. Only signed-in admins and reviewers can see them. Email notifications never include applicants' answers.
- **Never expose API keys.** All keys stay server-side, and no variable uses the `NEXT_PUBLIC_` prefix.
- **The admin area must stay secure:** role checks on every page and action, and `noindex`.
- **No AI-looking imagery.** The owner rejected the old abstract hero graphic. Keep visuals plain and editorial.
- Do not include personal details (email and so on) in commits or in requests to outside services.

## Stack
- Next.js 16 (App Router, Turbopack), React 19, TypeScript 5 (pinned; do not upgrade to TypeScript 7)
- `@supabase/supabase-js`, used only on the server with the service-role key. Row-level security (RLS) is on for every table, with no public policies.
- `@anthropic-ai/sdk` for the "Ask YPL" chatbot. It streams replies with model `claude-opus-5-5` by default (change it with `ANTHROPIC_MODEL`), `effort: low`, and server-side fallbacks.
- The CSS is hand-written in `app/globals.css`, with no Tailwind. Fonts: Newsreader (display), IBM Plex Sans, IBM Plex Mono.
- Scripts: `npm run dev`, `npm run build`, `npm run lint` (which runs `tsc --noEmit`). CI is in `.github/workflows/ci.yml` and runs lint and build.

## Design
- **Palette** (tokens at the top of `globals.css`): blue, gold and beige, chosen by the owner.
  - Navy: `--navy-900: #0d1f45`
  - Blue accent: `--teal: #1d4f9c`. The variable is still named "teal" for historical reasons.
  - Gold: `--gold: #b08a36`, plus `#e0c27f` for gold on dark backgrounds
  - Beige paper: `--paper: #f4ecdc`
- **Homepage hero:** a dark-blue card with a gold top border, showing the mission statement and three links (`HeroLattice` in `components/HeroLattice.tsx`). It replaced an abstract SVG.
- **Motion:** subtle `.reveal` fade-ins that respect reduced-motion settings.

## Structure
- `app/(site)/…`: the public pages, all sharing the header, footer and chat widget.
  - Pages: home, `about`, `research` (library with search, filters and sort synced to the URL) and `research/[slug]`, `gurgaon-briefs` and `gurgaon-briefs/[slug]`, `initiatives` and `initiatives/[slug]`, `team`, `get-involved` (plus `team-member`, `board`, `advisor`), `contact`, `privacy`, `disclaimer`, `search`.
- `app/admin/…`: the admin panel. It has its own layout and never shows the public header or footer.
- `app/api/chat`, `app/api/search`, `app/api/submit/[form]`
- `lib/`:
  - Content and config: `site.ts` (nav, focus areas, contact info and socials, still TODO), `org.ts` (mission, vision, principles), `pathways.ts`, `forms.ts` (form definitions and shared validation), `content.ts` (merges local JSON with Supabase; on a slug clash the Supabase row wins)
  - Security and services: `admin-auth.ts`, `rate-limit.ts`, `turnstile.ts`, `notify.ts` (Resend), `knowledge.ts` (the chatbot's knowledge base)
- `content/*.json`: all empty (`[]`). Templates are in `content/examples/`. Real content is added through `/admin`.
- `supabase/schema.sql`
  - Tables: publications, team_members, initiatives, applications, contact_messages, admin_users, rate_limit_hits
  - RPC function: `hit_rate_limit`
  - Storage bucket: `publications`
- `README.md` (full setup guide) and `docs/CONTENT.md`

## How key features work
- **Forms:** Team, Board and Advisor applications, plus Contact.
  - Validated on both the client and the server.
  - Spam protection: a honeypot field (`company_website`), a minimum fill time of 4s, a same-origin check, a rate limit of 5 per hour stored in Supabase, and optional Cloudflare Turnstile.
  - The team form asks for an age range. Under-18 applicants must tick a guardian-awareness checkbox.
- **Admin login:**
  - Owner: leave the email blank and use `ADMIN_PASSWORD`.
  - Other accounts live in `admin_users` with scrypt password hashes and one of three roles: admin, editor or reviewer.
  - Sessions use a signed httpOnly cookie that lasts 8 hours.
  - The owner has no reviewers yet.
- **Chatbot:** if `ANTHROPIC_API_KEY` is not set, it honestly says "awaiting configuration".

## Environment variables (set in Vercel; never commit them, never paste them in chat)
- Required:
  - `SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `ADMIN_PASSWORD`
  - `ADMIN_SESSION_SECRET` (at least 32 characters)
  - `SITE_URL`
- Optional:
  - Chatbot: `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`
  - Storage: `SUPABASE_STORAGE_BUCKET` (default `publications`)
  - Email notifications: `RESEND_API_KEY`, `NOTIFY_FROM`, `NOTIFY_EMAIL`, `NOTIFY_SEND_CONFIRMATION`
  - Turnstile spam check: `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`
  - Google Search Console: `GOOGLE_SITE_VERIFICATION` (the HTML-tag code; not secret)
  - Google Analytics 4: `GA_MEASUREMENT_ID` (e.g. `G-ABC123XYZ`; not secret). Loads on public pages only, never `/admin`; the privacy page shows an analytics section only when it is set.

## Status and next steps
Already done:
- The site is built and pushed.
- Supabase schema has been run.
- First Vercel deploy is live.
- Palette and hero updated.
- Vercel project `ypl` has all required settings (including `ADMIN_PASSWORD`) and `GOOGLE_SITE_VERIFICATION`.
- Google Search Console: `https://ypl-one.vercel.app` verified as a URL-prefix property.
- Google Analytics 4 is on (`GA_MEASUREMENT_ID` set on `ypl`).

Next, for the owner:
1. Submit `sitemap.xml` in Search Console (Sitemaps).
2. Test: submit a team application, sign in at `/admin` (blank email + `ADMIN_PASSWORD`), check the application appears, then delete it.
3. Optional:
   - Add `ANTHROPIC_API_KEY` to turn on the chatbot.
   - Fill in the real contact email and social links in `lib/site.ts`.
   - Set up Resend (email notifications) and Turnstile (spam check).
   - Connect a custom domain.
   - Add real publications, team and events through `/admin`.

## Working notes
- The owner is not technical, so give plain step-by-step instructions.
- After changes, run `npm run lint` and `npm run build`. Check visually with Playwright (Chromium is preinstalled).
- Commit and push to `main`; Vercel redeploys on its own.
