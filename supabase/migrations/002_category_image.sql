-- Add optional image path/URL for category menu slides.
alter table public.categories
  add column if not exists image text;
