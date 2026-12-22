// hooks/useUpdateBunny.ts
import { useContext, useState } from "react";
import { decode } from "base64-arraybuffer";
import { supabase } from "@/lib/supabase";
import { DataContext } from "@/Context/DataContext";
import { Bunny, RabbitConditionScore, RabbitDiet, RabbitSensitiveTummy } from "@/types/types";

export interface UpdateBunnyInput extends Partial<Omit<Bunny, "id" | "medical">> {
  // Photo upload
  imageBase64?: string | null;
  imageExt?: string;

  // Medical table fields used on the detail page
  weight_kg?: number | null;
  castrated?: boolean | null;

  character?: string;
  diet?: RabbitDiet | undefined;
  condition_score?: RabbitConditionScore | undefined
  sensitive_tummy?: RabbitSensitiveTummy | undefined
}

export function useUpdateBunny() {
  const { reload } = useContext(DataContext);
  const [updating, setUpdating] = useState(false);

  const updateBunny = async (id: string, input: UpdateBunnyInput) => {
    setUpdating(true);

    try {
      const {
        imageBase64,
        imageExt,
        weight_kg,
        castrated,
        character,
        diet,
        condition_score,
        sensitive_tummy,
        ...bunnyFields
      } = input;

      const bunnyUpdates: Record<string, any> = { ...bunnyFields };

      // Format Date objects to YYYY-MM-DD for Supabase date columns
      if (bunnyUpdates.birth_date instanceof Date) {
        bunnyUpdates.birth_date = bunnyUpdates.birth_date.toLocaleDateString("en-CA");
      }
      if (bunnyUpdates.adoption_day instanceof Date) {
        bunnyUpdates.adoption_day = bunnyUpdates.adoption_day.toLocaleDateString("en-CA");
      }

      // 1. Upload new photo if provided
      if (imageBase64) {
        const ext = (imageExt || "jpg").toLowerCase();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
        const contentType = ext === "png" ? "image/png" : "image/jpeg";

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("bunny-images") // <-- match your Supabase bucket name
          .upload(fileName, decode(imageBase64), {
            contentType,
            upsert: false,
          });

        if (uploadError) {
          setUpdating(false);
          return { error: uploadError.message };
        }

        const { data: urlData } = supabase.storage
          .from("bunny-images")
          .getPublicUrl(uploadData.path);

        bunnyUpdates.image_url = urlData.publicUrl;
      }

      // 2. Update the bunnies table (only if there are bunny fields to update)
      if (Object.keys(bunnyUpdates).length > 0) {
        const { error: bunnyError } = await supabase
          .from("bunnies")
          .update(bunnyUpdates)
          .eq("id", id);

        if (bunnyError) {
          setUpdating(false);
          return { error: bunnyError.message };
        }
      }

      // 3. Upsert the medical table if weight_kg or castrated was passed
      const medicalUpdates: Record<string, any> = {};
      if (weight_kg !== undefined) medicalUpdates.weight_kg = weight_kg;
      if (castrated !== undefined) medicalUpdates.castrated = castrated;

      if (Object.keys(medicalUpdates).length > 0) {
        const { error: medicalError } = await supabase
          .from("medical")
          .upsert(
            { bunny_id: id, ...medicalUpdates },
            { onConflict: "bunny_id" }
          );

        if (medicalError) {
          setUpdating(false);
          return { error: medicalError.message };
        }
      }

      setUpdating(false);
      reload();
      return { error: null };
    } catch (err: any) {
      setUpdating(false);
      return { error: err?.message ?? "Kon konijn niet bijwerken" };
    }
  };

  return { updateBunny, updating };
}