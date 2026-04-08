import { endOfDay, startOfDay } from "date-fns";
import AppShell from "@/components/app-shell";
import { requireRole } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase/server";
import DoctorFocusDashboard from "./doctor-focus-dashboard";

export const dynamic = "force-dynamic";

export default async function DoctorPage() {
  const { profile } = await requireRole(["doctor"]);
  const supabase = await supabaseServer();

  const todayStart = startOfDay(new Date()).toISOString();
  const todayEnd = endOfDay(new Date()).toISOString();

  const { data: appts, error } = await supabase
    .from("appointments")
    .select(
      "id,slot_time,status,actual_start_time,actual_end_time,doctor_id,patient:profiles!appointments_patient_id_fkey(id,name,phone)"
    )
    .eq("doctor_id", profile.id)
    .gte("slot_time", todayStart)
    .lte("slot_time", todayEnd)
    .order("slot_time", { ascending: true });

  if (error) throw error;

  return (
    <AppShell role="doctor" roleLabel="Doctor">
      <DoctorFocusDashboard
        doctorName={profile.name}
        initialAppointments={(appts ?? []).map((a) => {
          const patient = Array.isArray(a.patient) ? a.patient[0] : a.patient;
          return {
            id: a.id,
            slot_time: a.slot_time,
            status: a.status,
            actual_start_time: a.actual_start_time,
            actual_end_time: a.actual_end_time,
            patient: patient ? { id: patient.id, name: patient.name, phone: patient.phone } : null,
          };
        })}
      />
    </AppShell>
  );
}

