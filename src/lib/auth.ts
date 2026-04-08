import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";

export type AppRole = "doctor" | "receptionist" | "patient";

export async function getSessionProfile() {
  const supabase = await supabaseServer();
  const { data: authData } = await supabase.auth.getUser();

  if (!authData.user) return { user: null, profile: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("id,role,name,phone")
    .eq("id", authData.user.id)
    .maybeSingle();

  return { user: authData.user, profile };
}

export async function requireRole(roles: AppRole[], fallback = "/login") {
  const { user, profile } = await getSessionProfile();

  if (!user || !profile || !roles.includes(profile.role as AppRole)) {
    redirect(fallback);
  }

  return { user, profile };
}

