import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { supabaseServer } from "@/lib/supabase/server";
import LogoMark from "@/components/logo-mark";
import { buttonVariants } from "@/components/ui/button";
import PartnerLink from "@/components/partner-link";
import BookingForm from "./booking-form";

export const dynamic = "force-dynamic";

export default async function BookPage() {
  const supabase = await supabaseServer();
  const { data: doctors } = await supabase
    .from("profiles")
    .select("id,name")
    .eq("role", "doctor")
    .order("name", { ascending: true });

  return (
    <div className="mesh-bg flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-sky-100/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <LogoMark />
            <span className="font-semibold tracking-tight text-slate-900">ClinicFlow Pro</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" className={buttonVariants({ variant: "outline", className: "hidden sm:inline-flex bg-white" })}>
              Home
            </Link>
            <Link href="/receptionist" className={buttonVariants({ className: "bg-sky-600 text-white hover:bg-sky-700" })}>
              Receptionist
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-8 md:px-8">
        <div className="mx-auto w-full max-w-3xl space-y-4">
          <Link
            href="/"
            className={buttonVariants({ variant: "outline", className: "bg-white text-slate-700 hover:bg-slate-50" })}
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to Home
          </Link>
          <BookingForm doctors={(doctors ?? []).map((d) => ({ id: d.id, name: d.name }))} />
        </div>
      </main>

      <footer className="border-t border-sky-100 bg-white/70">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-600 md:flex-row md:px-8">
          <p>ClinicFlow Pro • Guest booking and live tracking</p>
          <div className="flex items-center gap-2">
            <p>Secure booking • Real-time queue visibility</p>
            <PartnerLink compact />
          </div>
        </div>
      </footer>
    </div>
  );
}

