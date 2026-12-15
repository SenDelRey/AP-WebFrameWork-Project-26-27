// Disease Protections
export const DISEASE_PROTECTIONS = [
  "RHD1",
  "RHD2",
  "Myxomatose",
] as const;

export type DiseaseProtection = (typeof DISEASE_PROTECTIONS)[number];

// Vaccination Catalog (Vaccine -> Diseases it protects against)
export const VACCINATION_CATALOG = {
  "Nobivac Myxo-RHD PLUS": ["Myxomatose", "RHD1", "RHD2"],
  "Nobivac Myxo-RHD": ["Myxomatose", "RHD1"],
  "Filavac VHD K C+V": ["RHD1", "RHD2"],
  "Yurvac RHD": ["RHD1", "RHD2"],
  "RIKA-VACC Myxo sc": ["Myxomatose"],
  "Eravac": ["RHD2"],
  "RHD2 Booster": ["RHD2"],
  "Myxomatose & RHD1": ["Myxomatose", "RHD1"],
  "Overig": [],
} as const satisfies Record<string, readonly DiseaseProtection[]>;

export type VaccinationType = keyof typeof VACCINATION_CATALOG;