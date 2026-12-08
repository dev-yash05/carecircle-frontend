"use client";

import Link from "next/link";
import { ChevronRightIcon, HeartIcon } from "@/components/icons/heroicons";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import type { Patient } from "@/lib/api/patients";

function getAge(dateOfBirth: string) {
  const dob = new Date(dateOfBirth);
  if (Number.isNaN(dob.getTime())) return "-";

  const diff = Date.now() - dob.getTime();
  const ageDate = new Date(diff);
  return String(Math.abs(ageDate.getUTCFullYear() - 1970));
}

export function PatientCard({ patient }: { patient: Patient }) {
  const initials = patient.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((chunk) => chunk[0]?.toUpperCase() ?? "")
    .join("");

  const allergies = patient.allergies ?? [];
  const visibleAllergies = allergies.slice(0, 3);
  const overflow = Math.max(allergies.length - visibleAllergies.length, 0);

  return (
    <Link href={`/patients/${patient.id}`} className="pressable group block h-full">
      <SpotlightCard className="h-full p-5 transition-[border-color,box-shadow] duration-150 ease-[var(--ease-out)] group-hover:border-primary/40 group-hover:shadow-md">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15 text-sm font-semibold text-primary ring-1 ring-primary/20">
                {initials || "P"}
              </div>
              <div className="min-w-0">
                <p className="truncate text-base font-semibold leading-tight text-foreground transition-colors group-hover:text-primary">
                  {patient.name}
                </p>
                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-mono-meta">{getAge(patient.dateOfBirth)} yrs</span>
                  {patient.bloodGroup ? (
                    <>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 font-mono-meta">
                        <HeartIcon className="h-3 w-3 text-primary" />
                        {patient.bloodGroup}
                      </span>
                    </>
                  ) : null}
                </div>
              </div>
            </div>

            <ChevronRightIcon className="h-4 w-4 shrink-0 text-muted-foreground/60 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:text-primary" />
          </div>

          {visibleAllergies.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 border-t border-border/60 pt-3">
              {visibleAllergies.map((allergy) => (
                <Badge key={allergy} variant="warning" className="max-w-full" title={allergy}>
                  <span className="truncate">{allergy}</span>
                </Badge>
              ))}
              {overflow > 0 ? <Badge variant="outline">+{overflow}</Badge> : null}
            </div>
          ) : null}
        </div>
      </SpotlightCard>
    </Link>
  );
}
