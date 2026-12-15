-- Run once in Supabase Dashboard > SQL Editor.
create table if not exists public.site_content (
  id text primary key check (id = 'main'),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
-- Server routes access this table with the service-role key only.
revoke all on public.site_content from anon, authenticated;
grant all on public.site_content to service_role;
insert into public.site_content (id, content) values ('main', '{}'::jsonb) on conflict (id) do nothing;
