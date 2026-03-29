-- Run in Supabase SQL Editor (Dashboard → SQL → New query)
-- Insure Intel: policies + storage for PDFs

create table if not exists public.policies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  policy_type text,
  insurer text,
  storage_path text,
  raw_text text,
  ai_summary text,
  ai_analysis jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists policies_user_id_idx on public.policies (user_id);

alter table public.policies enable row level security;

create policy "Users select own policies"
  on public.policies for select
  using (auth.uid() = user_id);

create policy "Users insert own policies"
  on public.policies for insert
  with check (auth.uid() = user_id);

create policy "Users update own policies"
  on public.policies for update
  using (auth.uid() = user_id);

create policy "Users delete own policies"
  on public.policies for delete
  using (auth.uid() = user_id);

-- Storage: create bucket "policies" (private) in Dashboard → Storage, or:
insert into storage.buckets (id, name, public)
  values ('policies', 'policies', false)
  on conflict (id) do nothing;

-- Authenticated users can upload to their folder: {user_id}/...
create policy "Users upload own PDFs"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'policies'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users read own PDFs"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'policies'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users delete own PDFs"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'policies'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
