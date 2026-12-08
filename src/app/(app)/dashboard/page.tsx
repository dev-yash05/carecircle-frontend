"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRightIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  HeartPulseIcon,
  SparklesIcon,
  UsersIcon,
} from "@/components/icons/heroicons";
import { BlurText } from "@/components/reactbits/BlurText";
import { CountUp } from "@/components/reactbits/CountUp";
import { Magnet } from "@/components/reactbits/Magnet";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { AnomalyAlertBanner } from "@/components/dashboard/AnomalyAlertBanner";
import { PendingDosesWidget } from "@/components/dashboard/PendingDosesWidget";
import { Button } from "@/components/ui/button";
import { getDashboardSummary } from "@/lib/api/dashboard";
import { usePatients } from "@/lib/hooks/usePatients";
import { useAuthStore } from "@/lib/stores/authStore";
import { useDashboardStore } from "@/lib/stores/dashboardStore";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const orgId = user?.organizationId ?? undefined;
  const firstName = user?.name?.split(" ")[0];

  const patientsQuery = usePatients(orgId, 0, 1);
  const dashboardQuery = useQuery({
    queryKey: ["dashboard", orgId],
    queryFn: () => getDashboardSummary(orgId as string),
    enabled: Boolean(orgId),
    staleTime: 60_000,
    retry: false,
  });
  const activityCount = useDashboardStore((s) => s.activity.length);
  const anomalyCount = useDashboardStore((s) => s.anomalies.length);

  const pendingCount = (dashboardQuery.data?.pendingDoses ?? []).filter(
    (d) => d.status === "PENDING",
  ).length;
  const totalPatients = patientsQuery.data?.totalElements ?? 0;

  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <SpotlightCard className="p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-secondary/70 px-3 py-1 text-xs font-medium text-muted-foreground">
              <SparklesIcon className="h-3.5 w-3.5 text-primary" />
              <span className="font-mono-meta uppercase tracking-wider">{todayLabel}</span>
            </div>
            <BlurText
              text={`${getGreeting()}${firstName ? `, ${firstName}` : ""}`}
              className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            />
            <p className="text-sm text-muted-foreground">
              Real-time medication schedule, vital anomalies, and caregiver handoffs
            </p>
          </div>

          <Magnet strength={0.14}>
            <Button asChild size="default" className="rounded-xl shadow-sm">
              <Link href="/patients">
                <UsersIcon className="h-4 w-4" />
                Browse patients
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </Button>
          </Magnet>
        </div>

        {/* Bento KPI Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-border/70 bg-background/70 p-3.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Care profiles</span>
              <UsersIcon className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              <CountUp to={totalPatients} />
            </p>
          </div>

          <div className="rounded-xl border border-border/70 bg-background/70 p-3.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Pending doses</span>
              <ClockIcon className="h-4 w-4 text-warning" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              <CountUp to={pendingCount} />
            </p>
          </div>

          <div className="rounded-xl border border-border/70 bg-background/70 p-3.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Live updates</span>
              <HeartPulseIcon className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              <CountUp to={activityCount} />
            </p>
          </div>

          <div className="rounded-xl border border-border/70 bg-background/70 p-3.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Active alerts</span>
              <ExclamationTriangleIcon
                className={anomalyCount > 0 ? "h-4 w-4 text-destructive" : "h-4 w-4 text-muted-foreground"}
              />
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              <CountUp to={anomalyCount} />
            </p>
          </div>
        </div>
      </SpotlightCard>

      <AnomalyAlertBanner />

      {/* Main Bento Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="stagger-item lg:col-span-7">
          <PendingDosesWidget />
        </div>
        <div className="stagger-item lg:col-span-5">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
