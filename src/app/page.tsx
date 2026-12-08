"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  FileText,
  HeartPulse,
  Lock,
  Pill,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const coreFeatures = [
  {
    title: "Medication schedule",
    description:
      "Log every dose with timestamps, caregiver attribution, and conflict protection so nothing is given twice.",
    icon: Pill,
    bullets: ["Scheduled dose timeline", "Duplicate-dose safeguard"],
  },
  {
    title: "Vitals tracking",
    description:
      "Record blood pressure, glucose, SpO₂, and temperature with automatic flagging when readings drift out of range.",
    icon: Activity,
    bullets: ["Out-of-range alerts", "Longitudinal trend charts"],
  },
  {
    title: "Role-scoped access",
    description:
      "Separate permissions for family admins, active caregivers, and read-only relatives.",
    icon: ShieldCheck,
    bullets: ["Admin, caregiver, viewer roles", "Organization isolation"],
  },
  {
    title: "Live handoffs",
    description:
      "See dose confirmations and vital entries appear across every family member's screen in real time.",
    icon: Users,
    bullets: ["WebSocket live feed", "Shared shift visibility"],
  },
  {
    title: "Doctor-ready reports",
    description:
      "Export clean PDF summaries of recent vitals and medication adherence before clinic visits.",
    icon: FileText,
    bullets: ["One-click PDF export", "Full audit trail"],
  },
  {
    title: "Hardened sessions",
    description:
      "Google OAuth sign-in backed by HttpOnly session cookies and server-enforced access checks.",
    icon: Lock,
    bullets: ["HttpOnly cookie auth", "Zero client token storage"],
  },
];

const metricsData = [
  { value: "500+", label: "Families coordinating daily care" },
  { value: "24/7", label: "Live status across caregivers" },
  { value: "100%", label: "Role-enforced medical records" },
];

const trustPoints = [
  "Shared medication timeline with clear given, pending, and missed states",
  "Immediate anomaly banners when a recorded vital crosses clinical thresholds",
  "Complete audit log showing who logged each dose or note and when",
  "Exportable care reports ready for geriatricians and specialists",
];

const previewDoses = [
  {
    time: "08:00",
    name: "Lisinopril 10 mg",
    detail: "Given by Maya",
    status: "Given",
    dotClass: "bg-emerald-600 dark:bg-emerald-400",
    badgeClass: "text-emerald-700 bg-emerald-500/12 dark:text-emerald-300",
  },
  {
    time: "13:00",
    name: "Metformin 500 mg",
    detail: "With lunch · Due in 25 min",
    status: "Pending",
    dotClass: "bg-amber-500",
    badgeClass: "text-amber-800 bg-amber-500/15 dark:text-amber-300",
  },
  {
    time: "20:00",
    name: "Atorvastatin 20 mg",
    detail: "Evening schedule",
    status: "Scheduled",
    dotClass: "bg-muted-foreground/40",
    badgeClass: "text-muted-foreground bg-secondary",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-[100svh] bg-background text-foreground">
      {/* Navigation */}
      <header className="glass-chrome sticky top-0 z-40 border-b border-border/80 pt-[env(safe-area-inset-top,0px)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="pressable inline-flex items-center gap-2.5 rounded-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <HeartPulse className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </span>
            <span className="text-base font-semibold tracking-tight text-foreground">
              CareCircle
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
            <a href="#coordination" className="transition-colors hover:text-foreground">
              Capabilities
            </a>
            <a href="#handoffs" className="transition-colors hover:text-foreground">
              Handoffs
            </a>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/login"
              className="pressable rounded-lg px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Sign in
            </Link>
            <Button asChild size="sm">
              <Link href="/login">Get started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Asymmetric Split Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left: Lead Copy & Actions */}
            <div className="stagger-item lg:col-span-6">
              <h1 className="font-serif-display text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[56px]">
                Coordinate family care without the guesswork
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Track daily medications, vitals, and caregiver handoffs in one
                shared workspace built for families looking after someone at home.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href="/login">
                    Continue with Google
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="#coordination">See how it works</a>
                </Button>
              </div>

              <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span>Trusted by 500+ families · Free for home care</span>
              </p>
            </div>

            {/* Right: Support Live Product Workspace Preview */}
            <div className="stagger-item lg:col-span-6">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_8px_24px_rgba(0,0,0,0.05)] dark:shadow-none sm:p-6">
                {/* Preview header */}
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/12 text-sm font-medium text-primary">
                      EV
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Eleanor Vance</p>
                      <p className="font-mono-meta text-xs text-muted-foreground">
                        78 yrs · Blood group O+
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    Live care log
                  </span>
                </div>

                {/* Preview: Today's medication schedule */}
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-muted-foreground">
                      Today&apos;s medications
                    </p>
                    <p className="font-mono-meta text-xs text-muted-foreground">
                      1 of 3 given
                    </p>
                  </div>

                  <div className="mt-3 space-y-2">
                    {previewDoses.map((dose) => (
                      <div
                        key={dose.time}
                        className="flex items-center justify-between rounded-lg border border-border bg-background/60 px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${dose.dotClass}`}
                            aria-hidden="true"
                          />
                          <span className="font-mono-meta text-xs text-muted-foreground">
                            {dose.time}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {dose.name}
                            </p>
                            <p className="text-xs text-muted-foreground">{dose.detail}</p>
                          </div>
                        </div>
                        <span
                          className={`rounded-md px-2 py-0.5 text-xs font-medium ${dose.badgeClass}`}
                        >
                          {dose.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preview: Latest vitals strip */}
                <div className="mt-5 rounded-lg border border-border bg-secondary/50 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      Latest vitals
                    </span>
                    <span className="font-mono-meta text-xs text-muted-foreground">
                      Logged 11:40
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-3 border-t border-border pt-2.5">
                    <div>
                      <p className="text-xs text-muted-foreground">Blood pressure</p>
                      <p className="font-mono-meta mt-0.5 text-sm font-medium text-foreground">
                        124/78
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">SpO₂</p>
                      <p className="font-mono-meta mt-0.5 text-sm font-medium text-foreground">
                        98%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Heart rate</p>
                      <p className="font-mono-meta mt-0.5 text-sm font-medium text-foreground">
                        72 bpm
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet Metrics Strip */}
        <section className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
            {metricsData.map((m) => (
              <div key={m.label} className="py-6 sm:px-6 sm:py-8 first:sm:pl-0 last:sm:pr-0">
                <p className="font-mono-meta text-2xl font-medium text-foreground sm:text-3xl">
                  {m.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities Grid */}
        <section id="coordination" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              Everything needed for daily care
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Built around the routine a family caregiver actually follows:
              medications, vitals, shift handoffs, and clinic summaries.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-card p-6 transition-colors duration-150 hover:border-foreground/20"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 text-base font-medium text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-border pt-3">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Handoffs & Trust Section */}
        <section id="handoffs" className="border-t border-border bg-card/50">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left: Realistic Activity & Handoff Log */}
              <div className="lg:col-span-6">
                <div className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <p className="text-sm font-medium text-foreground">
                      Recent care log
                    </p>
                    <span className="font-mono-meta text-xs text-muted-foreground">
                      Updated 2m ago
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {[
                      {
                        time: "11:42",
                        event: "Blood pressure recorded (124/78 mmHg)",
                        actor: "David · Caregiver",
                        dot: "bg-primary",
                      },
                      {
                        time: "08:05",
                        event: "Morning Lisinopril 10 mg marked as given",
                        actor: "Maya · Family admin",
                        dot: "bg-emerald-600 dark:bg-emerald-400",
                      },
                      {
                        time: "07:30",
                        event: "Monthly PDF summary exported for Dr. Patel",
                        actor: "Maya · Family admin",
                        dot: "bg-muted-foreground/50",
                      },
                    ].map((row) => (
                      <div
                        key={row.time}
                        className="flex items-start justify-between gap-4 rounded-lg border border-border bg-background/60 px-3.5 py-3"
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${row.dot}`}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {row.event}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {row.actor}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono-meta shrink-0 text-xs text-muted-foreground">
                          {row.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Narrative */}
              <div className="space-y-5 lg:col-span-6">
                <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  Shared visibility for every caregiver
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  When siblings, spouses, and home aides share care across time
                  zones, text threads fall behind. CareCircle keeps one accurate
                  record everyone can trust.
                </p>
                <ul className="space-y-3 pt-1">
                  {trustPoints.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary/12 text-primary">
                        <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Calm CTA Section */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <h2 className="text-2xl font-medium tracking-tight text-foreground">
                Bring your family onto one care schedule
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Sign in with Google to create your family circle, add a patient
                profile, and invite caregivers in minutes.
              </p>
            </div>
            <Button asChild size="lg" className="shrink-0">
              <Link href="/login">
                Continue with Google
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
            <span>CareCircle</span>
            <span>·</span>
            <span>{new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/login" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="/login" className="transition-colors hover:text-foreground">
              Terms
            </Link>
            <Link href="/login" className="transition-colors hover:text-foreground">
              Sign in
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
