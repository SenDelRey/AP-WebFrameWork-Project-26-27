export type Gender = "Male" | "Female";
export type Race = "Nederlandse Hangoordwerg" | "Kleurdwerg"
| "Vlaamse Reus" | "Leeuwenkop" | "Rex" | "Franse Hangoor" | "Kruising";

export interface Bunny {
  id: string;
  name: string;
  gender: Gender;
  age: number;
  race: Race;  
}