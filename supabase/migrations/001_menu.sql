-- Menu schema for LE MONDE × EPIC
-- Run this in the Supabase SQL editor (or via the Supabase CLI).

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------------
-- Tables
-- ------------------------------------------------------------------

create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_ar text not null,
  name_en text not null,
  tagline_ar text not null,
  tagline_en text not null,
  cuisine_ar text not null,
  cuisine_en text not null,
  logo jsonb,
  logo_alt_ar text not null,
  logo_alt_en text not null,
  brand jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants (id) on delete cascade,
  slug text not null,
  name_ar text not null,
  name_en text not null,
  image text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (restaurant_id, slug)
);

create index if not exists categories_restaurant_sort_idx
  on public.categories (restaurant_id, sort_order);

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete cascade,
  name_ar text not null,
  name_en text not null,
  description_ar text,
  description_en text,
  price numeric,
  note_ar text,
  note_en text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists items_category_sort_idx
  on public.items (category_id, sort_order);

-- ------------------------------------------------------------------
-- Row Level Security
-- ------------------------------------------------------------------

alter table public.restaurants enable row level security;
alter table public.categories enable row level security;
alter table public.items enable row level security;

-- Public read (visitor menu)
drop policy if exists "Public read restaurants" on public.restaurants;
create policy "Public read restaurants"
  on public.restaurants for select
  using (true);

drop policy if exists "Public read categories" on public.categories;
create policy "Public read categories"
  on public.categories for select
  using (true);

drop policy if exists "Public read items" on public.items;
create policy "Public read items"
  on public.items for select
  using (true);

-- Authenticated write on categories + items (admin dashboard)
drop policy if exists "Auth insert categories" on public.categories;
create policy "Auth insert categories"
  on public.categories for insert
  to authenticated
  with check (true);

drop policy if exists "Auth update categories" on public.categories;
create policy "Auth update categories"
  on public.categories for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Auth delete categories" on public.categories;
create policy "Auth delete categories"
  on public.categories for delete
  to authenticated
  using (true);

drop policy if exists "Auth insert items" on public.items;
create policy "Auth insert items"
  on public.items for insert
  to authenticated
  with check (true);

drop policy if exists "Auth update items" on public.items;
create policy "Auth update items"
  on public.items for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Auth delete items" on public.items;
create policy "Auth delete items"
  on public.items for delete
  to authenticated
  using (true);

-- restaurants writes are seed/service-role only (no authenticated policy)
