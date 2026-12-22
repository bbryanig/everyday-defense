-- Member progress must be written only by trusted server code using the Supabase service role.
-- No anon/authenticated RLS policies are created; clients never access this table directly.
create table if not exists public.member_progress (
  member_id uuid primary key references public.members(id) on delete cascade,
  state jsonb not null default jsonb_build_object(
    'favorites', '[]'::jsonb,
    'completed', '[]'::jsonb,
    'lessons', '[]'::jsonb,
    'recent', '[]'::jsonb,
    'challenges', '[]'::jsonb,
    'days', '[]'::jsonb,
    'quiz', '{}'::jsonb,
    'checks', '[]'::jsonb,
    'notes', '{}'::jsonb
  ),
  updated_at timestamptz not null default now()
);

alter table public.member_progress enable row level security;
revoke all on public.member_progress from anon, authenticated;
grant all on public.member_progress to service_role;

create index if not exists member_progress_updated_at_idx
  on public.member_progress (updated_at desc);
