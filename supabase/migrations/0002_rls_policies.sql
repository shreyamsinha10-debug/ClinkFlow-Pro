-- ClinicFlow Pro: role-aware RLS policies

create or replace function public.current_profile_role()
returns text
language sql
stable
as $$
  select role::text from public.profiles where id = auth.uid()
$$;

-- PROFILES
drop policy if exists profiles_select_all on public.profiles;
create policy profiles_select_all
on public.profiles
for select
to anon, authenticated
using (true);

drop policy if exists profiles_insert_self_patient on public.profiles;
create policy profiles_insert_self_patient
on public.profiles
for insert
to authenticated
with check (id = auth.uid() and role = 'patient');

drop policy if exists profiles_insert_guest_patient on public.profiles;
create policy profiles_insert_guest_patient
on public.profiles
for insert
to anon, authenticated
with check (role = 'patient');

drop policy if exists profiles_update_self_or_staff on public.profiles;
create policy profiles_update_self_or_staff
on public.profiles
for update
to authenticated
using (id = auth.uid() or public.current_profile_role() in ('doctor', 'receptionist'))
with check (id = auth.uid() or public.current_profile_role() in ('doctor', 'receptionist'));

-- APPOINTMENTS
drop policy if exists appointments_select_public_tracker_or_owner_or_staff on public.appointments;
create policy appointments_select_public_tracker_or_owner_or_staff
on public.appointments
for select
to anon, authenticated
using (
  true
  or patient_id = auth.uid()
  or public.current_profile_role() in ('doctor', 'receptionist')
);

drop policy if exists appointments_insert_patient_self_or_staff on public.appointments;
create policy appointments_insert_patient_self_or_staff
on public.appointments
for insert
to authenticated
with check (
  patient_id = auth.uid()
  or public.current_profile_role() in ('doctor', 'receptionist')
);

drop policy if exists appointments_insert_guest on public.appointments;
create policy appointments_insert_guest
on public.appointments
for insert
to anon
with check (status = 'scheduled');

drop policy if exists appointments_update_staff_or_owner_doctor on public.appointments;
create policy appointments_update_staff_or_owner_doctor
on public.appointments
for update
to authenticated
using (
  public.current_profile_role() = 'receptionist'
  or (public.current_profile_role() = 'doctor' and doctor_id = auth.uid())
  or patient_id = auth.uid()
)
with check (
  public.current_profile_role() = 'receptionist'
  or (public.current_profile_role() = 'doctor' and doctor_id = auth.uid())
  or patient_id = auth.uid()
);

-- QUEUE STATUS
drop policy if exists queue_status_select_all on public.queue_status;
create policy queue_status_select_all
on public.queue_status
for select
to anon, authenticated
using (true);

drop policy if exists queue_status_write_staff on public.queue_status;
create policy queue_status_write_staff
on public.queue_status
for all
to authenticated
using (public.current_profile_role() in ('doctor', 'receptionist'))
with check (public.current_profile_role() in ('doctor', 'receptionist'));

