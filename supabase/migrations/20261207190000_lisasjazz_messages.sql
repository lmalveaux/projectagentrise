begin;

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  contact text not null check (char_length(contact) between 1 and 254),
  message text not null check (char_length(message) between 1 and 1000),
  consent boolean not null default false,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'replied', 'archived'))
);

alter table public.messages enable row level security;
revoke all on public.messages from public, anon, authenticated;
grant select, insert, update on public.messages to service_role;
create index messages_created_at_idx on public.messages (created_at desc, id desc);

insert into public.app_settings (key, value)
select 'MESSAGE_ME', jsonb_build_object(
  'hours', jsonb_object_agg(day, '["08:00-12:00","14:00-18:00","20:00-24:00"]'::jsonb),
  'overrides', '{}'::jsonb,
  'away', false,
  'whatsapp', '',
  'messenger', '',
  'call_number', ''
)::text
from unnest(array['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']) as weekday(day)
on conflict (key) do nothing;

commit;
