insert into public.app_settings (key, value)
values ('SONG_URL', '')
on conflict (key) do nothing;
