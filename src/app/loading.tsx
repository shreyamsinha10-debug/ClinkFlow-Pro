import LogoMark from "@/components/logo-mark";

export default function Loading() {
  return (
    <main className="mesh-bg flex min-h-screen items-center justify-center">
      <div className="glass-card rounded-2xl px-8 py-6 text-center">
        <div className="mx-auto mb-3 w-fit animate-float-soft">
          <LogoMark />
        </div>
        <p className="text-sm text-muted-foreground">Loading ClinicFlow Pro workspace...</p>
      </div>
    </main>
  );
}

