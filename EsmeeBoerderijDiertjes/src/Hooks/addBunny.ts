import { useContext, useState } from "react";
import { decode } from "base64-arraybuffer";
import { DataContext } from "@/Context/DataContext";
import { supabase } from "@/lib/supabase";
import type { Gender, Race } from "@/types/types";

interface AddBunnyInput {
  name: string;
  age: Date | null;
  gender: Gender;
  race: Race;
  imageBase64?: string | null;
  imageExt?: string;
}

interface SaveBunnyResult {
  id: string | null;
  error: string | null;
}

export function useAddBunny() {
  const { reload } = useContext(DataContext);
  const [uploading, setUploading] = useState(false);

  const uploadImageToSupabase = async (
    imageBase64: string,
    imageExt: string
  ): Promise<string | null> => {
    const fileName = `${Date.now()}.${imageExt}`;
    const filePath = `bunnies/${fileName}`;
    const contentType = `image/${imageExt === "jpg" ? "jpeg" : imageExt}`;

    const { error } = await supabase.storage
      .from("bunny-images")
      .upload(filePath, decode(imageBase64), {
        contentType,
        upsert: false,
      });

    if (error) {
      throw new Error(error.message);
    }

    const { data } = supabase.storage
      .from("bunny-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const saveBunny = async ({
    name,
    age,
    gender,
    race,
    imageBase64,
    imageExt = "jpeg",
  }: AddBunnyInput): Promise<SaveBunnyResult> => {
    setUploading(true);
    try {
      let imageUrl: string | null = null;
      if (imageBase64) {
        imageUrl = await uploadImageToSupabase(imageBase64, imageExt);
      }

      const calculateAgeInYears = (birthDate: Date | null): number | null => {
        if (!birthDate) return null;
        const today = new Date();
        let years = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          years--;
        }
        return Math.max(0, years);
      };

      const { data, error } = await supabase
        .from("bunnies")
        .insert([
          {
            name: name.trim(),
            age: calculateAgeInYears(age),
            gender,
            race,
            image_url: imageUrl,
          },
        ])
        .select("id")
        .single();

      if (error) {
        return { id: null, error: error.message };
      }

      await reload();
      return { id: data.id, error: null };
    } catch (err: any) {
      return { id: null, error: err?.message ?? "Onbekende fout bij opslaan." };
    } finally {
      setUploading(false);
    }
  };

  return { saveBunny, uploading };
}
