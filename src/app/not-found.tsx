import Link from "next/link";
import LogoMark from "@/components/logo-mark";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mesh-bg flex min-h-screen items-center justify-center px-4">
      <div className="glass-card max-w-md rounded-2xl p-8 text-center">
        <div className="mx-auto mb-4 w-fit">
          <LogoMark />
        </div>
        <h1 className="text-2xl font-semibold text-foreground">Page Not Found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you requested does not exist or was moved.
        </p>
        <Link href="/" className={buttonVariants({ className: "mt-6 bg-primary text-primary-foreground" })}>
          Return to Home
        </Link>
      </div>
    </main>
  );
}

