"use client";

import Link from "next/link";
import { AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDashboardStore } from "@/lib/stores/dashboardStore";

export function AnomalyAlertBanner() {
  const anomalies = useDashboardStore((state) => state.anomalies);
  const dismissAnomaly = useDashboardStore((state) => state.dismissAnomaly);

  if (anomalies.length === 0) return null;

  return (
    <div className="space-y-2">
      {anomalies.map((anomaly) => (
        <div
          key={anomaly.id}
          className="flex items-start justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/8 px-4 py-3"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
              strokeWidth={1.5}
            />
            <div>
              <p className="text-sm font-medium text-destructive">
                {anomaly.patientName} · {anomaly.anomalyType}
              </p>
              <Link
                href={`/patients/${anomaly.patientId}/vitals`}
                className="text-xs font-medium text-destructive/80 underline-offset-2 hover:underline"
              >
                View vitals
              </Link>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive hover:bg-destructive/15"
            onClick={() => dismissAnomaly(anomaly.id)}
            aria-label="Dismiss anomaly"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        </div>
      ))}
    </div>
  );
}
