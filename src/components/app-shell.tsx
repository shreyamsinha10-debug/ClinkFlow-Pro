"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, UserRound, CalendarClock, Menu, Link2 } from "lucide-react";
import SignOutButton from "./sign-out-button";
import LogoMark from "./logo-mark";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import PartnerLink from "./partner-link";

export default function AppShell({
  role,
  roleLabel,
  children,
}: {
  role: "receptionist" | "doctor" | "patient";
  roleLabel: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navItems = useMemo(() => {
    if (role === "receptionist") {
      return [
        { href: "/receptionist", label: "Command Center", icon: LayoutDashboard },
        { href: "/receptionist/tracking", label: "Tracking Links", icon: Link2 },
        { href: "/book", label: "Guest Booking", icon: CalendarClock },
      ];
    }
    if (role === "doctor") {
      return [{ href: "/doctor", label: "Focus Mode", icon: UserRound }];
    }
    return [
      { href: "/my-appointments", label: "My Appointments", icon: CalendarClock },
      { href: "/my-appointments/account", label: "My Account", icon: UserRound },
    ];
  }, [role]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F8FC] text-[#0F172A]">
      <header className="sticky top-0 z-30 bg-white/78 shadow-[0_1px_0_0_rgba(217,230,242,0.55)] backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <LogoMark />
            <span className="font-semibold tracking-tight text-[#0F172A]">ClinicFlow Pro</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1 rounded-full border border-[#D9E6F2] bg-[#EEF5FB] px-2.5 py-1 text-xs font-medium text-[#2563EB] md:inline-flex">
              <span className="size-1.5 rounded-full bg-[#14B8A6] animate-pulse" />
              {roleLabel}
            </span>
            <SignOutButton />
            <Button
              variant="outline"
              size="sm"
              className="border-[#D9E6F2] bg-white text-[#475569] hover:bg-[#EEF5FB] md:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              <Menu className="size-4" />
            </Button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-7xl flex-1 md:grid-cols-[240px_1fr]">
        <aside
          className={cn(
            "bg-linear-to-b from-white to-[#F8FBFF] p-3 transition-all duration-300 shadow-[inset_-1px_0_0_rgba(217,230,242,0.45)] md:block",
            open ? "block" : "hidden md:block"
          )}
        >
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    active
                      ? "border border-[#D9E6F2] bg-[#EEF5FB] text-[#1D4ED8] shadow-[0_8px_20px_-16px_rgba(37,99,235,0.35)]"
                      : "border border-transparent text-[#475569] hover:border-[#D9E6F2] hover:bg-white hover:text-[#0F172A] hover:shadow-[0_10px_20px_-16px_rgba(37,99,235,0.25)]"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex size-6 items-center justify-center rounded-md transition-all",
                      active
                        ? "bg-white text-[#2563EB]"
                        : "bg-[#EEF5FB] text-[#475569] group-hover:bg-[#E6F0FA] group-hover:text-[#2563EB]"
                    )}
                  >
                    <Icon className="size-3.5 transition-transform group-hover:scale-110" />
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
      <footer className="bg-white/65 shadow-[0_-1px_0_0_rgba(217,230,242,0.45)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-[#475569] md:flex-row md:px-8">
          <p className="font-medium text-[#0F172A]">ClinicFlow Pro • Professional Clinic Operations Platform</p>
          <div className="flex items-center gap-2">
            <p>Realtime queue • role-based access • secure patient tracking</p>
            <PartnerLink compact />
          </div>
        </div>
      </footer>
    </div>
  );
}

