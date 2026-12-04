-- Scratch DB only (run AFTER migration, with test identities, as postgres).
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',true);
insert into public.atlas_reading(user_id,slug,status) values(auth.uid(),'example','read');
insert into public.atlas_reading(user_id,slug,status) values(auth.uid(),'example','unread')
 on conflict(user_id,slug) do nothing;
do $$ begin
 if not exists(select 1 from public.atlas_reading where slug='example' and status='read' and completed_at is not null)
 then raise exception 'migration must preserve read'; end if;
end $$;
insert into public.atlas_reading(user_id,slug,status) values(auth.uid(),'example','reading')
 on conflict(user_id,slug) do update set status=excluded.status;
do $$ begin
 if not exists(select 1 from public.atlas_reading where slug='example' and status='reading' and completed_at is null)
 then raise exception 'status change failed'; end if;
 begin
 insert into public.atlas_reading(user_id,slug,status) values('22222222-2222-4222-8222-222222222222','example','unread');
 raise exception 'cross owner write allowed'; exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','22222222-2222-4222-8222-222222222222',true);
do $$ begin
 if exists(select 1 from public.atlas_reading) then raise exception 'visitor saw owner data'; end if;
 begin
 insert into public.atlas_reading(slug,status) values('example','unread');
 raise exception 'visitor wrote owner database'; exception when insufficient_privilege then null; end;
end $$;
set local role anon;
do $$ begin
 begin perform 1 from public.atlas_reading;
 raise exception 'anonymous access allowed'; exception when insufficient_privilege then null; end;
end $$;
rollback;
