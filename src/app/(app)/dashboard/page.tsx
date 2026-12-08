"use client";

import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { useAuthStore } from "@/lib/stores/authStore";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { AnomalyAlertBanner } from "@/components/dashboard/AnomalyAlertBanner";
import { PendingDosesWidget } from "@/components/dashboard/PendingDosesWidget";
import { Button } from "@/components/ui/button";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const firstName = user?.name?.split(" ")[0];

  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      {/* Lead: Greeting + Quick Action */}
      <div className="stagger-item flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-meta text-xs uppercase tracking-wider text-muted-foreground">
            {todayLabel}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {getGreeting()}{firstName ? `, ${firstName}` : ""}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Pending medication schedule and live care activity
          </p>
        </div>

        <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
          <Link href="/patients">
            <Users className="h-4 w-4 text-primary" strokeWidth={1.6} />
            Browse patients
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.6} />
          </Link>
        </Button>
      </div>

      <AnomalyAlertBanner />

      {/* Support: Main workspace grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="stagger-item lg:col-span-2">
          <PendingDosesWidget />
        </div>
        <div className="stagger-item lg:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
