"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  BloodGroupValues,
  PatientCreateSchema,
  PatientUpdateSchema,
  type PatientCreateInput,
} from "@/lib/schemas/patient.schema";

type FormMode = "create" | "edit";

interface PatientFormProps {
  mode: FormMode;
  initialValues?: Partial<PatientCreateInput>;
  submitLabel?: string;
  onSubmit: (payload: PatientCreateInput) => Promise<void> | void;
}

export function PatientForm({
  mode,
  initialValues,
  submitLabel = mode === "create" ? "Create patient" : "Save changes",
  onSubmit,
}: PatientFormProps) {
  const schema = mode === "create" ? PatientCreateSchema : PatientUpdateSchema;
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<PatientCreateInput>({
    resolver: zodResolver(schema) as Resolver<PatientCreateInput>,
    defaultValues: {
      name: "",
      dateOfBirth: "",
      bloodGroup: undefined,
      notes: "",
      allergies: [],
    },
  });

  const [allergyText, setAllergyText] = useState("");

  useEffect(() => {
    if (!initialValues) return;
    if (initialValues.name) setValue("name", initialValues.name);
    if (initialValues.dateOfBirth) setValue("dateOfBirth", initialValues.dateOfBirth.slice(0, 10));
    if (initialValues.bloodGroup) setValue("bloodGroup", initialValues.bloodGroup as PatientCreateInput["bloodGroup"]);
    if (initialValues.notes) setValue("notes", initialValues.notes);
    if (initialValues.allergies) {
      setValue("allergies", initialValues.allergies);
      setAllergyText(initialValues.allergies.join(", "));
    }
  }, [initialValues, setValue]);

  const notesValue = watch("notes") ?? "";

  return (
    <form className="mt-3 space-y-3 sm:mt-4 sm:space-y-4" onSubmit={handleSubmit(async (values) => onSubmit(values))}>
      <div className="space-y-1.5">
        <Label htmlFor="name">Full name</Label>
        <Input
          id="name"
          maxLength={120}
          placeholder="e.g. Meera Sharma"
          {...register("name")}
        />
        {errors.name ? <p className="text-sm text-destructive">{errors.name.message}</p> : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="dateOfBirth">Date of birth</Label>
          <Input
            id="dateOfBirth"
            type="date"
            className="min-w-0"
            {...register("dateOfBirth")}
          />
          {errors.dateOfBirth ? (
            <p className="text-sm text-destructive">{errors.dateOfBirth.message}</p>
          ) : null}
        </div>

        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="bloodGroup">Blood group</Label>
          <Select
            id="bloodGroup"
            value={watch("bloodGroup") ?? ""}
            onChange={(event) => {
              const value = event.target.value as PatientCreateInput["bloodGroup"] | "";
              setValue("bloodGroup", value || undefined, { shouldValidate: true });
            }}
          >
            <option value="">Select blood group</option>
            {BloodGroupValues.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="allergies">Allergies (comma separated)</Label>
        <Input
          id="allergies"
          value={allergyText}
          onChange={(event) => {
            const raw = event.target.value;
            setAllergyText(raw);
            const next = raw
              .split(",")
              .map((value) => value.trim())
              .filter(Boolean);
            setValue("allergies", next, { shouldValidate: true });
          }}
          placeholder="e.g. Penicillin, Peanuts"
        />
        {errors.allergies ? (
          <p className="text-sm text-destructive">{errors.allergies.message}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="notes">Notes</Label>
          {notesValue.length > 1500 ? (
            <span className="font-mono-meta text-xs tabular-nums text-muted-foreground">
              {notesValue.length}/2000
            </span>
          ) : null}
        </div>
        <Textarea
          id="notes"
          rows={2}
          maxLength={2000}
          className="min-h-[68px] sm:min-h-[88px]"
          placeholder="Anything the care team should know"
          {...register("notes")}
        />
        {errors.notes ? <p className="text-sm text-destructive">{errors.notes.message}</p> : null}
      </div>

      <div className="sticky bottom-0 -mx-4 mt-2 border-t border-border/60 bg-card/95 px-4 pb-1 pt-3 backdrop-blur-sm sm:static sm:mx-0 sm:mt-0 sm:border-t-0 sm:bg-transparent sm:p-0 sm:pt-1">
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
