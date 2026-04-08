import AppShell from "@/components/app-shell";
import { requireRole } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase/server";
import AccountForm from "./profile-form";

export const dynamic = "force-dynamic";

export default async function PatientAccountPage() {
  const { profile } = await requireRole(["patient"]);
  const supabase = await supabaseServer();

  const { data: latestProfile, error } = await supabase
    .from("profiles")
    .select("id,name,phone")
    .eq("id", profile.id)
    .maybeSingle();

  if (error) throw error;

  return (
    <AppShell role="patient" roleLabel="Patient">
      <main className="mx-auto w-full max-w-3xl px-4 py-8 md:px-8">
        <AccountForm
          profile={{
            id: profile.id,
            name: latestProfile?.name ?? profile.name ?? "",
            phone: latestProfile?.phone ?? profile.phone ?? "",
          }}
        />
      </main>
    </AppShell>
  );
}

