insert into public.app_settings (key, value)
values ('FACEBOOK_URL', '')
on conflict (key) do nothing;
