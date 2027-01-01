# KargoClub — Smoke Test Landing Page

**kargo club — RIDE • CARRY • ENJOY**

Mobile-first Dutch landing page that tests demand for the KargoClub universal LED kit for cargo bikes. Every "Reserveer nu" click is logged and opens a "Je bent er vroeg bij!" modal that collects email addresses for the waitlist (with the `KARGOCLUB20` early-bird code). Nothing is sold or charged.

Stack: Next.js (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons. No other runtime dependencies (Supabase is called over its REST API).

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
# dashboard: set ADMIN_STATS_KEY in .env.local, then open http://localhost:3000/admin-stats?key=<your key>
```

Production build check:

```bash
npm run build && npm start
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel login
vercel            # first time: creates the project, gives a preview URL
vercel --prod     # production deploy
```

Or import the GitHub repo at <https://vercel.com/new>: no settings needed, Next.js is detected automatically.

## Smoke test tracking

`POST /api/waitlist` with JSON `{ event, email?, bundle?, bikeBrand?, source? }` logs one of:

| Event | When |
| --- | --- |
| `page_view` | Every page load (nothing is stored on the visitor's device) |
| `order_intent_click` | Any reserve button (navbar, hero, product offer, "wat komt er in de doos", mobile sticky bar), with `source` = which button |
| `waitlist_signup` | Email submitted in the modal, with the chosen set and optional bike brand |

### Where the data goes

1. **Local JSON file** `data/smoke-test-leads.json`: used when running locally (`npm run dev` / `npm start`). The file is git-ignored because it holds email addresses.
2. **Supabase** (when `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set): every event is also inserted into the `smoke_test_events` table, and the dashboard reads from Supabase.

> ⚠️ **On Vercel, use Supabase.** Vercel's filesystem is read-only at runtime, so the JSON file cannot be written there. The API skips the file on Vercel and without Supabase **nothing is saved**: visitors who sign up then get an error message instead of a confirmation. The dashboard shows a warning when this is the case.

### Supabase setup (5 minutes)

1. Create a project at <https://supabase.com>.
2. Open **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql).
3. Copy **Project URL** and the **service_role** key (Project Settings → API).
4. Add them as environment variables, locally in `.env.local` (see `.env.example`) and on Vercel:

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel --prod
```

The service role key is only used server-side (API route and dashboard); it is never sent to the browser.

## Admin dashboard

`/admin-stats?key=<ADMIN_STATS_KEY>` (any other key returns 404, and the page is `noindex`). It shows page views, "Reserveer nu" clicks, click-to-order conversion, waitlist signups, breakdowns per button / chosen set / bike brand, and the table of collected emails.

There is no default key: until you set `ADMIN_STATS_KEY` (locally in `.env.local`, in production on Vercel) the dashboard always returns 404. Pick a long random value, e.g. `openssl rand -hex 24`, and never commit it.

## Product, price and privacy page

Two light kits (`LIGHTS`: warm white or colour) and one paid extra (`ORGANIZER`). Names and prices live in `src/lib/catalog.ts`; every button shows the total of the current choice.

The privacy page is `src/app/privacy/page.tsx`. Fill in the company details in `COMPANY`, and the mailbox in `CONTACT_EMAIL` (`src/lib/catalog.ts`), before going live.

## Images

Photos are resized and converted to AVIF/WebP per device by `next/image`.


See [`public/images/README.md`](public/images/README.md) for which files to drop in. Missing photos show a neat placeholder.

## Project layout

```
src/app/page.tsx               landing page
src/app/api/waitlist/route.ts  event logging API
src/app/admin-stats/page.tsx   hidden dashboard
src/app/icon.svg               "k" + light-rays favicon
src/components/                sections, Logo (SVG wordmark + badge), checkout modal
src/lib/store.ts               JSON file + Supabase storage
supabase/schema.sql            table for production
```
