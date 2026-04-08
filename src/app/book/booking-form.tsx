"use client";

import { useState } from "react";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function BookingForm({ doctors }: { doctors: { id: string; name: string }[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [slotTime, setSlotTime] = useState("");
  const [purpose, setPurpose] = useState("");
  const [illnessDetails, setIllnessDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [trackingUrl, setTrackingUrl] = useState<string | null>(null);
  const selectedDoctor = doctors.find((d) => d.id === doctorId);

  async function onBook(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTrackingUrl(null);

    try {
      if (!slotTime) throw new Error("Please select a slot date and time.");
      if (!doctorId) throw new Error("Please select a doctor.");
      if (!purpose.trim()) throw new Error("Please add appointment purpose.");
      if (!illnessDetails.trim()) throw new Error("Please add illness/details.");
      const response = await fetch("/api/guest-book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          doctorId,
          slotTime,
          purpose,
          illnessDetails,
        }),
      });

      const result = (await response.json()) as
        | { appointmentId: string; email: string; password: string }
        | { error?: string };

      if (!response.ok) {
        const errorMessage = "error" in result ? result.error : undefined;
        throw new Error(errorMessage ?? "Booking failed");
      }

      if (!("appointmentId" in result)) {
        throw new Error("Booking failed");
      }

      const url = `${window.location.origin}/track/${result.appointmentId}`;
      setTrackingUrl(url);
      toast.success("Appointment booked.");
      toast.message(`Patient login created: ${result.email} / ${result.password}. Save these credentials for login.`);
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Booking failed";
      if (message.toLowerCase().includes("already been registered")) {
        toast.error("This email already has an account. Use a different email or login from the Login page.");
      } else {
        toast.error(message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="border-sky-100 bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Guest Appointment Booking</CardTitle>
        <CardDescription>
          Book as guest. Patient account is generated and can be used later to track status and manage future bookings.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={onBook}>
          <div className="space-y-2 md:col-span-2">
            <Label>Patient Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label>Doctor</Label>
            <Select value={doctorId} onValueChange={(v) => setDoctorId(v ?? "")}>
              <SelectTrigger>
                <SelectValue placeholder="Choose doctor">
                  {selectedDoctor ? selectedDoctor.name : "Choose doctor"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {doctors.map((d) => (
                  <SelectItem value={d.id} key={d.id}>
                    {d.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Slot</Label>
            <Input
              type="datetime-local"
              value={slotTime}
              onChange={(e) => setSlotTime(e.target.value)}
              min={format(new Date(), "yyyy-MM-dd'T'HH:mm")}
              required
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Purpose of Visit</Label>
            <Input
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="e.g., Follow-up consultation / fever check"
              required
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Illness / Details / Message</Label>
            <textarea
              value={illnessDetails}
              onChange={(e) => setIllnessDetails(e.target.value)}
              placeholder="Describe symptoms, concerns, or purpose details"
              required
              className="min-h-24 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>
          <div className="md:col-span-2">
            <Button type="submit" className="w-full bg-sky-600 hover:bg-sky-700" disabled={loading}>
              {loading ? <Loader2 className="size-4 animate-spin" /> : "Book Appointment"}
            </Button>
          </div>
        </form>

        {trackingUrl && (
          <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
            <p className="font-medium text-emerald-800">Tracking link ready</p>
            <a className="mt-1 inline-flex items-center gap-1 text-emerald-700 underline" href={trackingUrl}>
              <LinkIcon className="size-4" /> {trackingUrl}
            </a>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

