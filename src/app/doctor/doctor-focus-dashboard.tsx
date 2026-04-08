"use client";

import { useMemo, useState, useTransition } from "react";
import { format, parseISO } from "date-fns";
import { PlayCircle, CheckCircle2, Clock3 } from "lucide-react";
import { toast } from "sonner";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import KpiCard from "@/components/kpi-card";

type AppointmentStatus =
  | "scheduled"
  | "arrived"
  | "in-consultation"
  | "completed"
  | "cancelled";

type Row = {
  id: string;
  slot_time: string;
  status: AppointmentStatus;
  actual_start_time: string | null;
  actual_end_time: string | null;
  patient: { id: string; name: string; phone: string | null } | null;
};

export default function DoctorFocusDashboard({
  doctorName,
  initialAppointments,
}: {
  doctorName: string;
  initialAppointments: Row[];
}) {
  const supabase = useMemo(() => supabaseBrowser(), []);
  const [rows, setRows] = useState<Row[]>(initialAppointments);
  const [pulseNow, setPulseNow] = useState(false);
  const [pulseNext, setPulseNext] = useState(false);
  const [pending, startTransition] = useTransition();

  const nowServing = rows.find((a) => a.status === "in-consultation");
  const nextUp = rows.find((a) => a.status === "arrived" || a.status === "scheduled");
  const waitingCount = rows.filter((a) => a.status === "arrived" || a.status === "scheduled").length;
  const completedCount = rows.filter((a) => a.status === "completed").length;

  async function startSession(id: string) {
    startTransition(async () => {
      const { error } = await supabase
        .from("appointments")
        .update({ status: "in-consultation", actual_start_time: new Date().toISOString() })
        .eq("id", id);
      if (error) {
        toast.error(error.message);
        return;
      }
      setRows((prev) =>
        prev.map((r) =>
          r.id === id
            ? { ...r, status: "in-consultation", actual_start_time: new Date().toISOString() }
            : r
        )
      );
      setPulseNow(true);
      setTimeout(() => setPulseNow(false), 900);
      toast.success("Session started");
    });
  }

  async function endSession(id: string) {
    startTransition(async () => {
      const { error } = await supabase
        .from("appointments")
        .update({ status: "completed", actual_end_time: new Date().toISOString() })
        .eq("id", id);
      if (error) {
        toast.error(error.message);
        return;
      }
      setRows((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, status: "completed", actual_end_time: new Date().toISOString() } : r
        )
      );
      setPulseNext(true);
      setTimeout(() => setPulseNext(false), 900);
      toast.success("Session ended");
    });
  }

  return (
    <main className="mesh-bg mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <div className="glass-card rounded-3xl p-6 shadow-sm">
        <p className="text-xs font-medium tracking-wide text-indigo-700 uppercase">Doctor Focus Mode</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">{doctorName}</h1>
        <p className="mt-1 text-sm text-slate-600">Minimal controls, clear queue visibility, zero clutter.</p>
        <div className="mt-4 grid grid-cols-2 gap-2 md:max-w-sm">
          <KpiCard label="Waiting" value={waitingCount} tone="indigo" />
          <KpiCard label="Completed" value={completedCount} tone="emerald" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card className={`lift border-indigo-100 ${pulseNow ? "status-flash" : ""}`}>
          <CardHeader>
            <CardTitle>Now Serving</CardTitle>
            <CardDescription>Current active consultation</CardDescription>
          </CardHeader>
          <CardContent>
            {pending ? (
              <div className="space-y-3">
                <div className="skeleton-shimmer h-7 w-44" />
                <div className="skeleton-shimmer h-6 w-28 rounded-full" />
                <div className="skeleton-shimmer h-9 w-full" />
              </div>
            ) : nowServing ? (
              <div className="space-y-3">
                <p className="text-lg font-semibold text-slate-900">{nowServing.patient?.name}</p>
                <Badge variant="outline">Started {format(parseISO(nowServing.actual_start_time ?? nowServing.slot_time), "p")}</Badge>
                <Button disabled={pending} className="w-full bg-emerald-600 hover:bg-emerald-700" onClick={() => endSession(nowServing.id)}>
                  <CheckCircle2 className="mr-2 size-4" /> End Session
                </Button>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No consultation in progress.</p>
            )}
          </CardContent>
        </Card>

        <Card className={`lift border-sky-100 ${pulseNext ? "status-flash" : ""}`}>
          <CardHeader>
            <CardTitle>Next Patient</CardTitle>
            <CardDescription>Ready queue</CardDescription>
          </CardHeader>
          <CardContent>
            {pending ? (
              <div className="space-y-3">
                <div className="skeleton-shimmer h-7 w-44" />
                <div className="skeleton-shimmer h-5 w-24" />
                <div className="skeleton-shimmer h-9 w-full" />
              </div>
            ) : nextUp ? (
              <div className="space-y-3">
                <p className="text-lg font-semibold text-slate-900">{nextUp.patient?.name}</p>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock3 className="size-4" /> {format(parseISO(nextUp.slot_time), "p")}
                </div>
                <Button disabled={pending} className="w-full bg-indigo-600 hover:bg-indigo-700" onClick={() => startSession(nextUp.id)}>
                  <PlayCircle className="mr-2 size-4" /> Start Session
                </Button>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No pending patients in queue.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

