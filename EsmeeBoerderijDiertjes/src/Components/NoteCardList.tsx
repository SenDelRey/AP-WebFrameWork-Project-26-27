
import { DataContext } from "@/Context/DataContext";
import { supabase } from "@/lib/supabase";
import { Dispatch, SetStateAction, useContext } from "react";
import { Pressable, View, Alert, ScrollView, Image, Text, StyleSheet } from "react-native";

interface ProfileImageProps {
  setSingleBunny: Dispatch<SetStateAction<string>>;
}

interface NoteCardProps {
  singleBunny: string;
}

export const ProfileImage = ({ setSingleBunny }: ProfileImageProps) => {
  const { items } = useContext(DataContext);

  return (
    <>
      {items.map((bunny) => (
        <Pressable
          key={bunny.id}
          style={styles.bunnyItem}
          onPress={() =>
            setSingleBunny((prev) => (prev === bunny.id ? "" : bunny.id))
          }
        >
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

export const NoteCardList = ({ singleBunny }: NoteCardProps) => {
  const { items, reload } = useContext(DataContext);

  const visibleItems = singleBunny
    ? items.filter((bunny) => String(bunny.id) === String(singleBunny))
    : items;

  if (visibleItems.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>Geen konijnen gevonden.</Text>
      </View>
    );
  }

  const clearNote = async (
    table: "medications" | "vaccinations" | "veterinarian_visits",
    rowId: string
  ) => {
    const { error } = await supabase
      .from(table)
      .update({ notes: null })
      .eq("id", rowId);

    if (error) {
      Alert.alert("Fout", "Kon de notitie niet verwijderen.");
      console.log("Clear note error:", error.message);
      return;
    }

    reload();
  };

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.notesList}
      showsVerticalScrollIndicator={false}
    >
      {visibleItems.map((bunny) => {
        const med = bunny.medical;
        const medsWithNotes = (med?.medications ?? []).filter((m) => m.notes?.trim());
        const vaxWithNotes = (med?.vaccinations ?? []).filter((v) => v.notes?.trim());
        const vetWithNotes = (med?.veterinarian_visits ?? []).filter((v) => v.notes?.trim());

        const hasAnyNote = medsWithNotes.length > 0 || vaxWithNotes.length > 0 || vetWithNotes.length > 0;

        return (
          <View key={bunny.id} style={styles.noteCard}>
            <View style={styles.cardHeader}>
              <Image
                source={
                  bunny.image_url
                    ? { uri: bunny.image_url }
                    : require("@/assets/images/placeholder.jpg")
                }
                style={styles.cardAvatar}
                resizeMode="cover"
              />
              <View style={styles.cardHeaderText}>
                <Text style={styles.bunnyName}>{bunny.name}</Text>
                {/* <Text style={styles.bunnyMeta}>                                  // NEED TO RETHINK THIS
                  {med?.weight_kg ? `${med.weight_kg} kg` : "Geen gewicht"}
                  {med?.condition ? ` • ${med.condition}` : ""}
                </Text> */}
              </View>
            </View>

            {!hasAnyNote ? (
              <Text style={styles.noNoteText}>Nog geen notities toegevoegd.</Text>
            ) : (
              <View style={styles.noteSections}>
                {medsWithNotes.map((m) => (
                  <View key={m.id} style={styles.noteBlock}>
                    <View style={styles.noteBlockHeader}>
                      <Text style={styles.noteBadge}>
                        Medicatie • {m.custom_medicine || m.medicine}
                      </Text>
                      <Pressable onPress={() => clearNote("medications", m.id)} hitSlop={8}>
                        <Text style={styles.deleteBtn}>✕</Text>
                      </Pressable>
                    </View>
                    <Text style={styles.noteBody}>{m.notes?.trim()}</Text>
                    {(m.dosage || m.frequency) && (
                      <Text style={styles.noteFooter}>
                        {m.dosage && m.frequency ? `${m.dosage} • ${m.frequency}` : m.dosage || m.frequency}
                      </Text>
                    )}
                  </View>
                ))}

                {vaxWithNotes.map((vax) => (
                  <View key={vax.id} style={styles.noteBlock}>
                    <View style={styles.noteBlockHeader}>
                      <Text style={styles.noteBadge}>
                        Vaccinatie • {vax.custom_vax || vax.vaccination}
                      </Text>
                      <Pressable onPress={() => clearNote("vaccinations", vax.id)} hitSlop={8}>
                        <Text style={styles.deleteBtn}>✕</Text>
                      </Pressable>
                    </View>
                    <Text style={styles.noteBody}>{vax.notes?.trim()}</Text>
                    <Text style={styles.noteFooter}>
                      Geldig tot: {vax.valid_until}
                    </Text>
                  </View>
                ))}

                {vetWithNotes.map((vet) => (
                  <View key={vet.id} style={styles.noteBlock}>
                    <View style={styles.noteBlockHeader}>
                      <Text style={styles.noteBadge}>
                        Dierenarts • {vet.clinic_name}
                      </Text>
                      <Pressable onPress={() => clearNote("veterinarian_visits", vet.id)} hitSlop={8}>
                        <Text style={styles.deleteBtn}>✕</Text>
                      </Pressable>
                    </View>
                    <Text style={styles.noteBody}>{vet.notes?.trim()}</Text>
                    <Text style={styles.noteFooter}>
                      {vet.visit_date} • {vet.reason}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  ProfileImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2.5,
    borderColor: "#4F8A65",
    backgroundColor: "#FFFFFF",
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  bunnyItem: {
    alignItems: "center",
    gap: 6,
    minWidth: 72,
  },

  // Note

  notesList: {
  paddingHorizontal: 22,
  paddingBottom: 32,
  gap: 14,
},
noteCard: {
  backgroundColor: "#FFFFFF",
  borderRadius: 16,
  padding: 16,
  gap: 12,
  borderWidth: 1,
  borderColor: "#E4EBE6",
},
cardHeader: {
  flexDirection: "row",
  alignItems: "center",
  gap: 12,
},
cardAvatar: {
  width: 44,
  height: 44,
  borderRadius: 22,
  borderWidth: 1.5,
  borderColor: "#4F8A65",
},
cardHeaderText: {
  flex: 1,
  gap: 2,
},
bunnyName: {
  fontSize: 16,
  fontWeight: "700",
  color: "#1B2A21",
},
bunnyMeta: {
  fontSize: 12,
  color: "#64746B",
  fontWeight: "500",
},
noteSections: {
  gap: 10,
},
noteBlock: {
  backgroundColor: "#F6F8F6",
  borderRadius: 12,
  padding: 12,
  gap: 4,
},
noteBadge: {
  fontSize: 11,
  fontWeight: "700",
  color: "#4F8A65",
  textTransform: "uppercase",
  letterSpacing: 0.3,
},
noteBody: {
  fontSize: 14,
  color: "#1B2A21",
  lineHeight: 20,
},
noteFooter: {
  fontSize: 12,
  color: "#64746B",
  marginTop: 2,
},
noNoteText: {
  fontSize: 13,
  color: "#64746B",
  fontStyle: "italic",
},
emptyState: {
  paddingHorizontal: 22,
  paddingTop: 24,
  alignItems: "center",
},
emptyText: {
  fontSize: 14,
  color: "#64746B",
},
noteBlockHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},
deleteBtn: {
  fontSize: 14,
  fontWeight: "700",
  color: "#64746B",
  paddingHorizontal: 4,
},
});