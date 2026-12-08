/// <reference types="react/canary" />
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftIcon,
  ExclamationCircleIcon,
  HeartIcon,
  PencilSquareIcon,
} from "@/components/icons/heroicons";
import { useAuthStore } from "@/lib/stores/authStore";
import { usePatient } from "@/lib/hooks/usePatients";
import { cn } from "@/lib/utils";
import { RoleGuard } from "@/components/layout/role-guard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DEV_PATIENT_FIXTURES, type DevFixtureMode } from "./_dev-fixtures";

const tabs = [
  { href: "", label: "Overview" },
  { href: "/medications", label: "Medications" },
  { href: "/doses", label: "Doses" },
  { href: "/vitals", label: "Vitals" },
  { href: "/audit", label: "Audit" },
  { href: "/report", label: "Report" },
];

const pluralRules = new Intl.PluralRules("en-US");

function formatAgeLabel(dateOfBirth: string): string {
  if (!dateOfBirth) return "Age unavailable";
  const dob = new Date(dateOfBirth);
  if (Number.isNaN(dob.getTime())) return "Age unavailable";

  const now = new Date();
  let age = now.getUTCFullYear() - dob.getUTCFullYear();
  const monthDiff = now.getUTCMonth() - dob.getUTCMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getUTCDate() < dob.getUTCDate())) {
    age -= 1;
  }
  if (age < 0) return "Age unavailable";

  const unit = pluralRules.select(age) === "one" ? "year" : "years";
  return `${age} ${unit} old`;
}

function getInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "P";

  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    const first = segmenter.segment(trimmed)[Symbol.iterator]().next().value;
    if (first?.segment) {
      return first.segment.toUpperCase();
    }
  }

  const chars = Array.from(trimmed);
  return (chars[0] ?? "P").toUpperCase();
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

  const [devMode, setDevMode] = React.useState<DevFixtureMode>("live");
  const [showAllAllergies, setShowAllAllergies] = React.useState(false);
  const activeTabRef = React.useRef<HTMLAnchorElement | null>(null);

  React.useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const param = new URLSearchParams(window.location.search).get("data") as DevFixtureMode | null;
    if (param && (param === "live" || param in DEV_PATIENT_FIXTURES)) {
      setDevMode(param);
    }
  }, []);

  React.useEffect(() => {
    setShowAllAllergies(false);
  }, [patientId, devMode]);

  React.useEffect(() => {
    activeTabRef.current?.scrollIntoView({
      behavior: "auto",
      inline: "nearest",
      block: "nearest",
    });
  }, [pathname]);

  function handleDevModeChange(mode: DevFixtureMode) {
    setDevMode(mode);
    const url = new URL(window.location.href);
    if (mode === "live") url.searchParams.delete("data");
    else url.searchParams.set("data", mode);
    window.history.replaceState(null, "", url.toString());
  }

  const patient =
    process.env.NODE_ENV === "development" && devMode !== "live"
      ? DEV_PATIENT_FIXTURES[devMode]
      : patientQuery.data;

  const isLoading = devMode === "live" && patientQuery.isLoading;
  const isError = devMode === "live" && patientQuery.isError;

  const allergies = patient?.allergies ?? [];
  const visibleAllergies = showAllAllergies ? allergies : allergies.slice(0, 4);
  const hiddenAllergyCount = Math.max(0, allergies.length - visibleAllergies.length);
  const displayName = patient?.name?.trim() || "Unnamed patient";

  return (
    <div className="space-y-5">
      <Link
        href="/patients"
        className="pressable inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        All patients
      </Link>

      {isLoading ? (
        <Skeleton className="h-40 rounded-2xl" />
      ) : isError || !patient ? (
        <Card className="border-destructive/35 bg-destructive/5">
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div className="flex items-center gap-3 text-sm text-destructive">
              <ExclamationCircleIcon className="h-4 w-4 shrink-0" />
              <span>Unable to load patient details right now.</span>
            </div>
            <Button variant="outline" size="sm" onClick={() => patientQuery.refetch()}>
              Retry
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="stagger-item">
          <CardContent className="space-y-4 p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 flex-1 items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/14 text-lg font-semibold text-primary">
                  {getInitial(patient.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <h1
                    className="text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl"
                    style={{ overflowWrap: "anywhere" }}
                  >
                    {displayName}
                  </h1>
                  <p className="font-mono-meta mt-0.5 text-xs text-muted-foreground">
                    {formatAgeLabel(patient.dateOfBirth)}
                  </p>
                </div>
              </div>

              <RoleGuard allowed={["ADMIN", "SUPER_ADMIN"]}>
                <Button variant="outline" size="sm" className="shrink-0">
                  <PencilSquareIcon className="h-3.5 w-3.5" />
                  Edit
                </Button>
              </RoleGuard>
            </div>

            {(patient.bloodGroup || allergies.length > 0) ? (
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                {patient.bloodGroup ? (
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border/80 bg-secondary/50 px-2.5 py-1 text-xs font-medium text-foreground">
                    <HeartIcon className="h-3.5 w-3.5 text-primary" />
                    <span className="font-mono-meta">{patient.bloodGroup}</span>
                  </span>
                ) : null}

                {visibleAllergies.map((allergy) => (
                  <Badge
                    key={allergy}
                    variant="warning"
                    title={allergy}
                    className="max-w-[230px] sm:max-w-[320px]"
                  >
                    <span className="truncate">⚠ {allergy}</span>
                  </Badge>
                ))}

                {hiddenAllergyCount > 0 ? (
                  <button
                    type="button"
                    onClick={() => setShowAllAllergies(true)}
                    aria-expanded={showAllAllergies}
                    className="pressable inline-flex items-center rounded-md border border-border bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    +{hiddenAllergyCount} more
                  </button>
                ) : allergies.length > 4 ? (
                  <button
                    type="button"
                    onClick={() => setShowAllAllergies(false)}
                    aria-expanded={showAllAllergies}
                    className="pressable inline-flex items-center rounded-md border border-border bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    Show less
                  </button>
                ) : null}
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
        className="relative overflow-x-auto overscroll-x-contain rounded-2xl border border-border/80 bg-secondary/60 p-1"
        style={{ touchAction: "pan-x", scrollSnapType: "x proximity" }}
      >
        <nav aria-label="Patient sections" className="flex min-w-max gap-1 pr-2">
          {tabs.map((tab) => {
            const tabHref = `/patients/${patientId}${tab.href}`;
            const active = pathname === tabHref;

            return (
              <Link
                key={tab.label}
                ref={active ? activeTabRef : undefined}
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

      <div>
        <React.Suspense
          fallback={
            <div className="space-y-4">
              <Skeleton className="h-36 w-full rounded-2xl" />
              <Skeleton className="h-48 w-full rounded-2xl" />
            </div>
          }
        >
          {children}
        </React.Suspense>
      </div>

      {process.env.NODE_ENV === "development" ? (
        <div
          style={{
            position: "fixed",
            bottom: "calc(5.25rem + env(safe-area-inset-bottom, 0px))",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 60,
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
          className="flex items-center gap-0.5 rounded-full border border-neutral-300 bg-neutral-200/95 p-1 shadow-md"
        >
          {(
            [
              { id: "live", label: "Live" },
              { id: "demo", label: "Demo" },
              { id: "worst", label: "Worst case" },
              { id: "empty", label: "Empty" },
              { id: "one", label: "One" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleDevModeChange(item.id)}
              className={
                devMode === item.id
                  ? "rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-900 shadow-sm"
                  : "rounded-full px-2.5 py-1 text-[11px] font-medium text-neutral-600 hover:text-neutral-900"
              }
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
