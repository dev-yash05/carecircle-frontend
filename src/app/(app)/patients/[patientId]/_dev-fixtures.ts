import type { Patient } from "@/lib/api/patients";

export type DevFixtureMode = "live" | "demo" | "worst" | "empty" | "one";

export const DEV_PATIENT_FIXTURES: Record<Exclude<DevFixtureMode, "live">, Patient> = {
  demo: {
    id: "dev-demo",
    name: "Eleanor Vance",
    dateOfBirth: "1948-05-14",
    bloodGroup: "O+",
    allergies: ["Penicillin", "Latex"],
    notes: "Prefers morning medications with warm water after breakfast.",
  },
  worst: {
    id: "dev-worst",
    name: "🦊 Aleksandra Wiśniewska-Kowalczyk-Montgomery III",
    dateOfBirth: "2025-11-01",
    bloodGroup: "AB-",
    allergies: [
      "Penicillin",
      "Sulfonamides-and-trimethoprim-combination-antibiotics",
      "Latex",
      "Peanuts",
      "Shellfish",
      "Iodinated Contrast Dye",
      "Aspirin",
    ],
    notes:
      "Đặng Thị Ngọc Hân — Monitor blood pressure 2× daily. Avoid NSAIDs; <script>alert(1)</script> &amp; **bold** literal check. " +
      "Patient reports mild dizziness when standing quickly in the morning; ensure hydration before administering Lisinopril 10 mg and Metformin 500 mg with food.",
  },
  empty: {
    id: "dev-empty",
    name: "",
    dateOfBirth: "",
    bloodGroup: null,
    allergies: [],
    notes: null,
  },
  one: {
    id: "dev-one",
    name: "J",
    dateOfBirth: "2025-11-01",
    bloodGroup: null,
    allergies: ["Dust"],
    notes: null,
  },
};
