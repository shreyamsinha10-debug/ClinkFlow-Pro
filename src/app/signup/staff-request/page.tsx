"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Mail, Send } from "lucide-react";
import LogoMark from "@/components/logo-mark";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PartnerLink from "@/components/partner-link";

const CONTACT_EMAIL = "contact@dertzinfotech.com";

export default function StaffRequestPage() {
  const [name, setName] = useState("");
  const [clinicName, setClinicName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("receptionist");
  const [message, setMessage] = useState("");

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`ClinicFlow Staff Account Request - ${role}`);
    const body = encodeURIComponent(
      `Name: ${name}\nClinic: ${clinicName}\nRole Requested: ${role}\nEmail: ${email}\nPhone: ${phone}\nDetails: ${message}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }, [name, clinicName, role, email, phone, message]);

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
        <div className="mx-auto max-w-2xl">
          <Card className="border-sky-100 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Mail className="size-5 text-sky-700" />
                Staff Account Request
              </CardTitle>
              <CardDescription>
                Receptionist/Doctor signups are verified by backend team. Submit details and we will create the account.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Clinic Name</Label>
                  <Input value={clinicName} onChange={(e) => setClinicName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Role Requested</Label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none"
                  >
                    <option value="receptionist">Receptionist</option>
                    <option value="doctor">Doctor</option>
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Details / Message</Label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-24 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none"
                    placeholder="Any additional details for account setup"
                  />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a href={mailto} className={buttonVariants({ className: "bg-sky-600 text-white hover:bg-sky-700" })}>
                  <Send className="mr-2 size-4" />
                  Send Request Email
                </a>
                <a className="text-sm text-sky-700 underline" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t border-sky-100 bg-white/70">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 text-xs text-slate-600 md:px-8">
          <p>ClinicFlow Pro • Staff onboarding by backend verification</p>
          <div className="flex items-center gap-2">
            <p>Requests route to {CONTACT_EMAIL}</p>
            <PartnerLink compact />
          </div>
        </div>
      </footer>
    </div>
  );
}

