import { useContext, useEffect, useState } from "react";
import { Text, View, StyleSheet, ScrollView, Image, Pressable } from "react-native";
import { DataContext } from "@/Context/DataContext";
import { AuthContext } from "@/Context/AuthContext";
import { supabase } from "@/lib/supabase";
import type { Note, NoteCategory } from "@/types/types";

const ProfileImage = () => {
  const { items } = useContext(DataContext);

  return (
    <>
      {items.map((bunny) => (
        <Pressable key={bunny.id} style={styles.bunnyItem}>
          <Image
            source={
              bunny.image_url
                ? { uri: bunny.image_url }
                : require("@/assets/images/placeholder.jpg")
            }
            style={styles.ProfileImage}
            resizeMode="cover"
          />
          <Text>{bunny.name}</Text>
        </Pressable>
      ))}
    </>
  );
};

export default function Notes() {
  const { session } = useContext(AuthContext);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadNotes = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("notes")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Fout bij laden notities:", error.message);
      } else {
        setNotes((data as Note[]) || []);
      }
    } catch (err: any) {
      console.error("Onverwachte fout:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, [session?.user?.id]);

  const addNote = async (
    title: string,
    content: string,
    category: NoteCategory = "Algemeen",
    bunnyId: string | null = null
  ) => {
    const { error } = await supabase.from("notes").insert([
      {
        user_id: session?.user?.id,
        bunny_id: bunnyId,
        title: title.trim(),
        content: content.trim(),
        category,
      },
    ]);

    if (error) throw error;
    await loadNotes();
  };

  const deleteNote = async (id: string) => {
    const { error } = await supabase.from("notes").delete().eq("id", id);
    if (error) throw error;
    await loadNotes();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.TitleAndImage}>
          <Text style={styles.title}>Notities</Text>
          <Pressable>
            <Image
              source={require("@/assets/images/lookingGlass.jpg")}
              style={styles.SearchImage}
            />
          </Pressable>
        </View>
        <Text style={styles.subtitle}>Zorg en herinneringen voor je beestjes</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.animalScroll}
        contentContainerStyle={styles.AnimalContainer}
      >
        <ProfileImage />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    backgroundColor: "#F6F8F6",
    paddingTop: 28,
    gap: 16,
  },
  header: {
    width: "100%",
    paddingHorizontal: 22,
    gap: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1B2A21",
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64746B",
  },
  animalScroll: {
    flexGrow: 0,
    width: "100%",
  },
  AnimalContainer: {
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 22,
    gap: 14,
  },
  ProfileImage: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2.5,
    borderColor: "#4F8A65",
    backgroundColor: "#FFFFFF",
  },
  SearchImage: {
    width: 35,
    height: 35,
  },
  TitleAndImage: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  bunnyItem: {
    alignItems: "center",
    gap: 6,
  },
});
