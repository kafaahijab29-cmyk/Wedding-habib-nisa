-- Wedding Disposable Camera: Phase 1 schema
-- Run this in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  bride_name text not null,
  groom_name text not null,
  event_date date not null,
  cover_image text,
  max_photos_per_guest integer not null default 24 check (max_photos_per_guest between 1 and 200),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.guest_sessions (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  session_token_hash text not null unique,
  photos_taken integer not null default 0 check (photos_taken >= 0),
  created_at timestamptz not null default now(),
  last_active_at timestamptz not null default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  guest_session_id uuid not null references public.guest_sessions(id) on delete cascade,
  storage_path text not null unique,
  image_url text,
  captured_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists guest_sessions_event_id_idx on public.guest_sessions(event_id);
create index if not exists photos_event_captured_at_idx on public.photos(event_id, captured_at desc);
create index if not exists photos_guest_session_id_idx on public.photos(guest_session_id);

alter table public.events enable row level security;
alter table public.guest_sessions enable row level security;
alter table public.photos enable row level security;

-- Public visitors may read active event details only.
drop policy if exists "Public can read active events" on public.events;
create policy "Public can read active events"
on public.events for select
to anon, authenticated
using (is_active = true);

-- No public direct access to guest_sessions or photos in Phase 1.
-- Phase 2/3 operations must go through validated server-side endpoints.
-- Admin policies will be added with Supabase Auth ownership in a later migration.

-- Seed the example event. Change names/date here if needed.
insert into public.events (slug, bride_name, groom_name, event_date, max_photos_per_guest, is_active)
values ('nisa-habib', 'Nisa', 'Habib', '2026-12-25', 24, true)
on conflict (slug) do update set
  bride_name = excluded.bride_name,
  groom_name = excluded.groom_name,
  event_date = excluded.event_date,
  max_photos_per_guest = excluded.max_photos_per_guest,
  is_active = excluded.is_active;
