export type Gender = "Male" | "Female";
export type Race = "Nederlandse Hangoordwerg" | "Kleurdwerg"
| "Vlaamse Reus" | "Duitse Reus" | "Leeuwenkop" | "Rex" | "Franse Hangoor" | "Kruising";

export type RabbitColor = "Wit" | "Zwart" | "Bruin" | "Grijs" | "Blauw" | "Chinchilla" | "Wildkleur" | "Havanna"
  | "Oranje" | "Crème" | "Bont" | "Rus" | "Zilvervos" | "Sallander" | "Siamees" | "Madagascar" | "Otter";
  
  export interface Bunny {
  id: string;
  name: string;
  gender: Gender;
  age: number;
  race: Race;
  image_url?: string | null;
  color: string;
  adoption_day: string;
}

export interface Medical {
  id: string;
  bunny_id: string;
  user_id?: string;
  birth_date: string;
  castrated: boolean;
}

export interface UserProfile {
  id: string;
  full_name?: string | null;
  phone?: string | null;
  company_name?: string | null;
  vaccine_reminders?: boolean;
  avatar_url?: string | null;
}

export type NoteCategory = "Medicatie" | "Voeding" | "Vaccinatie" | "Algemeen";

export interface Note {
  id: string;
  user_id?: string;
  bunny_id?: string | null;
  title: string;
  content: string;
  category: NoteCategory;
  created_at: string;
}