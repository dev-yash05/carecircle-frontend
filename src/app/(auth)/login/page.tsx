"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { HeartPulse } from "lucide-react";
import { getMe, redirectToGoogleLogin } from "@/lib/api/auth";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from");
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let active = true;

    getMe()
      .then((user) => {
        if (!active) return;
        const destination =
          from && from.startsWith("/")
            ? from
            : user.role === "SUPER_ADMIN" && !user.organizationId
              ? "/superadmin"
              : "/dashboard";
        router.replace(destination);
      })
      .catch(() => {
        if (active) {
          setCheckingSession(false);
        }
      });

    return () => {
      active = false;
    };
  }, [from, router]);

  if (checkingSession) {
    return (
      <div className="h-64 animate-pulse rounded-2xl border border-border bg-card p-8" />
    );
  }

  return (
    <div className="animate-fade-in rounded-2xl border border-border/90 bg-card p-7 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none sm:p-8">
      <div className="mb-8 text-center">
        <Link
          href="/"
          className="pressable mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm"
        >
          <HeartPulse className="h-5 w-5" strokeWidth={1.6} />
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Sign in to CareCircle
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Shared medication schedules, vitals, and caregiver handoffs
        </p>
        {from ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Sign in to return to your previous page
          </p>
        ) : null}
      </div>

      <button
        id="google-sign-in-button"
        onClick={redirectToGoogleLogin}
        className="pressable flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary"
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
        Continue with Google
      </button>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        By signing in you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="h-64 rounded-2xl border border-border bg-card p-8" />
      }
    >
      <LoginContent />
    </Suspense>
  );
}