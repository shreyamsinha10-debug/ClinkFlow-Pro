"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      const supabase = supabaseBrowser();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error("Login failed.");

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userData.user.id)
        .maybeSingle();
      if (profileError) throw profileError;

      toast.success("Signed in");
      if (profile?.role === "receptionist") router.push("/receptionist");
      else if (profile?.role === "doctor") router.push("/doctor");
      else router.push("/my-appointments");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not sign in";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="border-sky-100 bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-slate-900">
          <ShieldCheck className="size-5 text-sky-700" />
          Secure Login
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@clinicflow.dev"
            />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <Button type="submit" className="w-full bg-sky-600 hover:bg-sky-700" disabled={loading}>
            {loading ? <Loader2 className="size-4 animate-spin" /> : "Sign In"}
          </Button>
          <div className="grid gap-2 pt-2 sm:grid-cols-2">
            <Link href="/signup/patient" className={buttonVariants({ variant: "outline", className: "bg-white text-xs" })}>
              Patient Sign Up
            </Link>
            <Link href="/signup/staff-request" className={buttonVariants({ variant: "outline", className: "bg-white text-xs" })}>
              Staff Account Request
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

