import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LogoMark from "@/components/logo-mark";
import { buttonVariants } from "@/components/ui/button";
import PartnerLink from "@/components/partner-link";
import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <div className="mesh-bg flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-sky-100/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <LogoMark />
            <span className="font-semibold tracking-tight text-slate-900">ClinicFlow Pro</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" className={buttonVariants({ variant: "outline", className: "bg-white" })}>
              <ArrowLeft className="mr-2 size-4" />
              Home
            </Link>
            <Link href="/book" className={buttonVariants({ className: "bg-sky-600 text-white hover:bg-sky-700" })}>
              Guest Booking
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto flex min-h-full w-full max-w-6xl items-center px-4 py-12 md:px-8">
          <div className="grid w-full gap-8 md:grid-cols-2">
            <div className="glass-card rounded-3xl p-8 shadow-sm">
              <p className="text-xs font-medium tracking-wide text-sky-700 uppercase">
                ClinicFlow Pro Access
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
                Sign in to continue operations
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Receptionist, doctor, and patient portals are role-protected.
                Sign in with your account to access the right workspace.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-700">
                <div className="rounded-lg border border-sky-100 bg-white/80 p-3">
                  Receptionist: command center + delay control
                </div>
                <div className="rounded-lg border border-sky-100 bg-white/80 p-3">
                  Doctor: focus mode with start/end session
                </div>
                <div className="rounded-lg border border-sky-100 bg-white/80 p-3">
                  Patient: appointments + live tracker access
                </div>
              </div>
            </div>
            <LoginForm />
          </div>
        </div>
      </main>

      <footer className="border-t border-sky-100 bg-white/70">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-600 md:flex-row md:px-8">
          <p>ClinicFlow Pro • Secure multi-role sign in</p>
          <div className="flex items-center gap-2">
            <p>Receptionist • Doctor • Patient access control</p>
            <PartnerLink compact />
          </div>
        </div>
      </footer>
    </div>
  );
}

