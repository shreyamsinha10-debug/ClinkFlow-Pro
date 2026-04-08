import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

type GuestBookPayload = {
  name: string;
  phone: string;
  email: string;
  doctorId: string;
  slotTime: string;
  purpose: string;
  illnessDetails: string;
};

function randomPassword() {
  return Math.random().toString(36).slice(2, 10) + "A1!";
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<GuestBookPayload>;
    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const email = body.email?.trim().toLowerCase();
    const doctorId = body.doctorId?.trim();
    const slotTime = body.slotTime?.trim();
    const purpose = body.purpose?.trim();
    const illnessDetails = body.illnessDetails?.trim();

    if (!name || !phone || !email || !doctorId || !slotTime || !purpose || !illnessDetails) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const slotIso = new Date(slotTime).toISOString();
    if (Number.isNaN(new Date(slotIso).getTime())) {
      return NextResponse.json({ error: "Invalid slot date/time." }, { status: 400 });
    }

    const supabase = supabaseAdmin();
    const password = randomPassword();

    const { data: created, error: createErr } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: false,
      user_metadata: { full_name: name, phone },
    });
    if (createErr || !created.user) {
      const message = createErr?.message ?? "Could not create patient account.";
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const userId = created.user.id;

    const { error: profileError } = await supabase.from("profiles").upsert(
      {
        id: userId,
        role: "patient",
        name,
        phone,
      },
      { onConflict: "id" }
    );
    if (profileError) {
      return NextResponse.json({ error: `Profile save failed: ${profileError.message}` }, { status: 400 });
    }

    const { data: appt, error: apptError } = await supabase
      .from("appointments")
      .insert({
        patient_id: userId,
        doctor_id: doctorId,
        slot_time: slotIso,
        status: "scheduled",
        purpose,
        illness_details: illnessDetails,
      })
      .select("id")
      .single();

    if (apptError || !appt) {
      return NextResponse.json(
        { error: `Appointment save failed: ${apptError?.message ?? "Unknown error"}` },
        { status: 400 }
      );
    }

    return NextResponse.json({
      appointmentId: appt.id,
      email,
      password,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Booking failed unexpectedly.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

