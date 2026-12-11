-- SplitGrid v6: Username-Only Multi-Phone Cloud Auth (Zero Email/Phone) + Privacy-Safe Admin Reporting
-- Run this entire script once in your Supabase Project -> SQL Editor.

-- 1. Admin Role Table (Managed ONLY by project owner in SQL Editor; clients can only read their own row)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  granted_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Users can check own admin status" on public.admin_users;
create policy "Users can check own admin status"
  on public.admin_users
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Helper function (SECURITY DEFINER with locked search_path) for fast cached RLS checks
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- 2. Strictly Private Member Vault (Weight, Height, Posture Notes, Detailed Logs, Equipment, Schedule)
--    ENFORCED PRIVACY: Even admins have ZERO read access to this table!
create table if not exists public.member_private_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  app_state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.member_private_data enable row level security;

drop policy if exists "Members select own private data" on public.member_private_data;
create policy "Members select own private data"
  on public.member_private_data for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Members insert own private data" on public.member_private_data;
create policy "Members insert own private data"
  on public.member_private_data for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Members update own private data" on public.member_private_data;
create policy "Members update own private data"
  on public.member_private_data for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Members delete own private data" on public.member_private_data;
create policy "Members delete own private data"
  on public.member_private_data for delete to authenticated
  using ((select auth.uid()) = user_id);

-- 3. Non-Personal Workout & Habit Continuation Summary Table (Admin-Readable)
--    Contains ZERO personal metrics (no email, weight, height, protein, notes, or exercise kg loads).
create table if not exists public.member_progress_summary (
  user_id uuid primary key references auth.users(id) on delete cascade,
  member_label text not null,
  current_streak integer not null default 0,
  weekly_completion_pct integer not null default 0,
  completed_days_this_week integer not null default 0,
  active_days_this_week integer not null default 6,
  groups_trained_this_week text[] not null default '{}',
  total_workouts integer not null default 0,
  last_workout_date date,
  recent_activity_dates jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_member_progress_updated
  on public.member_progress_summary(updated_at desc);

alter table public.member_progress_summary enable row level security;

drop policy if exists "Members read own summary or admins read all" on public.member_progress_summary;
create policy "Members read own summary or admins read all"
  on public.member_progress_summary for select to authenticated
  using ((select auth.uid()) = user_id or (select public.is_admin()));

drop policy if exists "Members insert own summary" on public.member_progress_summary;
create policy "Members insert own summary"
  on public.member_progress_summary for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Members update own summary" on public.member_progress_summary;
create policy "Members update own summary"
  on public.member_progress_summary for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Members delete own summary" on public.member_progress_summary;
create policy "Members delete own summary"
  on public.member_progress_summary for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================================
-- IMPORTANT SUPABASE SETTING (REQUIRED FOR ZERO-EMAIL / ZERO-PHONE SIGNUP):
-- In Supabase Dashboard -> Authentication -> Providers -> Email:
--   Turn OFF "Confirm email" and click Save.
-- (SplitGrid never asks members for an email ID or phone number.)
--
-- HOW TO GRANT ADMIN ACCESS TO YOUR OWN ACCOUNT (BY USERNAME):
-- 1. Open SplitGrid and sign up with your chosen admin username (e.g. coach_admin).
-- 2. Run the query below (replacing 'coach_admin' with your username):
--
-- insert into public.admin_users (user_id)
-- select id from auth.users
-- where email = lower('coach_admin') || '@users.splitgrid.app'
-- on conflict do nothing;
-- ============================================================================
