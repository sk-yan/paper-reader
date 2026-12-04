-- Apply once on a dedicated Supabase project as its administrator.
begin;
create schema if not exists atlas_private;
create function atlas_private.is_owner() returns boolean
language sql stable security definer set search_path = '' as $$
 select exists (select 1 from auth.identities
   where user_id = (select auth.uid()) and provider = 'github' and provider_id = '139631602')
$$;
revoke all on function atlas_private.is_owner() from public;
grant usage on schema atlas_private to authenticated;
grant execute on function atlas_private.is_owner() to authenticated;

create table public.atlas_reading (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 slug text not null check (slug ~ '^[a-z0-9][a-z0-9-]{0,119}$'),
 status text not null check (status in ('read','reading','unread')),
 updated_at timestamptz not null default now(),
 completed_at timestamptz,
 primary key (user_id,slug)
);
create function atlas_private.stamp() returns trigger language plpgsql set search_path = '' as $$
begin
 new.updated_at := now();
 if new.status <> 'read' then new.completed_at := null;
 elsif tg_op = 'UPDATE' then new.completed_at := coalesce(old.completed_at,now());
 else new.completed_at := now();
 end if;
 return new;
end $$;
create trigger atlas_read_stamp before insert or update on public.atlas_reading
 for each row execute function atlas_private.stamp();
alter table public.atlas_reading enable row level security;
revoke all on public.atlas_reading from public,anon,authenticated;
grant select,insert(user_id,slug,status),update(user_id,slug,status) on public.atlas_reading to authenticated;
create policy own_records on public.atlas_reading to authenticated
 using (user_id = (select auth.uid()) and (select atlas_private.is_owner()))
 with check (user_id = (select auth.uid()) and (select atlas_private.is_owner()));
commit;
