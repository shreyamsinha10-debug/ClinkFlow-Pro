import Link from "next/link";
import PatientSignupForm from "./patient-signup-form";
import LogoMark from "@/components/logo-mark";
import { buttonVariants } from "@/components/ui/button";
import PartnerLink from "@/components/partner-link";

export default function PatientSignupPage() {
  return (
    <div className="mesh-bg flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-sky-100/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <LogoMark />
            <span className="font-semibold tracking-tight text-slate-900">ClinicFlow Pro</span>
          </Link>
          <Link href="/login" className={buttonVariants({ variant: "outline", className: "bg-white" })}>
            Back to Login
          </Link>
        </div>
      </header>
      <main className="flex-1 px-4 py-10 md:px-8">
        <div className="mx-auto max-w-xl">
          <PatientSignupForm />
        </div>
      </main>
      <footer className="border-t border-sky-100 bg-white/70">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 text-xs text-slate-600 md:px-8">
          <p>ClinicFlow Pro • Patient self sign-up</p>
          <div className="flex items-center gap-2">
            <p>Secure onboarding for live tracking and bookings</p>
            <PartnerLink compact />
          </div>
        </div>
      </footer>
    </div>
  );
}

