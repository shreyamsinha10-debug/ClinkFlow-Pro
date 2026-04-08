import Link from "next/link";
import { format, parseISO, startOfDay, endOfDay } from "date-fns";
import { ExternalLink } from "lucide-react";
import AppShell from "@/components/app-shell";
import { requireRole } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ReceptionistTrackingPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  await requireRole(["receptionist"]);
  const supabase = await supabaseServer();

  const params = await searchParams;
  const view = params.view === "upcoming" || params.view === "all" ? params.view : "today";
  const todayStart = startOfDay(new Date()).toISOString();
  const todayEnd = endOfDay(new Date()).toISOString();

  let query = supabase
    .from("appointments")
    .select(
      "id,slot_time,status,patient:profiles!appointments_patient_id_fkey(name),doctor:profiles!appointments_doctor_id_fkey(name)"
    )
    .order("slot_time", { ascending: true });

  if (view === "today") {
    query = query.gte("slot_time", todayStart).lte("slot_time", todayEnd);
  } else if (view === "upcoming") {
    query = query.gt("slot_time", todayEnd);
  }

  const { data, error } = await query;

  if (error) throw error;

  const rows = (data ?? []).map((a) => {
    const patient = Array.isArray(a.patient) ? a.patient[0] : a.patient;
    const doctor = Array.isArray(a.doctor) ? a.doctor[0] : a.doctor;
    return {
      id: a.id,
      slot_time: a.slot_time,
      status: a.status,
      patientName: patient?.name ?? "Patient",
      doctorName: doctor?.name ?? "Doctor",
    };
  });

  return (
    <AppShell role="receptionist" roleLabel="Receptionist">
      <main className="mesh-bg min-h-screen px-4 py-8 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Card className="border-sky-100 bg-white">
            <CardHeader>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Tracking Links</CardTitle>
                  <CardDescription>
                    Share any patient tracker quickly with one click.
                  </CardDescription>
                </div>
                <div className="inline-flex rounded-lg border border-sky-100 bg-sky-50 p-1">
                  {[
                    { key: "today", label: "Today" },
                    { key: "upcoming", label: "Upcoming" },
                    { key: "all", label: "All" },
                  ].map((item) => (
                    <Link
                      key={item.key}
                      href={`/receptionist/tracking?view=${item.key}`}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                        view === item.key
                          ? "bg-white text-sky-700 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-lg border border-sky-100">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-sky-50/60">
                      <TableHead>Time</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Tracking</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="py-8 text-center text-sm text-slate-500">
                          No appointments for today.
                        </TableCell>
                      </TableRow>
                    ) : (
                      rows.map((row) => (
                        <TableRow key={row.id}>
                          <TableCell>{format(parseISO(row.slot_time), "p")}</TableCell>
                          <TableCell>{row.patientName}</TableCell>
                          <TableCell>{row.doctorName}</TableCell>
                          <TableCell className="capitalize">{row.status}</TableCell>
                          <TableCell className="text-right">
                            <Link
                              href={`/track/${row.id}`}
                              target="_blank"
                              className={buttonVariants({ size: "sm", variant: "outline", className: "bg-white" })}
                            >
                              <ExternalLink className="mr-2 size-4" />
                              Open
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </AppShell>
  );
}

