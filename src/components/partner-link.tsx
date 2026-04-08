import Link from "next/link";

export default function PartnerLink({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="https://www.dertzinfotech.com/about"
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-[#D9E6F2] bg-white px-3 py-1 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#EEF5FB]"
    >
      <span className="inline-flex size-5 items-center justify-center rounded-md bg-[#EEF5FB] text-[10px] font-bold text-[#2563EB]">
        DI
      </span>
      {compact ? "Partner: Dertz" : "Partner: Dertz Infotech"}
    </Link>
  );
}

