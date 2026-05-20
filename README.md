# Dynamic CV / Portfolio

A polished, responsive portfolio site built with **Next.js**, **Tailwind CSS**, **Shadcn/ui**, and **Supabase**. All content is managed directly in the Supabase dashboard — no admin UI required.

## Tech stack

- Next.js 16 (App Router, React 19)
- Tailwind CSS v4 + Shadcn/ui
- Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
- Lucide React icons
- ISR with 60s revalidation

## Getting started

### 1. Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run:
   - [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) — tables + RLS
   - [`supabase/seed.sql`](supabase/seed.sql) — optional sample data (edit placeholders first)
3. Copy your **Project URL** and **anon public key** from **Settings → API**.

### 2. Environment variables

```bash
cp .env.example .env.local
```

Fill in:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Managing content

Edit rows in the Supabase **Table Editor**:

| Table | Purpose |
|-------|---------|
| `profile` | Name, title, bio, avatar, social links, resume URL (keep one row) |
| `experience` | Work history; `description` is a text array of bullet points |
| `projects` | Portfolio projects with `tags` array and `featured` flag |
| `skills` | Skills grouped by `category`; optional `proficiency_level` (0–100) |
| `contact_messages` | Incoming form submissions (read-only in dashboard) |

Changes appear on the site within **60 seconds** (ISR revalidation).

### Contact form email notifications

To receive new messages in your inbox (Gmail, etc.) via **Database Webhook → Edge Function → Resend**, follow **[`supabase/CONTACT_EMAIL_SETUP.md`](supabase/CONTACT_EMAIL_SETUP.md)**.

## Row Level Security

- **profile**, **experience**, **projects**, **skills**: public `SELECT` only
- **contact_messages**: public `INSERT` only (no public read)
- No write policies on portfolio tables — content is edited via Supabase dashboard (service role / dashboard UI)

## Images

Store image URLs in `avatar_url` and `image_url` columns. Supported sources:

- Supabase Storage (public bucket URLs under `*.supabase.co`)
- External CDNs (add hostnames to `next.config.ts` → `images.remotePatterns`)

## Project structure

```
src/
├── app/              # Pages, loading, error, contact action
├── components/
│   ├── sections/     # Hero, Experience, Projects, Skills, Contact
│   └── ui/           # Shadcn components
└── lib/
    ├── data/         # Server-side portfolio fetchers
    ├── supabase/     # Server & browser clients
    └── types/        # Database types
supabase/
├── migrations/       # Schema DDL
├── functions/        # Edge Functions (contact email)
├── CONTACT_EMAIL_SETUP.md
└── seed.sql          # Sample data
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
