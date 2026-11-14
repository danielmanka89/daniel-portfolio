-- Portfolio content tables. Run in the Supabase dashboard (SQL Editor) or with `supabase db push`.
-- Visitors can READ everything without logging in; nobody can write from the app.
-- Add/edit rows in the Supabase dashboard (Table Editor), which uses your admin access.

create table if not exists public.demos (
  id          bigint generated always as identity primary key,
  title       text   not null,
  audio_url   text,
  sort_order  int    not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists public.projects (
  id          bigint generated always as identity primary key,
  title       text   not null,
  description text,
  url         text,
  sort_order  int    not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists public.skills (
  id          bigint generated always as identity primary key,
  name        text   not null,
  category    text,
  sort_order  int    not null default 0,
  created_at  timestamptz not null default now()
);

-- Row Level Security: on, with a read-only policy for everyone (anon + signed-in).
alter table public.demos    enable row level security;
alter table public.projects enable row level security;
alter table public.skills   enable row level security;

drop policy if exists "Public read demos"    on public.demos;
drop policy if exists "Public read projects" on public.projects;
drop policy if exists "Public read skills"   on public.skills;

create policy "Public read demos"    on public.demos    for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read skills"   on public.skills   for select using (true);

-- No insert/update/delete policies on purpose: with RLS on, the public key cannot change data.
