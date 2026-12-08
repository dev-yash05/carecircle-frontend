"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Pill } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getDashboardSummary } from "@/lib/api/dashboard";
import type { DoseEvent } from "@/lib/hooks/useDoses";
import { useAuthStore } from "@/lib/stores/authStore";
import { MarkDoseDialog } from "@/components/doses/MarkDoseDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function formatTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "--:--";
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function PendingDosesWidget() {
  const orgId = useAuthStore((state) => state.user?.organizationId ?? undefined);
  const role = useAuthStore((state) => state.user?.role);
  const [selected, setSelected] = useState<(DoseEvent & { patientId: string }) | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const canMark = role === "ADMIN" || role === "CAREGIVER" || role === "SUPER_ADMIN";

  const dashboardQuery = useQuery({
    queryKey: ["dashboard", orgId],
    queryFn: () => getDashboardSummary(orgId as string),
    enabled: Boolean(orgId),
    staleTime: 60_000,
    retry: false,
  });

  const pending = (dashboardQuery.data?.pendingDoses ?? [])
    .filter((item) => item.status === "PENDING")
    .slice(0, 5);

  function openMarkDialog(item: (typeof pending)[number]) {
    setSelected({
      id: item.id,
      medicationName: item.medicationName,
      dosage: item.dosage,
      scheduledAt: item.scheduledAt,
      status: item.status,
      patientId: item.patientId,
    });
    setDialogOpen(true);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-warning/12 text-warning">
            <Pill className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <CardTitle className="truncate text-base font-semibold">Pending doses</CardTitle>
            <p className="truncate text-xs text-muted-foreground">
              {pending.length > 0 ? `${pending.length} awaiting confirmation` : "Up to date"}
            </p>
          </div>
        </div>
        <Link
          href="/patients"
          className="pressable shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/8"
        >
          All patients
        </Link>
      </CardHeader>

      <CardContent className="space-y-2.5">
        {dashboardQuery.isLoading ? (
          <div className="space-y-2.5">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-16 rounded-xl" />
            ))}
          </div>
        ) : null}

        {dashboardQuery.isError ? (
          <div className="rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground">
            Dashboard summary unavailable.{" "}
            <Link href="/patients" className="text-primary hover:underline">
              Browse patients
            </Link>
          </div>
        ) : null}

        {!dashboardQuery.isLoading && !dashboardQuery.isError && pending.length === 0 ? (
          <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-secondary/40 p-4 text-sm">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.6} />
            <div>
              <p className="font-medium text-foreground">All caught up</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                No pending doses scheduled right now
              </p>
            </div>
          </div>
        ) : null}

        {!dashboardQuery.isLoading && !dashboardQuery.isError && pending.length > 0 ? (
          <div className="space-y-2.5">
            {pending.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/90 bg-background/60 p-3.5 transition-colors duration-150 hover:border-foreground/15 hover:bg-secondary/40"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="font-mono-meta shrink-0 rounded-lg bg-secondary px-2.5 py-1 text-xs font-medium text-foreground">
                    {formatTime(item.scheduledAt)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {item.medicationName}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {item.dosage}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Badge variant="warning" className="hidden sm:inline-flex">
                    Pending
                  </Badge>
                  {canMark ? (
                    <Button size="sm" onClick={() => openMarkDialog(item)}>
                      Mark
                    </Button>
                  ) : null}
                  <Link
                    href={`/patients/${item.patientId}/doses`}
                    className="pressable relative inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground before:absolute before:-inset-1"
                    aria-label="Open patient doses"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </CardContent>

      <MarkDoseDialog
        patientId={selected?.patientId ?? ""}
        dose={selected}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </Card>
  );
}
