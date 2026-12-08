/// <reference types="react/canary" />
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Droplets, Pencil } from "lucide-react";
import { useAuthStore } from "@/lib/stores/authStore";
import { usePatient } from "@/lib/hooks/usePatients";
import { cn } from "@/lib/utils";
import { RoleGuard } from "@/components/layout/role-guard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const tabs = [
  { href: "", label: "Overview" },
  { href: "/medications", label: "Medications" },
  { href: "/doses", label: "Doses" },
  { href: "/vitals", label: "Vitals" },
  { href: "/audit", label: "Audit" },
  { href: "/report", label: "Report" },
];

function getAge(dateOfBirth: string) {
  const dob = new Date(dateOfBirth);
  if (Number.isNaN(dob.getTime())) return "-";
  const diff = Date.now() - dob.getTime();
  const ageDate = new Date(diff);
  return String(Math.abs(ageDate.getUTCFullYear() - 1970));
}

export default function PatientDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ patientId: string }>;
}) {
  const pathname = usePathname();
  const { patientId } = React.use(params);
  const orgId = useAuthStore((state) => state.user?.organizationId ?? undefined);
  const patientQuery = usePatient(orgId, patientId);

  const patient = patientQuery.data;

  return (
    <div className="space-y-5">
      <Link
        href="/patients"
        className="pressable inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
        All patients
      </Link>

      {patientQuery.isLoading || !patient ? (
        <Skeleton className="h-40 rounded-2xl" />
      ) : (
        <Card className="stagger-item">
          <CardContent className="space-y-4 p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/14 text-lg font-semibold text-primary">
                  {patient.name.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {patient.name}
                  </h1>
                  <p className="font-mono-meta mt-0.5 text-xs text-muted-foreground">
                    {getAge(patient.dateOfBirth)} years old
                  </p>
                </div>
              </div>

              <RoleGuard allowed={["ADMIN", "SUPER_ADMIN"]}>
                <Button variant="outline" size="sm">
                  <Pencil className="h-3.5 w-3.5" strokeWidth={1.6} />
                  Edit
                </Button>
              </RoleGuard>
            </div>

            {(patient.bloodGroup || (patient.allergies && patient.allergies.length > 0)) ? (
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                {patient.bloodGroup ? (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-secondary/50 px-2.5 py-1 text-xs font-medium text-foreground">
                    <Droplets className="h-3.5 w-3.5 text-primary" strokeWidth={1.6} />
                    <span className="font-mono-meta">{patient.bloodGroup}</span>
                  </span>
                ) : null}

                {(patient.allergies ?? []).slice(0, 4).map((allergy) => (
                  <Badge key={allergy} variant="warning">
                    ⚠ {allergy}
                  </Badge>
                ))}
              </div>
            ) : null}

            {patient.notes ? (
              <p
                className="text-sm leading-relaxed text-muted-foreground"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {patient.notes}
              </p>
            ) : null}
          </CardContent>
        </Card>
      )}

      {/* Segmented pill tab bar with horizontal scroll-snap on mobile */}
      <div
        className="overflow-x-auto overscroll-x-contain rounded-2xl border border-border/80 bg-secondary/60 p-1"
        style={{ touchAction: "pan-x", scrollSnapType: "x proximity" }}
      >
        <nav aria-label="Patient sections" className="flex min-w-max gap-1">
          {tabs.map((tab) => {
            const tabHref = `/patients/${patientId}${tab.href}`;
            const active = pathname === tabHref;

            return (
              <Link
                key={tab.label}
                href={tabHref}
                aria-current={active ? "page" : undefined}
                style={{ scrollSnapAlign: "start" }}
                className={cn(
                  "pressable tab inline-flex min-h-[38px] items-center justify-center rounded-xl px-3.5 py-1.5 text-sm font-medium transition-[background-color,color,box-shadow] duration-150 ease-[var(--ease-out)]",
                  active
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div>{children}</div>
    </div>
  );
}
