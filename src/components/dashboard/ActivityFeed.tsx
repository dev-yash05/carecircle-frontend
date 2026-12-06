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
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" strokeWidth={1.5} />;
  }
  if (type === "DOSE_MISSED") {
    return <XCircle className="h-4 w-4 shrink-0 text-destructive" strokeWidth={1.5} />;
  }
  if (type === "VITAL_RECORDED") {
    return <Heart className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />;
  }
  if (type.includes("ANOMALY")) {
    return <AlertTriangle className="h-4 w-4 shrink-0 text-destructive" strokeWidth={1.5} />;
  }
  return <Activity className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />;
}

export function ActivityFeed() {
  const activity = useDashboardStore((state) => state.activity);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center gap-2.5">
          <Activity className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
          <CardTitle className="text-base font-medium">Live activity</CardTitle>
        </div>
        {activity.length > 0 ? (
          <span
            className="h-1.5 w-1.5 rounded-full bg-primary"
            aria-label="Connected"
          />
        ) : null}
      </CardHeader>

      <CardContent>
        {activity.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
            <p>Activity will appear here in real time</p>
            <p className="mt-1 text-xs">Waiting for live updates</p>
          </div>
        ) : (
          <div className="max-h-80 space-y-2 overflow-auto pr-1">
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
                    "block rounded-lg border p-3 transition-colors duration-150 hover:bg-secondary/50",
                    isAnomaly
                      ? "border-destructive/30 bg-destructive/5"
                      : "border-border bg-background/50",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5">{iconForType(item.type)}</span>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {item.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.patientName ?? "Unknown patient"}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-meta shrink-0 text-xs text-muted-foreground">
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
