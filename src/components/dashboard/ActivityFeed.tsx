"use client";

import Link from "next/link";
import { Activity, AlertTriangle, CheckCircle2, Heart, XCircle } from "lucide-react";
import { useDashboardStore } from "@/lib/stores/dashboardStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function timeAgo(timestamp: string) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "just now";

  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / 60_000);
  const hours = Math.floor(diffMs / 3_600_000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  return `${hours}h ago`;
}

function iconForType(type: string) {
  if (type === "DOSE_MARKED") {
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" strokeWidth={1.6} />;
  }
  if (type === "DOSE_MISSED") {
    return <XCircle className="h-4 w-4 shrink-0 text-destructive" strokeWidth={1.6} />;
  }
  if (type === "VITAL_RECORDED") {
    return <Heart className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.6} />;
  }
  if (type.includes("ANOMALY")) {
    return <AlertTriangle className="h-4 w-4 shrink-0 text-destructive" strokeWidth={1.6} />;
  }
  return <Activity className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.6} />;
}

export function ActivityFeed() {
  const activity = useDashboardStore((state) => state.activity);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
            <Activity className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <CardTitle className="truncate text-base font-semibold">Live activity</CardTitle>
            <p className="truncate text-xs text-muted-foreground">Real-time care feed</p>
          </div>
        </div>
        {activity.length > 0 ? (
          <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary"
            aria-label="Connected"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Live
          </span>
        ) : null}
      </CardHeader>

      <CardContent>
        {activity.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
            <p className="font-medium text-foreground/80">Waiting for updates</p>
            <p className="mt-1 text-xs">Caregiver actions will appear here in real time</p>
          </div>
        ) : (
          <div className="max-h-80 space-y-2 overflow-y-auto overscroll-contain pr-1">
            {activity.map((item) => {
              const isAnomaly = item.type.includes("ANOMALY");
              const href = item.patientId
                ? `/patients/${item.patientId}/${isAnomaly ? "vitals" : "doses"}`
                : "/patients";

              return (
                <Link
                  key={item.id}
                  href={href}
                  className={[
                    "pressable block rounded-xl border p-3 transition-colors duration-150 hover:bg-secondary/50",
                    isAnomaly
                      ? "border-destructive/30 bg-destructive/5"
                      : "border-border/80 bg-background/60",
                  ].join(" ")}
                >
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <span className="mt-0.5 shrink-0">{iconForType(item.type)}</span>
                      <div className="min-w-0 flex-1">
                        <p className="break-words text-sm font-medium leading-snug text-foreground">
                          {item.label}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          {item.patientName ?? "Unknown patient"}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-meta shrink-0 text-[11px] text-muted-foreground">
                      {timeAgo(item.timestamp)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
