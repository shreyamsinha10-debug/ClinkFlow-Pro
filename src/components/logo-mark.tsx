import { HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex size-9 items-center justify-center", className)}>
      <span className="absolute inset-0 rounded-xl bg-linear-to-br from-cyan-400 to-blue-600 shadow-sm" />
      <span className="absolute inset-[2px] rounded-[10px] bg-white/90 dark:bg-slate-950/80" />
      <HeartPulse className="relative z-10 size-4 text-cyan-600 dark:text-cyan-300" />
    </span>
  );
}

