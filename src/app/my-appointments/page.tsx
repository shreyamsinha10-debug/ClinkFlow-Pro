import Link from "next/link";
import { format, parseISO } from "date-fns";
import { CalendarClock, ArrowRight, PlusCircle, History } from "lucide-react";
import AppShell from "@/components/app-shell";
import { requireRole } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import StatusChip, { type AppointmentStatus } from "@/components/status-chip";
import PatientTools from "./patient-tools";

export const dynamic = "force-dynamic";

export default async function MyAppointmentsPage() {
  const { profile } = await requireRole(["patient"]);
  const supabase = await supabaseServer();

  const { data, error } = await supabase
    .from("appointments")
    .select("id,slot_time,status,doctor:profiles!appointments_doctor_id_fkey(name)")
    .eq("patient_id", profile.id)
    .order("slot_time", { ascending: true });

  if (error) throw error;
  const now = new Date();
  const upcoming = (data ?? []).filter((a) => parseISO(a.slot_time) >= now);
  const past = (data ?? []).filter((a) => parseISO(a.slot_time) < now || a.status === "completed" || a.status === "cancelled");

  return (
    <AppShell role="patient" roleLabel="Patient">
      <main className="mx-auto w-full max-w-5xl px-4 py-8 md:px-8">
        <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">My Appointments</h1>
              <p className="mt-1 text-sm text-slate-600">Track your queue position and real-time delay updates.</p>
            </div>
            <Link href="/book" className={buttonVariants({ className: "bg-sky-600 text-white hover:bg-sky-700" })}>
              <PlusCircle className="mr-2 size-4" />
              Book Another Doctor
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          {upcoming.map((a) => {
            const doctor = Array.isArray(a.doctor) ? a.doctor[0] : a.doctor;
            return (
              <Card key={a.id} className="border-sky-100">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base">
                    <span className="inline-flex items-center gap-2">
                      <CalendarClock className="size-4 text-sky-700" />
                      {format(parseISO(a.slot_time), "PPP p")}
                    </span>
                    <StatusChip status={a.status as AppointmentStatus} />
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">Doctor: {doctor?.name ?? "N/A"}</p>
                  <Link href={`/track/${a.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-sky-700">
                    Open Live Tracker <ArrowRight className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <section className="mt-8">
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Patient Account & Documents</h2>
          <PatientTools />
        </section>

        <section className="mt-8">
          <h2 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold text-slate-900">
            <History className="size-5 text-sky-700" />
            Past Records
          </h2>
          <div className="grid gap-4">
            {past.length === 0 ? (
              <Card className="border-sky-100">
                <CardContent className="py-6 text-sm text-slate-500">No past records available yet.</CardContent>
              </Card>
            ) : (
              past.map((a) => {
                const doctor = Array.isArray(a.doctor) ? a.doctor[0] : a.doctor;
                return (
                  <Card key={`past-${a.id}`} className="border-sky-100">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between text-base">
                        <span className="inline-flex items-center gap-2">
                          <CalendarClock className="size-4 text-sky-700" />
                          {format(parseISO(a.slot_time), "PPP p")}
                        </span>
                        <StatusChip status={a.status as AppointmentStatus} />
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600">Doctor: {doctor?.name ?? "N/A"}</CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </section>
      </main>
    </AppShell>
  );
}

