"use client";

import Link from "next/link";
import { useEffect } from "react";
import LogoMark from "@/components/logo-mark";
import { buttonVariants } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mesh-bg flex min-h-screen items-center justify-center px-4">
      <div className="glass-card max-w-lg rounded-2xl p-8 text-center">
        <div className="mx-auto mb-4 w-fit">
          <LogoMark />
        </div>
        <h1 className="text-2xl font-semibold text-foreground">Something Went Wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We hit an unexpected issue while loading this screen.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button className={buttonVariants({})} onClick={reset}>
            Try Again
          </button>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}

