"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  BeakerIcon,
  CheckIcon,
  DocumentTextIcon,
  HeartPulseIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
} from "@/components/icons/heroicons";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { CountUp } from "@/components/reactbits/CountUp";
import { Magnet } from "@/components/reactbits/Magnet";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { Button } from "@/components/ui/button";

const coreFeatures = [
  {
    title: "Medication schedule",
    description:
      "Log every dose with timestamps, caregiver attribution, and conflict protection so nothing is given twice.",
    icon: BeakerIcon,
    span: "md:col-span-2",
    bullets: ["Scheduled dose timeline", "Duplicate-dose safeguard"],
  },
  {
    title: "Vitals tracking",
    description:
      "Record blood pressure, glucose, SpO₂, and temperature with automatic flagging when readings drift out of range.",
    icon: HeartPulseIcon,
    span: "md:col-span-1",
    bullets: ["Out-of-range alerts", "Trend charts"],
  },
  {
    title: "Role-scoped access",
    description:
      "Separate permissions for family admins, active caregivers, and read-only relatives.",
    icon: ShieldCheckIcon,
    span: "md:col-span-1",
    bullets: ["Admin, caregiver, viewer", "Org isolation"],
  },
  {
    title: "Live handoffs",
    description:
      "See dose confirmations and vital entries appear across every family member's screen in real time.",
    icon: UsersIcon,
    span: "md:col-span-2",
    bullets: ["WebSocket live feed", "Shared shift visibility"],
  },
  {
    title: "Doctor-ready reports",
    description:
      "Export clean PDF summaries of recent vitals and medication adherence before clinic visits.",
    icon: DocumentTextIcon,
    span: "md:col-span-1",
    bullets: ["One-click PDF export", "Full audit trail"],
  },
  {
    title: "Hardened sessions",
    description:
      "Google OAuth sign-in backed by HttpOnly session cookies and server-enforced access checks.",
    icon: LockClosedIcon,
    span: "md:col-span-2",
    bullets: ["HttpOnly cookie auth", "Zero client token storage"],
  },
];

const previewDoses = [
  {
    time: "08:00",
    name: "Lisinopril 10 mg",
    detail: "Given by Maya",
    status: "Given",
    dotClass: "bg-accent",
    badgeClass: "text-emerald-700 bg-emerald-500/12 dark:text-emerald-300",
  },
  {
    time: "13:00",
    name: "Metformin 500 mg",
    detail: "With lunch · Due in 25 min",
    status: "Pending",
    dotClass: "bg-warning",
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
    <AuroraBackground className="min-h-[100svh] text-foreground">
      {/* Floating Glass Navbar */}
      <header className="sticky top-0 z-40 px-4 pt-[calc(0.75rem+env(safe-area-inset-top,0px))] sm:px-6">
        <div className="glass-chrome mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-border/80 px-4 shadow-sm sm:h-16">
          <Link href="/" className="pressable inline-flex items-center gap-2.5 rounded-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-sm">
              <HeartPulseIcon className="h-[18px] w-[18px]" />
            </span>
            <span className="text-base font-semibold tracking-tight text-foreground">
              CareCircle
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground sm:flex">
            <a href="#capabilities" className="transition-colors hover:text-foreground">
              Capabilities
            </a>
            <a href="#workflow" className="transition-colors hover:text-foreground">
              Workflow
            </a>
            <Link href="/login" className="transition-colors hover:text-foreground">
              Sign in
            </Link>
          </nav>

          <Magnet strength={0.12}>
            <Button asChild size="sm" className="rounded-xl">
              <Link href="/login">
                Open workspace
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </Magnet>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/85 px-3.5 py-1.5 text-xs font-medium shadow-sm">
              <SparklesIcon className="h-3.5 w-3.5 text-primary" />
              <ShinyText text="Connected Family Caregiving" />
            </div>

            <BlurText
              text="Coordinate daily care without guesswork."
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            />

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              One calm, real-time workspace for family members and caregivers to track
              medication doses, spot vital anomalies early, and share seamless handoffs.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Magnet strength={0.14}>
                <Button asChild size="lg" className="rounded-xl shadow-md shadow-primary/20">
                  <Link href="/login">
                    Get started with Google
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </Button>
              </Magnet>
              <Button asChild variant="outline" size="lg" className="rounded-xl">
                <a href="#capabilities">Explore features</a>
              </Button>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-border/70 pt-6">
              <div>
                <p className="text-2xl font-semibold text-foreground sm:text-3xl">
                  <CountUp to={500} suffix="+" />
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">Families coordinating</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground sm:text-3xl">
                  <CountUp to={24} suffix="/7" />
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">Live handoff sync</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground sm:text-3xl">
                  <CountUp to={100} suffix="%" />
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">Role-scoped records</p>
              </div>
            </div>
          </div>

          {/* Interactive Bento Preview */}
          <div className="lg:col-span-5">
            <SpotlightCard className="p-6">
              <div className="flex items-center justify-between border-b border-border/70 pb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Today&apos;s Care Feed
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-foreground">
                    Eleanor Vance · Room 2
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Synced
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {previewDoses.map((dose) => (
                  <div
                    key={dose.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/70 p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dose.dotClass}`} />
                      <div>
                        <p className="text-sm font-medium text-foreground">{dose.name}</p>
                        <p className="text-xs text-muted-foreground">{dose.detail}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-medium ${dose.badgeClass}`}>
                        {dose.status}
                      </span>
                      <p className="font-mono-meta mt-1 text-[11px] text-muted-foreground">
                        {dose.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Bento Features Grid */}
      <section id="capabilities" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="font-mono-meta text-xs uppercase tracking-wider text-primary">
            Capabilities
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Everything a care circle needs, in one calm grid
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {coreFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <SpotlightCard key={feature.title} className={`p-6 ${feature.span}`}>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {feature.bullets.map((b) => (
                    <li
                      key={b}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-secondary/60 px-2.5 py-1 text-xs font-medium text-foreground"
                    >
                      <CheckIcon className="h-3.5 w-3.5 text-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer id="workflow" className="border-t border-border/70 bg-card/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>CareCircle — Remote family caregiving coordination</p>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-foreground">
              Sign in
            </Link>
            <a href="#capabilities" className="hover:text-foreground">
              Capabilities
            </a>
          </div>
        </div>
      </footer>
    </AuroraBackground>
  );
}
