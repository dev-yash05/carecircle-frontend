"use client";

import { useMemo, useState } from "react";
import { MagnifyingGlassIcon, PlusIcon, XMarkIcon } from "@/components/icons/heroicons";
import { ApiError } from "@/lib/api/client";
import { useAuthStore } from "@/lib/stores/authStore";
import { useCreatePatient, usePatients } from "@/lib/hooks/usePatients";
import type { PatientCreateInput } from "@/lib/schemas/patient.schema";
import { RoleGuard } from "@/components/layout/role-guard";
import { PatientCard } from "@/components/patients/PatientCard";
import { PatientForm } from "@/components/patients/PatientForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toaster";

const PAGE_SIZE = 20;

export default function PatientsPage() {
  const user = useAuthStore((state) => state.user);
  const orgId = user?.organizationId ?? undefined;
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const patientsQuery = usePatients(orgId, page, PAGE_SIZE, search);
  const createPatient = useCreatePatient(orgId);

  const totalElements = patientsQuery.data?.totalElements ?? 0;
  const totalPages = Math.max(1, patientsQuery.data?.totalPages ?? 1);
  const patients = useMemo(() => patientsQuery.data?.content ?? [], [patientsQuery.data?.content]);

  const filteredPatients = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return patients;
    return patients.filter((patient) => patient.name.toLowerCase().includes(term));
  }, [patients, search]);

  async function handleCreate(values: PatientCreateInput) {
    try {
      await createPatient.mutateAsync(values);
      setDialogOpen(false);
      toast.success("Patient created", { description: "The patient profile was added successfully." });
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Unable to create patient";
      toast.error("Create failed", { description: message });
    }
  }

  return (
    <div className="space-y-6">
      <div className="stagger-item flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Patients
          </h1>
          <p className="mt-1 text-sm tabular-nums text-muted-foreground">
            {totalElements} {totalElements === 1 ? "patient" : "patients"} in this family circle
          </p>
        </div>

        <RoleGuard allowed={["ADMIN", "SUPER_ADMIN"]}>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusIcon className="h-4 w-4" />
                Add patient
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <DialogTitle>Add a patient</DialogTitle>
                <DialogDescription>
                  Create a care profile to track medications, doses, and vitals.
                </DialogDescription>
              </DialogHeader>
              <PatientForm mode="create" submitLabel="Create patient" onSubmit={handleCreate} />
            </DialogContent>
          </Dialog>
        </RoleGuard>
      </div>

      <div className="stagger-item relative">
        <MagnifyingGlassIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          enterKeyHint="search"
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(0);
          }}
          placeholder="Search patients by name…"
          className="pl-10 pr-10"
        />
        {search ? (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setPage(0);
            }}
            aria-label="Clear search"
            className="pressable absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <XMarkIcon className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>

      {patientsQuery.isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-36 rounded-2xl" />
          ))}
        </div>
      ) : null}

      {!patientsQuery.isLoading && filteredPatients.length === 0 ? (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-lg">No patients yet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Add patient profiles to track medications, doses, vitals, and notes in one place.</p>
            <RoleGuard allowed={["ADMIN", "SUPER_ADMIN"]}>
              <Button onClick={() => setDialogOpen(true)}>Add your first patient</Button>
            </RoleGuard>
          </CardContent>
        </Card>
      ) : null}

      {!patientsQuery.isLoading && filteredPatients.length > 0 ? (
        <div className="stagger-item grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {filteredPatients.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-2 rounded-2xl border border-border/90 bg-card p-3">
        <Button variant="outline" size="sm" onClick={() => setPage((prev) => Math.max(0, prev - 1))} disabled={page === 0}>
          Previous
        </Button>
        <p className="font-mono-meta text-xs text-muted-foreground">
          Page {page + 1} of {totalPages}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((prev) => Math.min(totalPages - 1, prev + 1))}
          disabled={page + 1 >= totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
