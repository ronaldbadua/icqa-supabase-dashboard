# ICQA Supabase Dashboard

Full-stack Next.js app: **modern dashboard UI**, **Supabase Auth**, **PostgreSQL** (via Supabase), **API routes**, and **Vercel-ready** deployment.

## Stack

- **Frontend:** Next.js 15 (App Router), React, Tailwind CSS  
- **Backend:** Next.js Route Handlers (`/api/*`), Server Actions  
- **Auth & DB:** Supabase (Auth + Postgres + RLS)

## Local setup

1. Create a project at [supabase.com](https://supabase.com) (free tier is fine).

2. In Supabase → **SQL Editor**, run the contents of `supabase/schema.sql` (creates `tasks` table + RLS).

3. In Supabase → **Authentication → URL configuration**, add:

   - **Site URL:** `http://localhost:3000` (local) and later your production URL  
   - **Redirect URLs:** `http://localhost:3000/auth/callback` and `https://YOUR-VERCEL-APP.vercel.app/auth/callback`

4. Copy environment variables:

   ```bash
   cp .env.example .env.local
   ```

   Fill in **Project URL** and **anon public** key from Supabase → **Project Settings → API**.

5. Install and run:

   ```bash
   npm install
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000), sign up at `/signup`, then use the dashboard.

### API

| Method | Path           | Auth     | Description        |
|--------|----------------|----------|--------------------|
| GET    | `/api/health`  | No       | Liveness JSON      |
| GET    | `/api/tasks`   | Session  | List current user’s tasks |
| POST   | `/api/tasks`   | Session  | Body: `{ "title": "..." }` |

Calls to `/api/tasks` use the same browser session as the dashboard (cookies).

## Deploy (Vercel) — permanent public URL

I cannot deploy from this environment or attach your Vercel account. You get a stable URL when **you** deploy:

1. Push this folder to GitHub (or use Vercel CLI).

2. [Import the repo in Vercel](https://vercel.com/new) — framework preset **Next.js**.

3. In Vercel → **Settings → Environment Variables**, add:

   - `NEXT_PUBLIC_SUPABASE_URL`  
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`  

   (Same values as `.env.local`.)

4. Redeploy. Your app will be at:

   `https://<your-project-name>.vercel.app`

   Custom domains can be added in Vercel → **Domains**.

5. Update Supabase **Site URL** and **Redirect URLs** to include your `https://....vercel.app` and `/auth/callback`.

## Credentials

Do **not** commit real keys. If you want help wiring env vars or RLS, share **non-secret** details (e.g. whether email confirmation is on) or paste **redacted** URLs — keep the **service role** key private and server-only (this app does not use it in the browser).

## Project layout

```
src/
  app/
    api/health/          # Public health check
    api/tasks/          # Authenticated tasks CRUD (GET/POST)
    auth/callback/      # OAuth / magic-link code exchange
    dashboard/          # Protected UI + server actions
    login/, signup/
  lib/
    env.ts              # Checks Supabase env is present
    supabase/           # Browser + server + middleware clients
  middleware.ts         # Session refresh + route guards
supabase/schema.sql     # Run in Supabase SQL editor
```
