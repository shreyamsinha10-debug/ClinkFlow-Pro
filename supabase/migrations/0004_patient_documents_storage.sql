insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'patient-documents',
  'patient-documents',
  false,
  10485760,
  array['application/pdf', 'image/png', 'image/jpeg', 'image/jpg']
)
on conflict (id) do nothing;

drop policy if exists patient_docs_select_own on storage.objects;
create policy patient_docs_select_own
on storage.objects
for select
to authenticated
using (
  bucket_id = 'patient-documents'
  and split_part(name, '/', 1) = auth.uid()::text
);

drop policy if exists patient_docs_insert_own on storage.objects;
create policy patient_docs_insert_own
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'patient-documents'
  and split_part(name, '/', 1) = auth.uid()::text
);

drop policy if exists patient_docs_delete_own on storage.objects;
create policy patient_docs_delete_own
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'patient-documents'
  and split_part(name, '/', 1) = auth.uid()::text
);

