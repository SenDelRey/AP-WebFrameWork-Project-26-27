// hooks/useMedicalRecords.ts
import { useContext, useState } from "react";
import { supabase } from "@/lib/supabase";
import { DataContext } from "@/Context/DataContext";

type MedicalTable = "veterinarian_visits" | "vaccinations" | "medications" | "treatments" | "medical";

export function useMedicalRecords(table: MedicalTable) {
  const { reload } = useContext(DataContext);
  const [saving, setSaving] = useState(false);

  const addRecord = async (payload: Record<string, any>) => {
    setSaving(true);
    const { error } = await supabase.from(table).insert([payload]);
    setSaving(false);

    if (error) return { error: error.message };
    reload();
    return { error: null };
  };

  const deleteRecord = async (id: string) => {
    setSaving(true);
    const { error } = await supabase.from(table).delete().eq("id", id);
    setSaving(false);

    if (error) return { error: error.message };
    reload();
    return { error: null };
  };

  return { addRecord, deleteRecord, saving };
}