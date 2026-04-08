import { startOfDay, endOfDay } from "date-fns";
import ReceptionistDashboard from "./receptionist-dashboard";
import { supabaseServer } from "@/lib/supabase/server";
import { requireRole } from "@/lib/auth";
import AppShell from "@/components/app-shell";

export const dynamic = "force-dynamic";

export default async function ReceptionistPage() {
  await requireRole(["receptionist"]);
  const supabase = await supabaseServer();
  const todayStart = startOfDay(new Date()).toISOString();
  const todayEnd = endOfDay(new Date()).toISOString();

  const [{ data: doctors, error: doctorsError }, { data: appts, error: apptsError }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("id,name,phone,role")
        .eq("role", "doctor")
        .order("name", { ascending: true }),
      supabase
        .from("appointments")
        .select(
          "id,slot_time,status,actual_start_time,actual_end_time,purpose,illness_details,doctor_id,patient_id,patient:profiles!appointments_patient_id_fkey(id,name,phone),doctor:profiles!appointments_doctor_id_fkey(id,name)"
        )
        .gte("slot_time", todayStart)
        .lte("slot_time", todayEnd)
        .order("slot_time", { ascending: true }),
    ]);

  if (doctorsError) throw doctorsError;
  if (apptsError) throw apptsError;

  return (
    <AppShell role="receptionist" roleLabel="Receptionist">
      <ReceptionistDashboard
        doctors={(doctors ?? []).map((d) => ({ id: d.id, name: d.name }))}
        initialAppointments={(appts ?? []).map((a) => {
          const patient = Array.isArray(a.patient) ? a.patient[0] : a.patient;
          const doctor = Array.isArray(a.doctor) ? a.doctor[0] : a.doctor;

          return {
            id: a.id,
            slot_time: a.slot_time,
            status: a.status,
            actual_start_time: a.actual_start_time,
            actual_end_time: a.actual_end_time,
            purpose: a.purpose,
            illness_details: a.illness_details,
            doctor_id: a.doctor_id,
            patient: patient
              ? { id: patient.id, name: patient.name, phone: patient.phone }
              : null,
            doctor: doctor ? { id: doctor.id, name: doctor.name } : null,
          };
        })}
      />
    </AppShell>
  );
}

