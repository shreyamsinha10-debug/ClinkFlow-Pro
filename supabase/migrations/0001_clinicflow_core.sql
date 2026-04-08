-- ClinicFlow Pro: core schema (profiles, appointments, queue_status)
-- This file is intended to be run in Supabase SQL editor or via migrations.

-- Enable required extensions.
create extension if not exists "pgcrypto";

-- Enums.
do $$ begin
  create type public.profile_role as enum ('doctor', 'receptionist', 'patient');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type public.appointment_status as enum (
    'scheduled',
    'arrived',
    'in-consultation',
    'completed',
    'cancelled'
  );
exception
  when duplicate_object then null;
end $$;

-- Profiles: 1:1 with auth.users.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.profile_role not null,
  name text not null,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_role_idx on public.profiles(role);

-- Appointments: who, when, and what actually happened.
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles(id) on delete restrict,
  doctor_id uuid not null references public.profiles(id) on delete restrict,
  slot_time timestamptz not null,
  status public.appointment_status not null default 'scheduled',
  actual_start_time timestamptz,
  actual_end_time timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint appointments_end_after_start check (
    actual_start_time is null
    or actual_end_time is null
    or actual_end_time >= actual_start_time
  )
);

create index if not exists appointments_doctor_slot_idx on public.appointments(doctor_id, slot_time);
create index if not exists appointments_patient_slot_idx on public.appointments(patient_id, slot_time);
create index if not exists appointments_status_idx on public.appointments(status);

-- QueueStatus: per-doctor delay and last refresh.
create table if not exists public.queue_status (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null unique references public.profiles(id) on delete cascade,
  current_delay_minutes integer not null default 0,
  last_updated timestamptz not null default now(),
  created_at timestamptz not null default now(),
  constraint queue_status_delay_nonneg check (current_delay_minutes >= 0)
);

create index if not exists queue_status_doctor_idx on public.queue_status(doctor_id);

-- updated_at helpers.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists appointments_set_updated_at on public.appointments;
create trigger appointments_set_updated_at
before update on public.appointments
for each row execute function public.set_updated_at();

create or replace function public.queue_status_touch_last_updated()
returns trigger
language plpgsql
as $$
begin
  new.last_updated = now();
  return new;
end;
$$;

drop trigger if exists queue_status_touch on public.queue_status;
create trigger queue_status_touch
before update on public.queue_status
for each row execute function public.queue_status_touch_last_updated();

-- RLS scaffolding (tighten policies once auth rules are finalized).
alter table public.profiles enable row level security;
alter table public.appointments enable row level security;
alter table public.queue_status enable row level security;

