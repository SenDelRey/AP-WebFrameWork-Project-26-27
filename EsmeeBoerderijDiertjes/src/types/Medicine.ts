export const CHECKUP_ITEMS = [
  "Gewicht",
  "Nagels",
  "Vacht en huid",
  "Oren, ogen, neus",
  "Gebit",
  "Darmflora",
  "Poten en voetzolen",
  "Algemene indruk",
] as const;

export type CheckupItem = (typeof CHECKUP_ITEMS)[number];

export const MEDICINE_PURPOSES = [
  "Algemeen",
  "Pijnstiller / Ontstekingsremmer",
  "Darmwerking stimulatie",
  "Anti-parasitair",
  "Antibiotica",
  "Laxerend",
  "Wondverzorging",
  "Schimmel",
  "Oorverzorging",
  "Oogverzorging",
  "Luchtwegen ondersteuning",
  "Geslacht ondersteuning",
  "Weerstand",
  "Overig",
] as const;

export type MedicinePurpose = (typeof MEDICINE_PURPOSES)[number];

export const MEDICINE_CATALOG = {
  // Algemeen / Bestaand (2+ purposes: Algemeen + specific category)
  "Metacam": ["Algemeen", "Pijnstiller / Ontstekingsremmer"],
  "Ciseral Drops": ["Algemeen", "Darmwerking stimulatie"],
  "Emeprid": ["Algemeen", "Darmwerking stimulatie"],
  "Panacur": ["Algemeen", "Anti-parasitair"],
  "Baytril": ["Algemeen", "Antibiotica"],
  "Enrofloxoral": ["Algemeen", "Antibiotica"],
  "Doxoral": ["Algemeen", "Antibiotica"],
  "Sulfatrim": ["Algemeen", "Antibiotica"],
  "Laxatract": ["Algemeen", "Laxerend"],

  // Wondverzorging
  "Iso-Betadine Germicide Zeep 7,5%": ["Wondverzorging"],
  "Iso-Betadine Dermicum 10%": ["Wondverzorging"],
  "Iso-Betadine Gel 10%": ["Wondverzorging"],
  "Terramycine huidzalf 30mg/g": ["Wondverzorging", "Antibiotica"],
  "Flamigel": ["Wondverzorging"],
  "Flaminal hydro": ["Wondverzorging"],
  "Flaminal forte": ["Wondverzorging"],
  "Bithiol qualiphar 20% (trekzalf)": ["Wondverzorging"],
  "Cytelium (zinkspray)": ["Wondverzorging"],
  "Tea tree": ["Wondverzorging"],
  "Sodaspray": ["Wondverzorging"],
  "Sodabad": ["Wondverzorging"],
  "Fysiologisch water": ["Wondverzorging"],
  "Fysiologisch serum": ["Wondverzorging"],
  "Fucicort 20mg/g": ["Wondverzorging"],

  // Antibiotica
  "Eusaprim 40mg+200mg/5ml oraal": ["Antibiotica"],
  "Orniflox 25mg/ml oraal": ["Antibiotica"],
  "Baytril 25mg/ml oraal": ["Antibiotica"],
  "Baytril 25mg/ml subcutaan": ["Antibiotica"],
  "Floxadil 50mg/ml subcutaan": ["Antibiotica"],

  // Oorverzorging
  "Selehold 15mg": ["Oorverzorging", "Anti-parasitair"],
  "Selehold 45mg": ["Oorverzorging", "Anti-parasitair"],
  "Ototop": ["Oorverzorging"],

  // Oogverzorging
  "Terramycine oogzalf 5mg/g": ["Oogverzorging", "Antibiotica"],
  "Crotax 10mg/g": ["Oogverzorging"],
  "Aureomycin 1%": ["Oogverzorging", "Antibiotica"],
  "Soligental 3000IE/ml": ["Oogverzorging", "Antibiotica"],
  "Stromease 25mg/ml": ["Oogverzorging"],

  // Luchtwegen
  "Bisolvon 8mg/5ml oraal": ["Luchtwegen ondersteuning"],
  "Bisolvon aerosol": ["Luchtwegen ondersteuning"],
  "Lysomucil oraal": ["Luchtwegen ondersteuning"],
  "Lysomucil 10% aerosol": ["Luchtwegen ondersteuning"],

  // Darmen
  "Baycox": ["Anti-parasitair"],

  // Geslacht
  "Iso-Betadine Gynaecologie 10%": ["Geslacht ondersteuning"],
  "Daktarine 20mg/g": ["Geslacht ondersteuning", "Schimmel"],

  // Pijn en koorts
  "Loxicom 1,5mg/ml": ["Pijnstiller / Ontstekingsremmer"],
  "Meloxidyl 1,5mg/ml": ["Pijnstiller / Ontstekingsremmer"],
  "Inflacam 1,5mg/ml": ["Pijnstiller / Ontstekingsremmer"],

  // Weerstand
  "Oregano-olie oraal": ["Weerstand"],
  "Echinaforce oraal": ["Weerstand"],
  "ORS oraal": ["Weerstand"],

  // Custom fallback
  "Overig": ["Overig"],
} as const satisfies Record<string, readonly MedicinePurpose[]>;

export type BunnyMedicine = keyof typeof MEDICINE_CATALOG;

export const MEDICATION_STATUSES = [
  "Actief",
  "Niet Actief",
  "Verlopen",
  "Gepland",
] as const;

export type MedicationStatus = (typeof MEDICATION_STATUSES)[number];