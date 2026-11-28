export type Language = "gu" | "hi" | "en";

export type TabId =
  | "home"
  | "medicines"
  | "prescription"
  | "health-info"
  | "doctors"
  | "profile";

export type MealTiming = "before_meal" | "after_meal" | "with_meal" | "anytime";

export interface MedicineReminder {
  id: string;
  name: string;
  dosage: string;
  time: string; // HH:MM 24h
  mealTiming: MealTiming;
  notes?: string;
  takenToday: boolean;
  lastTakenDate?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: Record<Language, string>;
  clinic: Record<Language, string>;
  city: string;
  languages: string[];
  experienceYears: number;
  feeInr: number;
  modes: Array<"clinic" | "video">;
  avatar: string;
  nextSlots: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  clinic: string;
  date: string;
  time: string;
  mode: "clinic" | "video";
  reason: string;
  status: "confirmed" | "cancelled";
}

export interface UserProfile {
  name: string;
  age: string;
  location: string;
  bloodGroup: string;
  conditions: string;
  allergies: string;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactPhone: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
  includeMedicalDisclaimer?: boolean;
  suggestedMedicine?: {
    name: string;
    dosage: string;
    time: string;
    mealTiming: MealTiming;
    notes?: string;
  };
  medicineAdded?: boolean;
}

export interface PrescriptionMedicineItem {
  name: string;
  dosage: string;
  simpleExplanation: string;
  whenToTake: string;
  suggestedTime24h: string;
  mealTiming: MealTiming;
  precaution: string;
}

export interface PrescriptionAnalysis {
  overview: string;
  medicines: PrescriptionMedicineItem[];
  doctorNote: string;
}

export interface HealthTopic {
  id: string;
  category: "everyday" | "chronic" | "prevention";
  title: Record<Language, string>;
  summary: Record<Language, string>;
  keySteps: Record<Language, string[]>;
  whenToSeeDoctor: Record<Language, string>;
}
