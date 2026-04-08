import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  CalendarCheck2,
  UserCheck2,
  Stethoscope,
  CircleCheckBig,
  CircleX,
} from "lucide-react";

export type AppointmentStatus =
  | "scheduled"
  | "arrived"
  | "in-consultation"
  | "completed"
  | "cancelled";

const meta: Record<
  AppointmentStatus,
  { label: string; icon: React.ComponentType<{ className?: string }>; className: string }
> = {
  scheduled: {
    label: "Scheduled",
    icon: CalendarCheck2,
    className: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
  },
  arrived: {
    label: "Arrived",
    icon: UserCheck2,
    className: "bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300",
  },
  "in-consultation": {
    label: "In consultation",
    icon: Stethoscope,
    className: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
  },
  completed: {
    label: "Completed",
    icon: CircleCheckBig,
    className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  },
  cancelled: {
    label: "Cancelled",
    icon: CircleX,
    className: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
  },
};

export default function StatusChip({ status }: { status: AppointmentStatus }) {
  const Icon = meta[status].icon;
  return (
    <Badge variant="secondary" className={cn("gap-1.5 border-transparent", meta[status].className)}>
      <Icon className="size-3.5" />
      {meta[status].label}
    </Badge>
  );
}

