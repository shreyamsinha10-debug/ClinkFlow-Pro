"use client";

import Link from "next/link";
import { AnimatePresence, animate, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  BellRing,
  Building2,
  CheckCircle2,
  CircleCheckBig,
  CircleDotDashed,
  Clock3,
  GitBranchPlus,
  HeartHandshake,
  MessageCircleHeart,
  Route,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRoundCog,
  UserRoundSearch,
  Users,
} from "lucide-react";
import LogoMark from "@/components/logo-mark";
import PartnerLink from "@/components/partner-link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const fadeUp = {
  initial: { opacity: 0, y: 18, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

export default function PremiumHomepage() {
  const [waitTime, setWaitTime] = useState(9);
  const [activePatients, setActivePatients] = useState(14);
  const [onTime, setOnTime] = useState(87);
  const [activePreview, setActivePreview] = useState<"reception" | "doctor" | "patient">("reception");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });

  useEffect(() => {
    const controls = [
      animate(9, 12, { duration: 2.2, ease: "easeOut", onUpdate: (v) => setWaitTime(Math.round(v)) }),
      animate(14, 18, { duration: 2.4, ease: "easeOut", onUpdate: (v) => setActivePatients(Math.round(v)) }),
      animate(87, 93, { duration: 2.3, ease: "easeOut", onUpdate: (v) => setOnTime(Math.round(v)) }),
    ];
    return () => controls.forEach((c) => c.stop());
  }, []);

  return (
    <div className="mesh-bg relative min-h-screen overflow-hidden bg-[#eaf2ff] text-foreground">
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-linear-to-r from-[#2563EB] via-[#1D4ED8] to-[#14B8A6]"
        style={{ scaleX: progress }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute inset-x-[-20%] top-[-18%] h-[62%] bg-linear-to-r from-[#1E3A8A]/24 via-[#315EEA]/30 to-[#0E9F90]/24 blur-3xl"
          animate={{ x: ["-6%", "6%", "-6%"], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-x-[-22%] top-[6%] h-[52%] bg-linear-to-r from-[#0F2A6A]/20 via-[#274DD4]/28 to-[#0B7E72]/20 blur-3xl"
          animate={{ x: ["8%", "-8%", "8%"], opacity: [0.7, 0.95, 0.7] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -top-20 -left-28 h-[36rem] w-[36rem] rounded-full bg-[#315EEA]/46 blur-[100px]"
          animate={{ x: [0, 42, 0], y: [0, 28, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-12 right-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[#0E9F90]/34 blur-[100px]"
          animate={{ x: [0, -34, 0], y: [0, -24, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-8rem] left-[35%] h-[28rem] w-[28rem] rounded-full bg-[#4F46E5]/28 blur-[95px]"
          animate={{ x: [0, 28, 0], y: [0, -24, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 bg-linear-to-r from-transparent via-[#ffffff]/20 to-transparent"
          animate={{ opacity: [0.35, 0.62, 0.35] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-[#bfd2ee] bg-[#eaf2ff]/82 shadow-[0_10px_30px_-22px_rgba(49,94,234,0.8)] backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <LogoMark />
            <div>
              <p className="text-sm font-semibold tracking-tight text-[#0A1A3A]">ClinicFlow Pro</p>
              <p className="text-xs text-[#496287]">Premium Clinic Operations</p>
            </div>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {["Features", "Workflow", "Operations", "Benefits", "Trust"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-[#496287] transition-colors hover:text-[#0A1A3A]">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className={buttonVariants({
                variant: "outline",
                className: "btn-outline-premium hidden rounded-xl font-medium text-[#0A1A3A] sm:inline-flex",
              })}
            >
              Staff Login
            </Link>
            <Link href="/book" className={buttonVariants({ className: "btn-premium rounded-xl font-semibold text-white transition-all shadow-[0_14px_30px_-18px_rgba(49,94,234,0.85)]" })}>
              Book Demo
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <section className="relative py-16 md:py-24">
          <div className="pointer-events-none absolute inset-y-0 left-1/2 right-1/2 z-0 -ml-[50vw] -mr-[50vw] overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-[#102a57]/14"
              animate={{ opacity: [0.14, 0.2, 0.14] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -left-[28%] top-[-55%] h-[210%] w-[155%] bg-[conic-gradient(from_0deg_at_50%_50%,rgba(37,99,235,0.28),rgba(20,184,166,0.18),rgba(79,70,229,0.2),rgba(37,99,235,0.28))] blur-3xl"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -left-[20%] top-[18%] h-[54%] w-[140%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.42)_0%,rgba(255,255,255,0)_68%)] blur-2xl"
              animate={{ x: ["-4%", "5%", "-4%"], y: ["0%", "4%", "0%"], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute inset-0 opacity-24 [background-image:linear-gradient(90deg,rgba(255,255,255,0.0)_0%,rgba(255,255,255,0.22)_50%,rgba(255,255,255,0.0)_100%)]"
              animate={{ x: ["-60%", "60%", "-60%"] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute inset-0 opacity-12 [background-image:radial-gradient(rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:24px_24px]"
              animate={{ backgroundPositionX: ["0px", "24px", "0px"], backgroundPositionY: ["0px", "12px", "0px"] }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#bfd2ee] bg-white/88 px-3 py-1 text-xs text-[#315EEA] shadow-sm">
                <ShieldCheck className="size-3.5" />
                Trusted by modern clinics and private practices
              </div>

              <h1 className="mt-5 text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#0A1A3A] md:text-[3.6rem]">
                Real-time clinic operations with
                <span className="bg-linear-to-r from-[#315EEA] to-[#12B5A4] bg-clip-text text-transparent"> calm, transparent flow</span>
              </h1>

              <p className="mt-5 max-w-2xl text-[1.05rem] leading-8 text-[#496287]">
                ClinicFlow Pro unifies appointments, front-desk queue control, and doctor workflow in one premium platform built
                for healthcare teams who value precision, trust, and patient confidence.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.div whileHover={{ y: -1, scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                  <Link href="/receptionist" className={buttonVariants({ className: "btn-premium group rounded-xl px-5 font-semibold text-white" })}>
                    Open Receptionist Command Center <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
                  <Link href="/book" className={buttonVariants({ variant: "outline", className: "btn-outline-premium rounded-xl px-5 font-medium text-[#0F172A]" })}>
                    Start Guest Booking
                  </Link>
                </motion.div>
              </div>

              <motion.div
                className="mt-7 flex flex-wrap gap-2"
                initial="initial"
                animate="animate"
                variants={{ initial: {}, animate: { transition: { staggerChildren: 0.06 } } }}
              >
                {["Live delay broadcast", "Doctor focus mode", "Patient visibility", "Enterprise-ready access control"].map((pill) => (
                  <motion.span
                    key={pill}
                    variants={{ initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 } }}
                    className="rounded-full border border-[#cddff0] bg-white/88 px-3 py-1 text-xs font-medium text-[#334155] shadow-sm"
                  >
                    {pill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Users, title: "Reception Desk", text: "Check-ins and queue updates with one-click actions." },
                  { icon: Stethoscope, title: "Doctor Status", text: "Now serving, next patient, and session lifecycle." },
                ].map((card, i) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: 0.15 + i * 0.08 }}
                    whileHover={{ y: -5, scale: 1.01 }}
                    className="float-subtle"
                  >
                    <Card className="premium-card lift h-full rounded-2xl border-[#d9e6f2]">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base text-[#0F172A]">
                          <span className="premium-icon-wrap">
                            <card.icon className="size-4 text-[#2563EB]" />
                          </span>
                          {card.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm leading-6 text-[#475569]">{card.text}</CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.32 }} className="mt-3">
                <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center justify-between text-base text-[#0F172A]">
                      <span className="inline-flex items-center gap-2">
                        <span className="premium-icon-wrap">
                          <Clock3 className="size-4 text-[#2563EB]" />
                        </span>
                        Live Queue Snapshot
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981]">
                        <CircleDotDashed className="size-3.5 animate-spin" />
                        Live
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-xl border border-[#d9e6f2] bg-white/95 p-2.5 text-center">
                        <p className="text-[10px] font-medium tracking-wide text-[#475569] uppercase">Avg Wait</p>
                        <motion.p className="text-lg font-semibold text-[#0F172A]">{waitTime}m</motion.p>
                      </div>
                      <div className="rounded-xl border border-[#d9e6f2] bg-white/95 p-2.5 text-center">
                        <p className="text-[10px] font-medium tracking-wide text-[#475569] uppercase">Active</p>
                        <motion.p className="text-lg font-semibold text-[#0F172A]">{activePatients}</motion.p>
                      </div>
                      <div className="rounded-xl border border-[#d9e6f2] bg-white/95 p-2.5 text-center">
                        <p className="text-[10px] font-medium tracking-wide text-[#475569] uppercase">On Time</p>
                        <motion.p className="text-lg font-semibold text-[#0F172A]">{onTime}%</motion.p>
                      </div>
                    </div>
                    <div className="mt-3 space-y-2 text-xs">
                      {[
                        ["Token A12", "Arrived", "bg-cyan-500"],
                        ["Token A13", "With Doctor", "bg-indigo-500"],
                        ["Token A14", "Leave Now", "bg-slate-500"],
                      ].map((row, idx) => (
                        <motion.div
                          key={row[0]}
                          initial={{ opacity: 0.85 }}
                          animate={{ opacity: [0.9, 1, 0.9] }}
                          transition={{ repeat: Infinity, duration: 2.4, delay: idx * 0.25 }}
                          className="flex items-center justify-between rounded-lg border border-[#d9e6f2] bg-white/92 px-2.5 py-2"
                        >
                          <span className="font-medium text-[#0F172A]">{row[0]}</span>
                          <span className="inline-flex items-center gap-1 text-[#475569]">
                            <span className={cn("size-1.5 rounded-full", row[2])} />
                            {row[1]}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.38 }} className="mt-3">
                <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-[#0F172A]">Doctor Room 2</CardTitle>
                    <CardDescription className="text-xs text-[#475569]">Session in progress</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2 text-xs">
                    <p className="flex items-center justify-between text-[#475569]">
                      <span>Patient</span>
                      <strong className="text-[#0F172A]">Sara Khan</strong>
                    </p>
                    <p className="flex items-center justify-between text-[#475569]">
                      <span>Started</span>
                      <strong className="text-[#0F172A]">10:16 AM</strong>
                    </p>
                    <p className="flex items-center justify-between text-[#475569]">
                      <span>Expected End</span>
                      <strong className="text-[#0F172A]">10:28 AM</strong>
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <motion.section {...fadeUp} className="pt-8 pb-18 md:pt-10 md:pb-20">
          <div className="glass-card rounded-2xl border-[#d9e6f2] px-6 py-6 md:px-8 md:py-7">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                "Built for clinics, polyclinics, and private practices",
                "Reduce queue confusion",
                "Improve front-desk efficiency",
                "Keep doctors focused",
                "Live appointment visibility",
              ].map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ y: -2, scale: 1.01 }}
                  className="rounded-xl border border-[#d9e6f2] bg-white/90 px-4 py-3 text-sm font-medium text-[#334155] shadow-[0_10px_20px_-16px_rgba(49,94,234,0.45)]"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <section id="features" className="py-10">
          <motion.div {...fadeUp} className="mb-6">
            <h2 className="section-title">Platform Modules</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[#475569]">
              Purpose-built capabilities for high-volume outpatient operations and premium patient communication.
            </p>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Users, title: "Receptionist Command Center", desc: "One screen to manage arrivals, delays, and queue visibility." },
              { icon: Stethoscope, title: "Doctor Focus Mode", desc: "Minimal interface for now-serving and session actions." },
              { icon: Activity, title: "Live Queue Tracking", desc: "Patients see updates instantly via secure tracking route." },
              { icon: BellRing, title: "Delay Broadcast System", desc: "Broadcast +5/+15 delay changes with realtime sync." },
              { icon: GitBranchPlus, title: "Walk-in + Appointment Sync", desc: "Blend scheduled and real-world arrivals cleanly." },
              { icon: Route, title: "Smart Token Flow", desc: "Transparent queue movement that reduces confusion and complaints." },
            ].map((f, idx) => (
              <motion.div key={f.title} {...fadeUp} transition={{ delay: idx * 0.04 }}>
                <Card className="premium-card lift h-full rounded-2xl border-[#d9e6f2]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base text-[#0F172A]">
                      <span className="premium-icon-wrap">
                        <f.icon className="size-4 text-[#2563EB]" />
                      </span>
                      {f.title}
                    </CardTitle>
                    <CardDescription className="text-[#475569]">{f.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="workflow" className="py-12">
          <motion.div {...fadeUp} className="mb-6">
            <h2 className="section-title">How It Works</h2>
            <p className="mt-2 text-sm leading-7 text-[#475569]">A simple connected flow from booking to consultation.</p>
          </motion.div>
          <div className="grid gap-3 md:grid-cols-5">
            {[
              "Patient books or walks in",
              "Reception updates queue",
              "Doctor sees live flow",
              "Delays broadcast instantly",
              "Patient remains informed",
            ].map((step, i) => (
              <motion.div key={step} {...fadeUp} transition={{ delay: i * 0.07 }} className="relative">
                <div className="premium-card rounded-xl border-[#d9e6f2] px-4 py-4">
                  <p className="text-xs font-semibold tracking-wide text-[#2563EB] uppercase">Step {i + 1}</p>
                  <p className="mt-1 text-sm leading-6 font-medium text-[#0F172A]">{step}</p>
                </div>
                {i < 4 && <div className="absolute top-1/2 -right-2 hidden h-[2px] w-4 bg-[#c6d9ec] md:block" />}
              </motion.div>
            ))}
          </div>
        </section>

        <section id="operations" className="py-12">
          <motion.div {...fadeUp} className="glass-card rounded-3xl border-[#d9e6f2] p-5 md:p-8">
            <h2 className="section-title">Live Operations Preview</h2>
            <p className="mt-2 text-sm leading-7 text-[#475569]">
              A product-led view of daily appointments, queue pressure, doctor availability, and front desk actions.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { key: "reception", label: "Reception", icon: UserRoundCog },
                { key: "doctor", label: "Doctor", icon: Stethoscope },
                { key: "patient", label: "Patient", icon: UserRoundSearch },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActivePreview(tab.key as "reception" | "doctor" | "patient")}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all",
                    activePreview === tab.key
                      ? "border-[#2563EB]/35 bg-[#2563EB]/12 text-[#1D4ED8]"
                      : "border-[#d9e6f2] bg-white text-[#475569] hover:text-[#0F172A]"
                  )}
                >
                  <tab.icon className="size-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <AnimatePresence mode="wait">
                {activePreview === "reception" && (
                  <motion.div key="reception" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }} className="contents">
                    <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Reception View: Today&apos;s Appointments</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {[
                          ["10:00 AM", "John Carter", "Arrived"],
                          ["10:15 AM", "Sara Khan", "In consultation"],
                          ["11:00 AM", "Rahul Mehta", "Scheduled"],
                        ].map((row) => (
                          <div key={row[1]} className="flex items-center justify-between rounded-lg border border-[#d9e6f2] bg-white/90 p-3 text-sm">
                            <div>
                              <p className="font-medium">{row[1]}</p>
                              <p className="text-xs text-[#475569]">{row[0]}</p>
                            </div>
                            <span className="rounded-full bg-[#EEF5FB] px-2.5 py-1 text-xs font-medium text-[#0F172A]">{row[2]}</span>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                    <div className="grid gap-4">
                      <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Queue Pulse</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <p className="flex items-center justify-between"><span>Current Delay</span><strong>+15 mins</strong></p>
                          <p className="flex items-center justify-between"><span>Active Doctor Rooms</span><strong>4 / 5</strong></p>
                          <p className="flex items-center justify-between"><span>Front Desk Actions</span><strong>27 today</strong></p>
                        </CardContent>
                      </Card>
                      <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Patient Flow Stats</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-2 text-sm">
                          {[
                            ["Avg Wait", "12m"],
                            ["No-show", "4.3%"],
                            ["On-time", "88%"],
                            ["Complaints", "-31%"],
                          ].map((s) => (
                            <div key={s[0]} className="rounded-lg bg-[#EEF5FB] px-3 py-2">
                              <p className="text-[11px] tracking-wide text-[#475569] uppercase">{s[0]}</p>
                              <p className="font-semibold text-[#0F172A]">{s[1]}</p>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </div>
                  </motion.div>
                )}

                {activePreview === "doctor" && (
                  <motion.div key="doctor" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }} className="contents">
                    <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Doctor View: Focus Queue</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 text-sm">
                        <div className="rounded-lg border border-[#d9e6f2] bg-white/90 p-3">
                          <p className="text-xs text-[#475569]">Now Serving</p>
                          <p className="font-semibold text-[#0F172A]">Sara Khan • Started 10:16 AM</p>
                        </div>
                        <div className="rounded-lg border border-[#d9e6f2] bg-white/90 p-3">
                          <p className="text-xs text-[#475569]">Next Up</p>
                          <p className="font-semibold text-[#0F172A]">Rahul Mehta • 10:30 AM</p>
                        </div>
                        <div className="rounded-lg border border-[#d9e6f2] bg-white/90 p-3">
                          <p className="text-xs text-[#475569]">Queue Depth</p>
                          <p className="font-semibold text-[#0F172A]">3 patients waiting</p>
                        </div>
                      </CardContent>
                    </Card>
                    <div className="grid gap-4">
                      <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Session Health</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <p className="flex items-center justify-between"><span>Avg Session</span><strong>11m</strong></p>
                          <p className="flex items-center justify-between"><span>On-time Starts</span><strong>91%</strong></p>
                          <p className="flex items-center justify-between"><span>Carryover Risk</span><strong>Low</strong></p>
                        </CardContent>
                      </Card>
                      <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Action Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <p className="inline-flex items-center gap-2 rounded-md bg-[#EEF5FB] px-2 py-1"><CircleCheckBig className="size-4 text-[#10B981]" /> 8 sessions completed</p>
                          <p className="inline-flex items-center gap-2 rounded-md bg-[#EEF5FB] px-2 py-1"><CircleDotDashed className="size-4 text-[#2563EB]" /> 1 session in progress</p>
                        </CardContent>
                      </Card>
                    </div>
                  </motion.div>
                )}

                {activePreview === "patient" && (
                  <motion.div key="patient" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }} className="contents">
                    <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Patient View: Live Tracker</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 text-sm">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-lg border border-[#d9e6f2] bg-white/90 p-3">
                            <p className="text-xs text-[#475569]">Original Time</p>
                            <p className="font-semibold text-[#0F172A]">10:15 AM</p>
                          </div>
                          <div className="rounded-lg border border-[#d9e6f2] bg-white/90 p-3">
                            <p className="text-xs text-[#475569]">Estimated Time</p>
                            <p className="font-semibold text-[#2563EB]">10:28 AM</p>
                          </div>
                        </div>
                        <div className="rounded-lg border border-[#d9e6f2] bg-white/90 p-3">
                          <p className="text-xs text-[#475569]">People Ahead</p>
                          <p className="font-semibold text-[#0F172A]">2 patients</p>
                        </div>
                      </CardContent>
                    </Card>
                    <div className="grid gap-4">
                      <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Status Progress</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          {["At Home", "Leave Now", "At Clinic", "With Doctor"].map((s, i) => (
                            <div key={s} className={cn("rounded-md px-2 py-1", i < 3 ? "bg-[#2563EB]/12 text-[#1D4ED8]" : "bg-[#EEF5FB] text-[#475569]")}>
                              {s}
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                      <Card className="premium-card rounded-2xl border-[#d9e6f2]">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Confidence Signals</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <p className="flex items-center justify-between"><span>Realtime Delay Feed</span><strong>Active</strong></p>
                          <p className="flex items-center justify-between"><span>Last Sync</span><strong>10 sec ago</strong></p>
                        </CardContent>
                      </Card>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </section>

        <section id="benefits" className="py-12">
          <motion.div {...fadeUp} className="mb-6">
            <h2 className="section-title">Why ClinicFlow Pro</h2>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Reduce front-desk confusion", icon: HeartHandshake },
              { title: "Fewer patient complaints", icon: MessageCircleHeart },
              { title: "Better doctor time usage", icon: Stethoscope },
              { title: "Transparent delay communication", icon: BellRing },
              { title: "Smoother patient experience", icon: Sparkles },
              { title: "Scales across multi-doctor clinics", icon: Building2 },
            ].map((item) => (
              <Card key={item.title} className="premium-card lift rounded-2xl border-[#d9e6f2]">
                <CardContent className="flex items-start gap-3 pt-6">
                  <div className="premium-icon-wrap rounded-lg">
                    <item.icon className="size-4 text-[#2563EB]" />
                  </div>
                  <p className="text-sm leading-6 font-medium text-[#0F172A]">{item.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="trust" className="py-12">
          <motion.div {...fadeUp} className="glass-card rounded-3xl border-[#d9e6f2] p-6 md:p-8">
            <h2 className="section-title">Built for Modern Clinics</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-4">
              {[
                ["97%", "Admin confidence in daily operations"],
                ["35%", "Reduction in queue confusion events"],
                ["28%", "Improvement in consultation timeliness"],
                ["4.8/5", "Staff satisfaction for workflow clarity"],
              ].map((item) => (
                <div key={item[1]} className="premium-card rounded-xl border-[#d9e6f2] px-4 py-4">
                  <p className="text-2xl font-semibold text-[#2563EB]">{item[0]}</p>
                  <p className="mt-1 text-sm leading-6 text-[#475569]">{item[1]}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="py-14">
          <motion.div {...fadeUp} className="relative overflow-hidden rounded-3xl border border-[#d9e6f2] bg-linear-to-br from-[#EEF5FB] to-[#E6F0FA] p-6 text-center md:p-10">
            <div className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full bg-[#2563EB]/12 blur-3xl" />
            <h2 className="text-3xl font-semibold tracking-tight text-[#0F172A]">Run clinic operations with confidence and clarity</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#475569]">
              Bring front desk, doctors, and patients onto one synchronized platform designed for high-trust healthcare environments.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
                <Link href="/book" className={buttonVariants({ className: "btn-premium rounded-xl px-5 font-semibold text-white" })}>
                  Get Started
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
                <Link href="/receptionist" className={buttonVariants({ variant: "outline", className: "btn-outline-premium rounded-xl px-5 font-medium text-[#0F172A]" })}>
                  View Product Preview
                </Link>
              </motion.div>
            </div>
            <p className="mt-3 text-xs text-[#475569]">No flashy gimmicks. Just reliable, premium clinic operations.</p>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-[#d9e6f2] bg-[#EEF5FB]/75">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-10 text-sm md:grid-cols-4 md:px-8">
          <div>
            <div className="inline-flex items-center gap-2">
              <LogoMark />
              <span className="font-semibold text-[#0F172A]">ClinicFlow Pro</span>
            </div>
            <p className="mt-3 text-[#475569]">Premium clinic queue and appointment operations platform.</p>
          </div>
          <FooterCol title="Product" links={["Features", "Workflow", "Live Operations", "Security"]} />
          <FooterCol title="Company" links={["About", "Contact", "Support", "Status"]} />
          <FooterCol title="Legal" links={["Privacy", "Terms", "Compliance", "Data Policy"]} />
          <div className="md:col-span-4">
            <PartnerLink />
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="font-medium text-[#0F172A]">{title}</p>
      <ul className="mt-3 space-y-2 text-[#475569]">
        {links.map((link) => (
          <li key={link} className="transition-colors hover:text-[#0F172A]">
            <a href="#" className="inline-flex items-center gap-1">
              <CheckCircle2 className={cn("size-3.5 text-[#2563EB]/70")} />
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

