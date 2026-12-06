"use client";

import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { AnomalyAlertBanner } from "@/components/dashboard/AnomalyAlertBanner";
import { PendingDosesWidget } from "@/components/dashboard/PendingDosesWidget";

export default function DashboardPage() {
  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
          {todayLabel}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Pending medication schedule and live care activity
        </p>
      </div>

      <AnomalyAlertBanner />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PendingDosesWidget />
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
