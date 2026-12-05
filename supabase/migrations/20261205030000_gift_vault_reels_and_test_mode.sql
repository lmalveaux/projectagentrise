-- LisasJazz Gift Vault tables. Do not use in Agent Rise Pro.
begin;
alter table public.gift_pool add column image_url text;
alter table public.spin_log add column is_test boolean not null default false;
alter table public.spin_log add constraint spin_log_test_download_only check (not is_test or tier = 'download');
alter table public.spin_log drop constraint spin_log_email_spin_day_key;
create unique index spin_log_live_email_day_idx on public.spin_log (email, spin_day) where not is_test;

insert into public.app_settings (key, value) values ('test_mode', 'false')
on conflict (key) do nothing;

drop function public.perform_spin(text, date);
create function public.perform_spin(p_email text, p_is_test boolean)
returns table (spin_log_id bigint, gift_name text, tier text, prize_type text, image_url text, is_test boolean)
language plpgsql
set search_path = ''
as $$
declare
  spin_time timestamptz := statement_timestamp();
  game_day date := ((spin_time at time zone 'America/Chicago') - interval '20 hours')::date;
  premium public.premium_rounds%rowtype;
  gift public.gift_pool%rowtype;
  created_id bigint;
begin
  if spin_time >= '2026-12-25 20:00 America/Chicago'::timestamptz then
    raise exception 'vault closed' using errcode = 'GV001';
  end if;
  if p_is_test then
    if not exists (select 1 from public.app_settings where key = 'test_mode' and value = 'true') then
      raise exception 'test mode disabled' using errcode = 'GV003';
    end if;
    game_day := greatest(game_day, date '2026-12-13');
  elsif spin_time < '2026-12-13 20:00 America/Chicago'::timestamptz then
    raise exception 'vault not open' using errcode = 'GV002';
  end if;

  if not p_is_test then
    update public.premium_rounds as r
      set winners_awarded = r.winners_awarded + 1
      where r.spin_day = game_day and r.is_open and r.winners_awarded < r.winners_allowed
      returning r.* into premium;
  end if;
  if premium.id is not null then
    insert into public.spin_log (email, spin_day, gift_name, tier, prize_type)
    values (lower(trim(p_email)), game_day, premium.prize_name, 'premium', premium.prize_type)
    returning id into created_id;
    return query select created_id, premium.prize_name, 'premium'::text, premium.prize_type, null::text, false;
  else
    select * into gift from public.gift_pool where spin_day = game_day and active;
    if gift.id is null then raise exception 'gift not configured'; end if;
    insert into public.spin_log (email, spin_day, gift_name, tier, is_test)
    values (lower(trim(p_email)), game_day, gift.gift_name, 'download', p_is_test)
    returning id into created_id;
    return query select created_id, gift.gift_name, 'download'::text, null::text, gift.image_url, p_is_test;
  end if;
end;
$$;

revoke all on function public.perform_spin(text, boolean) from public, anon, authenticated;
grant execute on function public.perform_spin(text, boolean) to service_role;
commit;
