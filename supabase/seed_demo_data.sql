-- ClinicFlow Pro demo seed (for dev/testing)
-- IMPORTANT:
-- 1) Create users first in Supabase Auth > Users (doctor + receptionist + patient).
-- 2) Replace UUID placeholders below with real auth.users IDs.

-- Example roles.
insert into public.profiles (id, role, name, phone)
values
  ('209ecd4e-0ee0-41fa-8f1e-d6dc748baf05', 'doctor', 'Dr. Amelia Hart', '+1-555-1001'),
  ('a19f4971-a969-4e02-91b0-fc6c8b095222', 'doctor', 'Dr. Noah Reed', '+1-555-1002'),
  ('b7deb9bc-1c96-4cc8-a96f-b7333113c3ac', 'receptionist', 'Front Desk Lead', '+1-555-3001'),
  ('f812c307-fe51-49c0-a3bd-863ce09eb732', 'patient', 'John Carter', '+1-555-2001'),
  ('8be7d87c-2f40-4f26-a51c-ca1207321dd8', 'patient', 'Sara Khan', '+1-555-2002')
on conflict (id) do update
set role = excluded.role,
    name = excluded.name,
    phone = excluded.phone,
    updated_at = now();

-- Queue status.
insert into public.queue_status (doctor_id, current_delay_minutes)
values
  ('209ecd4e-0ee0-41fa-8f1e-d6dc748baf05', 10),
  ('a19f4971-a969-4e02-91b0-fc6c8b095222', 0)
on conflict (doctor_id) do update
set current_delay_minutes = excluded.current_delay_minutes,
    last_updated = now();

-- Today's appointments.
insert into public.appointments (patient_id, doctor_id, slot_time, status)
values
  ('f812c307-fe51-49c0-a3bd-863ce09eb732', '209ecd4e-0ee0-41fa-8f1e-d6dc748baf05', date_trunc('day', now()) + interval '10 hour', 'scheduled'::public.appointment_status),
  ('8be7d87c-2f40-4f26-a51c-ca1207321dd8', '209ecd4e-0ee0-41fa-8f1e-d6dc748baf05', date_trunc('day', now()) + interval '10 hour 15 minute', 'arrived'::public.appointment_status),
  ('f812c307-fe51-49c0-a3bd-863ce09eb732', 'a19f4971-a969-4e02-91b0-fc6c8b095222', date_trunc('day', now()) + interval '11 hour', 'scheduled'::public.appointment_status)
on conflict do nothing;

