import { notFound } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import TrackerClient from "./tracker-client";

export const dynamic = "force-dynamic";

export default async function TrackPage({
  params,
}: {
  params: Promise<{ appointment_id: string }>;
}) {
  const { appointment_id } = await params;
  const supabase = await supabaseServer();

  const { data: appointment, error } = await supabase
    .from("appointments")
    .select(
      "id,slot_time,status,doctor_id,patient:profiles!appointments_patient_id_fkey(name),doctor:profiles!appointments_doctor_id_fkey(name),queue_status:queue_status!queue_status_doctor_id_fkey(current_delay_minutes,last_updated)"
    )
    .eq("id", appointment_id)
    .maybeSingle();

  if (error || !appointment) return notFound();

  const { count } = await supabase
    .from("appointments")
    .select("*", { count: "exact", head: true })
    .eq("doctor_id", appointment.doctor_id)
    .lt("slot_time", appointment.slot_time)
    .in("status", ["scheduled", "arrived", "in-consultation"]);

  const patient = Array.isArray(appointment.patient) ? appointment.patient[0] : appointment.patient;
  const doctor = Array.isArray(appointment.doctor) ? appointment.doctor[0] : appointment.doctor;
  const queue = Array.isArray(appointment.queue_status)
    ? appointment.queue_status[0]
    : appointment.queue_status;

  return (
    <TrackerClient
      appointmentId={appointment.id}
      appointment={{
        slot_time: appointment.slot_time,
        status: appointment.status,
        patientName: patient?.name ?? "Patient",
        doctorName: doctor?.name ?? "Doctor",
      }}
      queueStatus={{
        current_delay_minutes: queue?.current_delay_minutes ?? 0,
        last_updated: queue?.last_updated ?? null,
      }}
      aheadCount={count ?? 0}
      doctorId={appointment.doctor_id}
    />
  );
}

