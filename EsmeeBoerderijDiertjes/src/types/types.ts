import { BunnyMedicine, MedicationStatus, MedicinePurpose } from "./Medicine";
import { DiseaseProtection, VaccinationType } from "./Vaccination";

export type ModalType = "vet" | "vax" | "med" | "treatment" | false;

export type Gender = "Male" | "Female";
export type Race = "Nederlandse Hangoordwerg" | "Kleurdwerg"
| "Vlaamse Reus" | "Duitse Reus" | "Leeuwenkop" | "Rex" | "Franse Hangoor" | "Kruising";
export type RabbitColor = "Wit" | "Zwart" | "Bruin" | "Grijs" | "Blauw" | "Chinchilla" | "Wildkleur" | "Havanna"
  | "Oranje" | "Crème" | "Bont" | "Rus" | "Zilvervos" | "Sallander" | "Siamees" | "Madagascar" | "Otter";

export const VISIT_STATUSES = [
  "Voltooid",
  "Afgerond",
  "Gepland",
] as const;

export type VisitStatus = (typeof VISIT_STATUSES)[number];

export const ADMINISTRATION_METHODS = [
  "Direct in de mond",
  "Met voeding",
  "Door drinkwater",
  "Oogdruppels / Oordruppels",
  "Zalf / Op de huid",
  "Injectie",
  "Overig",
] as const;

export type AdministrationMethod = (typeof ADMINISTRATION_METHODS)[number];

export interface Bunny {
  id: string;
  name: string;
  gender: Gender;
  birth_date: Date;
  race: Race;
  image_url?: string | null;
  color: RabbitColor;
  adoption_day: string;
  medical?: Medical;
  parent_id?: string | null;
}

export interface Medical {
  id: string;
  bunny_id: string;
  user_id?: string;
  castrated?: boolean;
  weight_kg?: number;
  condition?: string;
  dental_status?: string;
  medication?: Medication;
  veterinarian_visits?: Veterinarian;
  vaccinations?: Vaccination;
}

export interface Medication {
  id: string;
  bunny_id: string;
  medical_id: string;
  vet_id?: string
  user_id?: string;
  medicine: BunnyMedicine;
  custom_medicine?: string;
  purpose?: MedicinePurpose[];
  dosage: string;
  frequency: string;
  administration?: AdministrationMethod;
  start_date: string;
  end_date?: string;
  duration_days?: number;
  notes?: string;
  status: MedicationStatus;
}

export interface Vaccination {
  id: string;
  bunny_id: string;
  medical_id: string;
  user_id?: string;
  vet_id?: string
  vaccination: VaccinationType;
  custom_vax?: string;
  DiseaseProtection: DiseaseProtection[];
  administered_date: string;
  valid_until: string;
  batch_number?: string;
  notes?: string;
  reminder_enabled: boolean;
  status: MedicationStatus;
}

export interface Veterinarian {
  id: string;
  bunny_id: string;
  medical_id: string;
  user_id?: string;
  clinic_name: string;
  vet_name?: string;
  visit_date: string;
  reason: string;
  is_annual_checkup: boolean;
  notes?: string;
  status: VisitStatus;
}

export interface BunnyParent {
  id: string;
  bunny_id: string;
  gender: Gender;
  birth_date?: Date;
  race: Race;
  image_url?: string | null;
  color: RabbitColor;
  PreviousOwner?: string;
  CurrentOwner?: string;
  Birthplace?: string;
  Alive?: boolean;
  Death_date?: Date;
  Cause_Of_Death?: string;
}

export interface UserProfile {
  id: string;
  full_name: string | null;
  phone: string | null;
  company_name: string | null;
  vaccine_reminders: boolean | null;
  avatar_url: string | null;
  updated_at?: string | null;
}

// export type NoteCategory = "Medicatie" | "Voeding" | "Vaccinatie" | "Algemeen";

// export interface Note {
//   id: string;
//   user_id?: string;
//   bunny_id?: string | null;
//   title: string;
//   content: string;
//   category: NoteCategory;
//   created_at: string;
// }