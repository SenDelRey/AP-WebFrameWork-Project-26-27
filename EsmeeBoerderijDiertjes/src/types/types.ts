import { BunnyMedicine, MedicationStatus, MedicinePurpose } from "./Medicine";
import { DiseaseProtection, VaccinationType } from "./Vaccination";

export type ModalType = "vet" | "vax" | "med" | "treatment" | false;

export const GENDERS = ["Ram", "Voedster"] as const;
export type Gender = (typeof GENDERS)[number];

export const RACES = [
  "Nederlandse Hangoordwerg",
  "Kleurdwerg",
  "Vlaamse Reus",
  "Duitse Reus",
  "Leeuwenkop",
  "Rex",
  "Franse Hangoor",
  "Kruising",
] as const;
export type Race = (typeof RACES)[number];

export const RABBIT_COLORS = [
  "Wit",
  "Zwart",
  "Bruin",
  "Grijs",
  "Blauw",
  "Blauw Otter",
  "Chinchilla",
  "Wildkleur",
  "Havanna",
  "Oranje",
  "Crème",
  "Bont",
  "Rus",
  "Zilvervos",
  "Sallander",
  "Siamees",
  "Madagascar",
  "Otter",
] as const;
export type RabbitColor = (typeof RABBIT_COLORS)[number];

export const RABBIT_CONDITION_SCORES = [
  "Mager",
  "Ondergewicht",
  "Gezond gewicht",
  "Overgewicht",
  "Obesitas",
] as const;

export type RabbitConditionScore = (typeof RABBIT_CONDITION_SCORES)[number];

export const RABBIT_DIETS = [
  "Standaard (Hooi, korrel, groenvoer)",
  "Alleen hooi",
  "Hooi en groenvoer",
  "Hooi en korrel",
  "Speciaal / Dieetvoer",
  "Dwangvoeren",
] as const;

export type RabbitDiet = (typeof RABBIT_DIETS)[number];

export const RABBIT_SENSITIVE_TUMMIES = [
  "Geen korrel",
  "Geen groenvoer",
  "Geen kool/gasvormers",
  "Calciumarm",
  "Suikerarm (geen fruit)",
  "Geen granen",
] as const;

export type RabbitSensitiveTummy = (typeof RABBIT_SENSITIVE_TUMMIES)[number];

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
  age: string;
  image_url?: string | null;
  color: RabbitColor;
  adoption_day: Date;
  medical?: Medical;
  parent_id?: string | null;
}

export interface Medical {
  id: string;
  bunny_id: string;
  user_id?: string;
  castrated?: boolean;
  weight_kg?: number;
  condition?: RabbitConditionScore
  dental_status?: string | null;
  medications?: Medication[];
  veterinarian_visits?: Veterinarian[];
  vaccinations?: Vaccination[];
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
  user_id: string | null;
  name: string | null;
  gender: Gender;
  birth_date: string | null;
  race: string;
  image_url: string | null;
  color: string;
  previous_owner: string | null;
  current_owner: string | null;
  birthplace: string | null;
  alive: boolean | null;
  death_date: string | null;
  cause_of_death: string | null;
  created_at: string | null;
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
