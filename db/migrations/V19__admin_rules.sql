-- GUATACA — V19: admin rules and member deletion.
--
-- Until now every signup became an admin, any member could set their own role
-- to 'admin' (profiles_update had no column guard), and deleting a profile
-- cascaded into the ledger, gear and forum. The new rules:
--
--   1. New signups join as 'member'; an admin promotes them. Existing roles stay.
--   2. Only admins change roles, never their own, and the last admin can't be
--      demoted. Direct SQL (no auth.uid(), e.g. the SQL editor) is exempt, so
--      the band can always recover.
--   3. A member is deleted only through delete_member(): an admin, not
--      themselves, and only when the member has no band data (money, gear,
--      forum posts, media, links, polls, RSVPs, votes or feedback). Their own
--      setup (instruments, vocals, push subscriptions, calendar token) goes
--      with them, and so does their login, so they can't silently come back.

-- 1. Signups default to member.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name, email, role)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data->>'full_name', ''),
      nullif(new.raw_user_meta_data->>'name', ''),
      split_part(coalesce(new.email, ''), '@', 1)
    ),
    new.email,
    'member'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- A client-side profile insert (the app's fallback) can't claim admin.
drop policy "profiles_insert" on profiles;
create policy "profiles_insert" on profiles for insert
  with check (auth.uid() = id and role = 'member');

-- 2. Role changes.
create or replace function public.guard_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is not distinct from old.role or auth.uid() is null then
    return new;
  end if;
  if not public.is_admin() then
    raise exception 'only admins can change roles' using errcode = '42501';
  end if;
  if old.id = auth.uid() then
    raise exception 'admins cannot change their own role' using errcode = '42501';
  end if;
  if old.role = 'admin' and not exists (
    select 1 from profiles where role = 'admin' and id <> old.id
  ) then
    raise exception 'the band needs at least one admin' using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_role_guard on profiles;
create trigger profiles_role_guard
  before update of role on profiles
  for each row execute function public.guard_profile_role();

-- 3. Deletion: only through delete_member().
drop policy "profiles_delete" on profiles;

-- Does this member own or appear in anything the rest of the band can see?
create or replace function public.member_has_data(target uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select
       exists (select 1 from transactions where created_by = target or contributor_id = target)
    or exists (select 1 from gear where custodian_id = target or purchased_by = target)
    or exists (select 1 from gear_custody_log where from_id = target or to_id = target)
    or exists (select 1 from event_media where submitted_by = target)
    or exists (select 1 from event_attendance where profile_id = target)
    or exists (select 1 from feedback where profile_id = target)
    or exists (select 1 from poll_votes where profile_id = target)
    or exists (select 1 from threads where author_id = target)
    or exists (select 1 from thread_comments where author_id = target)
    or exists (select 1 from thread_media where author_id = target)
    or exists (select 1 from thread_refs where author_id = target)
    or exists (select 1 from thread_votes where profile_id = target)
    or exists (select 1 from thread_reactions where profile_id = target)
    or exists (select 1 from thread_comment_reactions where profile_id = target)
    or exists (select 1 from thread_poll_votes where profile_id = target)
    or exists (select 1 from links where created_by = target)
    or exists (select 1 from availability_polls where created_by = target)
    or exists (select 1 from availability_votes where profile_id = target);
$$;

create or replace function public.delete_member(target uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'only admins can delete members' using errcode = '42501';
  end if;
  if target = auth.uid() then
    raise exception 'admins cannot delete themselves' using errcode = '42501';
  end if;
  if public.member_has_data(target) then
    raise exception 'member has band data' using errcode = 'P0001', hint = 'member_has_data';
  end if;
  delete from profiles where id = target;
  delete from auth.users where id = target;
end;
$$;

revoke all on function public.member_has_data(uuid) from public, anon;
revoke all on function public.delete_member(uuid) from public, anon;
grant execute on function public.member_has_data(uuid) to authenticated;
grant execute on function public.delete_member(uuid) to authenticated;
