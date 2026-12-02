import { useContext, useState } from "react";
import { decode } from "base64-arraybuffer";
import { DataContext } from "@/Context/DataContext";
import { supabase } from "@/lib/supabase";
import type { Gender, Race } from "@/types/types";

interface AddBunnyInput {
  name: string;
  age: string | number;
  gender: Gender;
  race: Race;
  imageBase64?: string | null;
  imageExt?: string;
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
  }: AddBunnyInput): Promise<string | null> => {
    setUploading(true);
    try {
      let imageUrl: string | null = null;
      if (imageBase64) {
        imageUrl = await uploadImageToSupabase(imageBase64, imageExt);
      }

      const parsedAge = typeof age === "number" ? age : parseInt(age, 10) || 0;

      const { error } = await supabase.from("bunnies").insert([
        {
          name: name.trim(),
          age: parsedAge,
          gender,
          race,
          image_url: imageUrl,
        },
      ]);

      if (error) {
        return error.message;
      }

      reload();
      return null;
    } catch (err: any) {
      return err?.message ?? "Onbekende fout bij opslaan.";
    } finally {
      setUploading(false);
    }
  };

  return { saveBunny, uploading };
}
