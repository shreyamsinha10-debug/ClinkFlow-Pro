alter table if exists public.appointments
  add column if not exists purpose text,
  add column if not exists illness_details text;

