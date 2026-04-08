"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { format, isToday, parseISO } from "date-fns";
import { toast } from "sonner";
import { motion } from "framer-motion";
import {
  Activity,
  CalendarClock,
  Clock,
  ExternalLink,
  RefreshCw,
  Timer,
  UserCheck,
  UserRound,
} from "lucide-react";

import { supabaseBrowser } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import StatusChip, { type AppointmentStatus } from "@/components/status-chip";
import KpiCard from "@/components/kpi-card";

type Doctor = { id: string; name: string };

type AppointmentRow = {
  id: string;
  slot_time: string;
  status: AppointmentStatus;
  actual_start_time: string | null;
  actual_end_time: string | null;
  purpose: string | null;
  illness_details: string | null;
  doctor_id: string;
  patient: { id: string; name: string; phone: string | null } | null;
  doctor: { id: string; name: string } | null;
};

type QueueStatusRow = {
  doctor_id: string;
  current_delay_minutes: number;
  last_updated: string;
};

export default function ReceptionistDashboard({
  doctors,
  initialAppointments,
}: {
  doctors: Doctor[];
  initialAppointments: AppointmentRow[];
}) {
  const supabase = useMemo(() => supabaseBrowser(), []);
  const [doctorId, setDoctorId] = useState<string>("all");
  const [appointments, setAppointments] =
    useState<AppointmentRow[]>(initialAppointments);
  const [queueStatus, setQueueStatus] = useState<QueueStatusRow | null>(null);
  const [pulseAppointmentId, setPulseAppointmentId] = useState<string | null>(null);
  const [pulseDelay, setPulseDelay] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPending, startTransition] = useTransition();
  const selectedDoctorName = doctorId === "all" ? "All Doctors" : doctors.find((d) => d.id === doctorId)?.name ?? "Doctor";

  const filtered = useMemo(() => {
    const rows =
      doctorId === "all"
        ? appointments
        : appointments.filter((a) => a.doctor_id === doctorId);

    return rows.filter((a) => isToday(parseISO(a.slot_time)));
  }, [appointments, doctorId]);

  const stats = useMemo(() => {
    const counts: Record<AppointmentStatus, number> = {
      scheduled: 0,
      arrived: 0,
      "in-consultation": 0,
      completed: 0,
      cancelled: 0,
    };
    for (const a of filtered) counts[a.status] += 1;
    return counts;
  }, [filtered]);

  const hasDoctors = doctors.length > 0;
  const totalActions = stats.arrived + stats["in-consultation"] + stats.completed;

  const entrance = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
  };

  async function refreshAppointments() {
    setIsRefreshing(true);
    const { data, error } = await supabase
      .from("appointments")
      .select(
        "id,slot_time,status,actual_start_time,actual_end_time,purpose,illness_details,doctor_id,patient_id,patient:profiles!appointments_patient_id_fkey(id,name,phone),doctor:profiles!appointments_doctor_id_fkey(id,name)"
      )
      .order("slot_time", { ascending: true });

    if (error) {
      toast.error("Could not refresh appointments");
      setIsRefreshing(false);
      return;
    }

    setAppointments(
      (data ?? []).map((a) => {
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
      })
    );
    setIsRefreshing(false);
    toast.success("Refreshed");
  }

  async function checkIn(appointmentId: string) {
    startTransition(async () => {
      const { error } = await supabase
        .from("appointments")
        .update({ status: "arrived" })
        .eq("id", appointmentId);

      if (error) {
        toast.error("Check-in failed");
        return;
      }

      setAppointments((prev) =>
        prev.map((a) => (a.id === appointmentId ? { ...a, status: "arrived" } : a))
      );
      setPulseAppointmentId(appointmentId);
      setTimeout(() => setPulseAppointmentId(null), 900);
      toast.success("Patient checked in");
    });
  }

  async function applyDelay(deltaMinutes: number) {
    if (doctorId === "all") {
      toast.info("Select a doctor to apply a delay.");
      return;
    }

    startTransition(async () => {
      const nextDelay = Math.max(0, (queueStatus?.current_delay_minutes ?? 0) + deltaMinutes);
      const { error } = await supabase
        .from("queue_status")
        .upsert(
          { doctor_id: doctorId, current_delay_minutes: nextDelay },
          { onConflict: "doctor_id" }
        );

      if (error) {
        toast.error("Delay update failed");
        return;
      }

      setPulseDelay(true);
      setTimeout(() => setPulseDelay(false), 900);
      toast.success(`Delay set to +${nextDelay} mins`);
    });
  }

  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel> | null = null;
    let cancelled = false;

    async function loadAndSubscribe() {
      if (doctorId === "all") {
        setQueueStatus(null);
        if (channel) supabase.removeChannel(channel);
        return;
      }

      const { data, error } = await supabase
        .from("queue_status")
        .select("doctor_id,current_delay_minutes,last_updated")
        .eq("doctor_id", doctorId)
        .maybeSingle();

      if (!cancelled) {
        if (error) {
          setQueueStatus(null);
        } else {
          setQueueStatus(data ?? null);
        }
      }

      channel = supabase
        .channel(`queue_status:${doctorId}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "queue_status",
            filter: `doctor_id=eq.${doctorId}`,
          },
          (payload) => {
            const next = payload.new as QueueStatusRow;
            setQueueStatus(next);
          }
        )
        .subscribe();
    }

    loadAndSubscribe();

    return () => {
      cancelled = true;
      if (channel) supabase.removeChannel(channel);
    };
  }, [doctorId, supabase]);

  return (
    <div className="relative flex-1 overflow-hidden bg-[#F4F8FC]">
      <div className="pointer-events-none absolute -top-20 -left-16 size-72 rounded-full bg-[#2563EB]/12 blur-3xl" />
      <div className="pointer-events-none absolute top-32 -right-10 size-72 rounded-full bg-[#14B8A6]/10 blur-3xl" />

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8"
      >
        <motion.div variants={entrance} className="rounded-3xl border border-[#D9E6F2] bg-white/85 p-5 shadow-[0_18px_45px_-30px_rgba(37,99,235,0.35)] backdrop-blur-xl md:p-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E6F2] bg-[#EEF5FB] px-3 py-1 text-xs font-medium text-[#2563EB]">
                <span className="size-1.5 rounded-full bg-[#14B8A6] animate-pulse" />
                Live Reception Desk
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F172A]">Today&apos;s Operations Control Panel</h1>
              <p className="mt-1.5 text-sm leading-6 text-[#475569]">
                Manage arrivals, delay broadcasts, and patient transparency with real-time queue control.
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#D9E6F2] bg-white px-3 py-1.5 text-xs text-[#475569]">
                <UserRound className="size-3.5 text-[#2563EB]" />
                Current scope: <span className="font-medium text-[#0F172A]">{selectedDoctorName}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="min-w-[300px]">
                <Select value={doctorId} onValueChange={(v) => setDoctorId(v ?? "all")}>
                  <SelectTrigger className="h-12 border-[#D9E6F2] bg-white text-base font-medium text-[#0F172A] shadow-sm">
                    <SelectValue placeholder="Filter by doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All doctors</SelectItem>
                    {doctors.map((d) => (
                      <SelectItem key={d.id} value={d.id}>
                        {d.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <motion.div whileHover={{ y: -1, scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outline"
                  className="h-10 border-[#D9E6F2] bg-white text-[#0F172A] shadow-sm hover:bg-[#EEF5FB]"
                  onClick={refreshAppointments}
                  disabled={isPending || isRefreshing}
                >
                  <RefreshCw className={cn("mr-2 size-4", (isPending || isRefreshing) && "animate-spin")} />
                  {isRefreshing ? "Refreshing..." : "Refresh"}
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <Separator className="my-6 bg-[#D9E6F2]" />

        <div className="grid gap-4 md:grid-cols-3">
          <motion.div variants={entrance}>
            <Card className="group rounded-2xl border-[#D9E6F2] bg-white shadow-[0_14px_30px_-24px_rgba(37,99,235,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_32px_-24px_rgba(37,99,235,0.38)]">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-[#0F172A]">
                  <span className="inline-flex size-7 items-center justify-center rounded-md bg-[#EEF5FB] text-[#2563EB]">
                    <Activity className="size-4" />
                  </span>
                  Today&apos;s Quick Stats
                </CardTitle>
                <CardDescription className="text-[#475569]">Live operational snapshot</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-2.5 text-sm">
                <KpiCard label="Scheduled" value={stats.scheduled} tone="slate" />
                <KpiCard label="Arrived" value={stats.arrived} tone="cyan" />
                <KpiCard label="In Consult" value={stats["in-consultation"]} tone="indigo" />
                <KpiCard label="Completed" value={stats.completed} tone="emerald" />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={entrance} className="md:col-span-2">
            <Card className={cn("rounded-2xl border-[#D9E6F2] bg-white shadow-[0_14px_30px_-24px_rgba(37,99,235,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_32px_-24px_rgba(37,99,235,0.38)]", pulseDelay && "status-flash")}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-[#0F172A]">
                  <span className="inline-flex size-7 items-center justify-center rounded-md bg-[#EEF5FB] text-[#2563EB]">
                    <Timer className="size-4" />
                  </span>
                  Delay Trigger Panel
                </CardTitle>
                <CardDescription className="text-[#475569]">
                  Broadcast a delay for the selected doctor and sync updates instantly.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="rounded-xl border border-[#D9E6F2] bg-[#EEF5FB] px-4 py-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E6F2] bg-white px-2.5 py-1 text-[11px] font-medium text-[#2563EB]">
                    <span className="size-1.5 rounded-full bg-[#14B8A6] animate-pulse" />
                    Queue Status
                  </div>
                  <div className="mt-2 text-sm font-medium text-[#475569]">
                    Current delay
                    <span className="ml-2 text-2xl leading-none font-semibold tracking-tight text-[#0F172A]">
                      +{queueStatus?.current_delay_minutes ?? 0}m
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[#475569]">
                    {queueStatus?.last_updated ? `Updated ${format(parseISO(queueStatus.last_updated), "p")}` : "Not set yet"}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "+5 mins", action: () => applyDelay(5) },
                    { label: "+15 mins", action: () => applyDelay(15) },
                    { label: "-5 mins", action: () => applyDelay(-5) },
                    { label: "Reset", action: () => applyDelay(-99999) },
                  ].map((btn) => (
                    <motion.div key={btn.label} whileHover={{ y: -1, scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        variant="outline"
                        className="h-9 border-[#D9E6F2] bg-white text-[#0F172A] shadow-sm hover:bg-[#EEF5FB]"
                        onClick={btn.action}
                        disabled={isPending}
                      >
                        {btn.label}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div variants={entrance} className="mt-6">
          <Card className="rounded-2xl border-[#D9E6F2] bg-white shadow-[0_16px_32px_-24px_rgba(37,99,235,0.35)]">
            <CardHeader className="pb-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg text-[#0F172A]">
                    <CalendarClock className="size-5 text-[#2563EB]" />
                    Today&apos;s Appointments
                  </CardTitle>
                  <CardDescription className="text-[#475569]">
                    Prevent queue drift with clear, real-time operational actions.
                  </CardDescription>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E6F2] bg-[#EEF5FB] px-3 py-1 text-xs font-medium text-[#2563EB]">
                  <span className="size-1.5 rounded-full bg-[#14B8A6] animate-pulse" />
                  {totalActions} actions active today
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {!hasDoctors && (
                <div className="mb-4 rounded-xl border border-[#F59E0B]/30 bg-[#FFFBEB] p-4 text-sm text-[#92400E]">
                  <p className="font-medium">No doctors found in `profiles` yet.</p>
                  <p className="mt-1 text-[#A16207]">Add doctor rows in Supabase, then refresh this page.</p>
                </div>
              )}

              <div className="overflow-x-auto rounded-xl border border-[#D9E6F2] bg-white">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#EEF5FB] hover:bg-[#EEF5FB]">
                      <TableHead className="w-[120px] text-[#475569]">Time</TableHead>
                      <TableHead className="text-[#475569]">Patient</TableHead>
                      <TableHead className="hidden text-[#475569] md:table-cell">Doctor</TableHead>
                      <TableHead className="text-[#475569]">Status</TableHead>
                      <TableHead className="text-right text-[#475569]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="py-12 text-center text-sm text-[#475569]">
                          <div className="mx-auto flex max-w-md flex-col items-center gap-2">
                            <span className="inline-flex size-10 items-center justify-center rounded-full border border-[#D9E6F2] bg-[#EEF5FB] text-[#2563EB]">
                              <CalendarClock className="size-5" />
                            </span>
                            <p className="font-medium text-[#0F172A]">No appointments found for today.</p>
                            <p className="text-xs text-[#475569]">Insert sample records in Supabase to populate this operational table.</p>
                            <Link
                              href="https://supabase.com/dashboard"
                              target="_blank"
                              className={buttonVariants({
                                variant: "outline",
                                className: "mt-2 border-[#D9E6F2] bg-white text-[#2563EB] hover:bg-[#EEF5FB]",
                              })}
                            >
                              Open Supabase Dashboard
                            </Link>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      (isRefreshing ? Array.from({ length: 5 }) : filtered).map((a, idx) => {
                        if (isRefreshing) {
                          return (
                            <TableRow key={`skeleton-${idx}`}>
                              <TableCell><div className="skeleton-shimmer h-5 w-16" /></TableCell>
                              <TableCell><div className="skeleton-shimmer h-5 w-36" /></TableCell>
                              <TableCell className="hidden md:table-cell"><div className="skeleton-shimmer h-5 w-28" /></TableCell>
                              <TableCell><div className="skeleton-shimmer h-6 w-24 rounded-full" /></TableCell>
                              <TableCell className="text-right"><div className="ml-auto skeleton-shimmer h-8 w-24" /></TableCell>
                            </TableRow>
                          );
                        }

                        const row = a as AppointmentRow;
                        const t = parseISO(row.slot_time);
                        return (
                          <TableRow
                            key={row.id}
                            className={cn(
                              "transition-all hover:bg-[#EEF5FB]/70",
                              pulseAppointmentId === row.id && "status-flash"
                            )}
                          >
                            <TableCell className="font-medium text-[#0F172A]">
                              <div className="flex items-center gap-2">
                                <Clock className="size-4 text-[#2563EB]" />
                                {format(t, "p")}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm font-medium text-[#0F172A]">{row.patient?.name ?? "—"}</div>
                              <div className="text-xs text-[#475569]">{row.patient?.phone ?? ""}</div>
                              {(row.purpose || row.illness_details) && (
                                <div className="mt-1 space-y-0.5">
                                  {row.purpose && (
                                    <p className="text-[11px] text-[#2563EB]">
                                      Purpose: <span className="text-[#475569]">{row.purpose}</span>
                                    </p>
                                  )}
                                  {row.illness_details && (
                                    <p className="line-clamp-2 text-[11px] text-[#475569]">
                                      Illness/Details: {row.illness_details}
                                    </p>
                                  )}
                                </div>
                              )}
                            </TableCell>
                            <TableCell className="hidden md:table-cell">
                              <div className="text-sm text-[#475569]">{row.doctor?.name ?? "—"}</div>
                            </TableCell>
                            <TableCell>
                              <StatusChip status={row.status} />
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Link
                                  href={`/track/${row.id}`}
                                  target="_blank"
                                  className={buttonVariants({
                                    size: "sm",
                                    variant: "outline",
                                    className:
                                      "h-8 border-[#D9E6F2] bg-white text-[#0F172A] shadow-sm hover:bg-[#EEF5FB]",
                                  })}
                                >
                                  <ExternalLink className="mr-2 size-4" />
                                  Track
                                </Link>
                                <motion.div whileHover={{ y: -1, scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                                  <Button
                                    size="sm"
                                    className="h-8 bg-[#2563EB] text-white shadow-[0_10px_22px_-16px_rgba(37,99,235,0.8)] hover:bg-[#1D4ED8]"
                                    onClick={() => checkIn(row.id)}
                                    disabled={isPending || row.status !== "scheduled"}
                                  >
                                    <UserCheck className="mr-2 size-4" />
                                    Check-in
                                  </Button>
                                </motion.div>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}

