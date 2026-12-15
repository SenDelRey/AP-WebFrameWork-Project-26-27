import { useContext, useState } from "react";
import { decode } from "base64-arraybuffer";
import { DataContext } from "@/Context/DataContext";
import { supabase } from "@/lib/supabase";
import type { Gender, RabbitColor, Race } from "@/types/types";

interface AddBunnyInput {
  name: string;
  birth_date: Date;
  gender: Gender;
  race: Race;
  color: RabbitColor;
  registration_number: string;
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
    birth_date,
    gender,
    race,
    color,
    imageBase64,
    imageExt = "jpeg",
  }: AddBunnyInput): Promise<SaveBunnyResult> => {
    setUploading(true);
    try {
      let imageUrl: string | null = null;
      if (imageBase64) {
        imageUrl = await uploadImageToSupabase(imageBase64, imageExt);
      }

      const formatDateOnly = (date: Date): string => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };

      const { data, error } = await supabase
        .from("bunnies")
        .insert([
          {
            name: name.trim(),
            birth_date: formatDateOnly(birth_date),
            gender,
            race,
            color,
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
