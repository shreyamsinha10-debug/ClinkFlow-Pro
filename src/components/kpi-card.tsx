import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function KpiCard({
  label,
  value,
  tone = "slate",
}: {
  label: string;
  value: string | number;
  tone?: "slate" | "cyan" | "indigo" | "emerald";
}) {
  const toneClass =
    tone === "cyan"
      ? "border-[#D9E6F2] bg-linear-to-br from-[#EEF5FB] to-[#F8FCFF] text-[#0F172A]"
      : tone === "indigo"
        ? "border-[#D9E6F2] bg-linear-to-br from-[#EEF2FF] to-[#F8FAFF] text-[#0F172A]"
        : tone === "emerald"
          ? "border-[#D9E6F2] bg-linear-to-br from-[#ECFDF5] to-[#F4FFFB] text-[#0F172A]"
          : "border-[#D9E6F2] bg-linear-to-br from-white to-[#F8FBFF] text-[#0F172A]";

  const accentClass =
    tone === "cyan"
      ? "bg-[#2563EB]"
      : tone === "indigo"
        ? "bg-[#1D4ED8]"
        : tone === "emerald"
          ? "bg-[#10B981]"
          : "bg-[#475569]";

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative overflow-hidden rounded-xl border px-3 py-3 shadow-[0_8px_20px_-16px_rgba(37,99,235,0.22)] transition-all hover:shadow-[0_18px_32px_-20px_rgba(37,99,235,0.35)]",
        toneClass
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#2563EB]/30 to-transparent" />
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] uppercase tracking-[0.12em] text-[#475569]">{label}</p>
        <span className={cn("size-2 rounded-full", accentClass)} />
      </div>
      <p className="mt-1 text-2xl leading-none font-semibold tracking-tight text-[#0F172A]">{value}</p>
    </motion.div>
  );
}

