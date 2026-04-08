"use client";

import { useEffect, useMemo, useState } from "react";
import { addMinutes, format, parseISO } from "date-fns";
import { House, Car, Building2, Stethoscope } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type AppointmentStatus =
  | "scheduled"
  | "arrived"
  | "in-consultation"
  | "completed"
  | "cancelled";

const STEP_INDEX: Record<AppointmentStatus, number> = {
  scheduled: 0,
  arrived: 2,
  "in-consultation": 3,
  completed: 3,
  cancelled: 0,
};

export default function TrackerClient({
  appointmentId,
  doctorId,
  appointment,
  queueStatus,
  aheadCount,
}: {
  appointmentId: string;
  doctorId: string;
  appointment: {
    slot_time: string;
    status: AppointmentStatus;
    patientName: string;
    doctorName: string;
  };
  queueStatus: { current_delay_minutes: number; last_updated: string | null };
  aheadCount: number;
}) {
  const supabase = useMemo(() => supabaseBrowser(), []);
  const [status, setStatus] = useState<AppointmentStatus>(appointment.status);
  const [delay, setDelay] = useState(queueStatus.current_delay_minutes);
  const [ahead, setAhead] = useState(aheadCount);
  const [hydrated, setHydrated] = useState(false);

  const original = parseISO(appointment.slot_time);
  const estimated = addMinutes(original, delay);
  const minutesToEstimated = Math.round((estimated.getTime() - Date.now()) / 60000);
  const step =
    status === "scheduled" && minutesToEstimated <= 30 && minutesToEstimated > 0
      ? 1
      : STEP_INDEX[status];

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    const queueChannel = supabase
      .channel(`track:queue:${doctorId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "queue_status", filter: `doctor_id=eq.${doctorId}` },
        (payload) => {
          const next = payload.new as { current_delay_minutes?: number };
          if (typeof next.current_delay_minutes === "number") {
            setDelay(next.current_delay_minutes);
          }
        }
      )
      .subscribe();

    const apptChannel = supabase
      .channel(`track:appt:${appointmentId}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "appointments", filter: `id=eq.${appointmentId}` },
        (payload) => {
          const next = payload.new as { status?: AppointmentStatus };
          if (next.status) setStatus(next.status);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(queueChannel);
      supabase.removeChannel(apptChannel);
    };
  }, [appointmentId, doctorId, supabase]);

  useEffect(() => {
    const doctorSlot = appointment.slot_time;
    const poll = setInterval(async () => {
      const { count } = await supabase
        .from("appointments")
        .select("*", { count: "exact", head: true })
        .eq("doctor_id", doctorId)
        .lt("slot_time", doctorSlot)
        .in("status", ["scheduled", "arrived", "in-consultation"]);
      setAhead(count ?? 0);
    }, 10000);

    return () => clearInterval(poll);
  }, [appointment.slot_time, doctorId, supabase]);

  return (
    <main className="min-h-screen bg-radial-[at_20%_0%] from-sky-100 via-slate-50 to-white px-4 py-8 md:px-8">
      <div className="mx-auto w-full max-w-xl space-y-4">
        <Card className="border-sky-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">{appointment.patientName}</CardTitle>
            <p className="text-sm text-slate-600">Dr. {appointment.doctorName}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {!hydrated ? (
              <>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="skeleton-shimmer h-16 rounded-lg" />
                  <div className="skeleton-shimmer h-16 rounded-lg" />
                </div>
                <div className="skeleton-shimmer h-20 rounded-lg" />
                <div className="grid grid-cols-4 gap-2">
                  <div className="skeleton-shimmer h-14 rounded-lg" />
                  <div className="skeleton-shimmer h-14 rounded-lg" />
                  <div className="skeleton-shimmer h-14 rounded-lg" />
                  <div className="skeleton-shimmer h-14 rounded-lg" />
                </div>
              </>
            ) : (
              <>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-slate-500">Original time</p>
                <p className="text-base font-semibold text-slate-900">{format(original, "p")}</p>
              </div>
              <div className="rounded-lg border border-sky-200 bg-sky-50 p-3">
                <p className="text-sky-700">Estimated time</p>
                <p className="text-base font-semibold text-slate-900">{format(estimated, "p")}</p>
              </div>
            </div>

            <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3 text-sm">
              <p className="text-indigo-700">People ahead in queue</p>
              <p className="text-2xl font-semibold text-indigo-900">{ahead}</p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[House, Car, Building2, Stethoscope].map((Icon, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-2 text-center text-xs transition-all duration-500 ${
                    index <= step
                      ? "scale-100 bg-sky-600 text-white shadow-sm"
                      : "scale-95 bg-slate-100 text-slate-500"
                  }`}
                >
                  <Icon className="mx-auto mb-1 size-4" />
                  {index === 0 && "At Home"}
                  {index === 1 && "Leave Now"}
                  {index === 2 && "At Clinic"}
                  {index === 3 && "With Doctor"}
                </div>
              ))}
            </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

