# Wedding Disposable Camera — Phase 1

Starter project for the Nisa & Habib wedding guest-camera application.

## Included in Phase 1

- Next.js App Router + TypeScript + Tailwind CSS.
- Premium responsive wedding event landing page.
- Supabase event lookup.
- One shared QR code per event.
- Copy event URL and download QR as SVG.
- Initial database schema and example event seed.
- Placeholder routes for camera and gallery (these are intentionally not functional yet; they are Phase 2 and Phase 3).

## Requirements

- Node.js 20.9 or newer.
- A Supabase project.
- npm.

## 1. Install dependencies

```bash
npm install
```

## 2. Configure Supabase

Create a project at https://supabase.com.

In Supabase, open **SQL Editor**, create a new query, paste the contents of:

`supabase/migrations/001_initial_schema.sql`

Then run it.

This creates the `events`, `guest_sessions`, and `photos` tables and inserts the sample event:

- Slug: `nisa-habib`
- Couple: Nisa & Habib
- Date: 25 December 2026
- Limit: 24 photos per guest session

## 3. Configure environment variables

Copy `.env.example` to `.env.local`.

Fill in the values from **Supabase → Project Settings → API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
NEXT_PUBLIC_DEFAULT_EVENT_SLUG=nisa-habib
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Only the Supabase anon/publishable key belongs in this public environment. Never put the Supabase service-role key in a `NEXT_PUBLIC_` variable or browser code.

## 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000/event/nisa-habib.

The root URL http://localhost:3000 redirects to the configured default event.

## 5. QR code

The event landing page generates one QR code for the event URL. The same QR code can be printed for all guests. QR code is downloadable as SVG.

For a printed QR code after deployment, set `NEXT_PUBLIC_SITE_URL` to the public production URL before building/deploying.

## 6. Deploy to Vercel

1. Push the project to a GitHub repository.
2. Import the repository in https://vercel.com.
3. Add the same environment variables in Vercel Project Settings → Environment Variables.
4. Set `NEXT_PUBLIC_SITE_URL` to the deployed URL.
5. Deploy.

## Important implementation boundary

Phase 1 delivers the landing page, event lookup, and shared QR generation. The camera route and gallery route are placeholders. Do not use this version at a live event yet.

Phase 2 must implement persistent per-browser guest sessions, camera capture, server-validated 24-photo quotas, and secure uploads. Phase 3 must implement the shared gallery and authenticated admin dashboard. Public users must not receive direct write access to guest session or photo tables.
