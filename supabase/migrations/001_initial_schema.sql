-- Extensions
create extension if not exists "pgcrypto";

-- 1. Profile (singleton row recommended)
create table public.profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  bio text not null,
  avatar_url text,
  email text not null,
  github_url text,
  linkedin_url text,
  location text,
  resume_download_url text,
  updated_at timestamptz not null default now()
);

-- 2. Experience
create table public.experience (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text not null,
  location text,
  start_date date not null,
  end_date date,
  description text[] not null default '{}',
  order_index int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Projects
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  image_url text,
  live_url text,
  github_url text,
  tags text[] not null default '{}',
  order_index int not null default 0,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Skills
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  proficiency_level int check (proficiency_level between 0 and 100),
  order_index int not null default 0
);

-- 5. Contact messages
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index experience_order_idx on public.experience (order_index desc, start_date desc);
create index projects_order_idx on public.projects (order_index desc);
create index skills_category_idx on public.skills (category, order_index);

alter table public.profile enable row level security;
alter table public.experience enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.contact_messages enable row level security;

create policy "Public read profile" on public.profile for select using (true);
create policy "Public read experience" on public.experience for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read skills" on public.skills for select using (true);

create policy "Anyone can submit contact" on public.contact_messages
  for insert with check (true);
