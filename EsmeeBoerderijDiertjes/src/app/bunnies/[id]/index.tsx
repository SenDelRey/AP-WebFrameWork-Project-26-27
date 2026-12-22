import HeaderIndex from "@/Components/Detail Page/HeaderIndex";
import DateBoxIndex from "@/Components/Detail Page/Index/DateBoxIndex";
import PickerCard from "@/Components/Detail Page/Index/PickerCard";
import WeightButtons from "@/Components/WeightButtons";
import { DataContext } from "@/Context/DataContext";
import { UpdateBunnyInput, useUpdateBunny } from "@/Hooks/updateBunny";
import { Gender, GENDERS, RABBIT_COLORS, RABBIT_CONDITION_SCORES, RABBIT_DIETS, RABBIT_SENSITIVE_TUMMIES, RabbitColor, RabbitConditionScore, RabbitDiet, RabbitSensitiveTummy, Race, RACES } from "@/types/types";
import { useGlobalSearchParams } from "expo-router";
import { useContext, useState } from "react";
import { StyleSheet, View, Text, ScrollView, ActivityIndicator, Alert, TextInput, Pressable, ImageBackground } from "react-native";

const Home = () => {
  const { id } = useGlobalSearchParams<{ id: string }>();
  const { items, loading } = useContext(DataContext);
  const item = items.find((bunny) => String(bunny.id) === String(id));

  const [imageBase64, setImage64] = useState<string | null>(null);
  const [imageExt, setImageExt] = useState<string | undefined>(undefined);

  const [birthdate, setBirthDate] = useState<Date | null>(item?.birth_date ? new Date(item.birth_date) : null);
  const [gender, setGender] = useState<Gender | null>(item?.gender ?? null)
  const [race, setRace] = useState<Race | null>(item?.race ?? null);
  const [color, setColor] = useState<RabbitColor | null>(item?.color ?? null);
  const [weight, setWeight] = useState<number>(Number(item?.medical?.weight_kg));
  const [adoptionDay, setAdoptionDay] = useState<Date | null>(item?.adoption_day ? new Date(item.adoption_day) : null);

  const [character, SetCharacter] = useState<string>("");
  const [chopChop, setChopChop] = useState<boolean>(item?.medical?.castrated ?? false);
  const [diet, setDiet] = useState<RabbitDiet | null>("Standaard (Hooi, korrel, groenvoer)");
  const [conditionScore, setConditionScore] = useState<RabbitConditionScore | null>("Gezond gewicht");
  const [sensitiveTummy, setSensitiveTummy] = useState<RabbitSensitiveTummy | null>(null);

  const [showBirth, setShowBirth] = useState(false);
  const [showAdoption, setShowAdoption] = useState(false);
  
  const { updateBunny, updating } = useUpdateBunny();

  const handleSave = async () => {
    await handleUpdate({
      birth_date: birthdate ?? undefined,
      gender: gender ?? undefined,
      race: race ?? undefined,
      color: color ?? undefined,
      adoption_day: adoptionDay ?? undefined,
      character,
      diet: diet ?? undefined,
      condition_score: conditionScore ?? undefined,
      sensitive_tummy: sensitiveTummy ?? undefined,

      weight_kg: weight,
      castrated: chopChop,
    });
  };

  const handleUpdate = async (updates: UpdateBunnyInput) => {
    if (!id) return;

    const { error } = await updateBunny(id, updates);

    if (error) {
      Alert.alert("Fout", error);
    }
  };

  if (!item && loading) {
    return (
      <View style={styles.emptyContainer}>
        <ActivityIndicator size="large" color="#3F7A56" />
      </View>
    );
  }

  if (!item) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Niet gevonden.</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={require("@/assets/images/backgroundOne.png")}
      style={styles.screen}
      resizeMode="cover"
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.container}>
        <HeaderIndex id={id} onImageChange={({ base64, ext }) => {setImage64(base64); setImageExt(base64 ? ext : undefined); handleUpdate({ imageBase64: base64, imageExt: ext })}}/>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Algemene Informatie</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Geboortedatum</Text>
            <DateBoxIndex date={birthdate} setDate={setBirthDate} setShow={setShowBirth} show={showBirth}/>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Geslacht</Text>
            <PickerCard placeholder={gender ? gender : "Kies een Geslacht"} options={GENDERS} value={gender} onChange={setGender}/>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Ras</Text>
            <PickerCard placeholder={race ? race : "Kies een ras"} options={RACES} value={race} onChange={setRace}/>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Kleur</Text>
            <PickerCard placeholder={color ? color : "Kies een kleur"} options={RABBIT_COLORS} value={color} onChange={setColor}/>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Gewicht</Text>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <WeightButtons setWeight={setWeight} weight={weight} />
            </View>
          </View>

          <View style={[styles.infoRow, styles.lastRow]}>
            <Text style={styles.label}>Adoptiedag</Text>
            <DateBoxIndex date={adoptionDay} setDate={setAdoptionDay} setShow={setShowAdoption} show={showAdoption}/>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Kenmerken</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Karakter</Text>
            <TextInput style={styles.value} placeholder="Karakter?" value={character} onChangeText={(e) => SetCharacter(e)}></TextInput>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Gecastreerd / Gesteriliseerd</Text>
            <Pressable
              style={styles.toggleButton}
              onPress={() => setChopChop((prev) => !prev)}
            >
              <Text style={styles.value}>
                {chopChop ? "Castraat" : "Intact"}
              </Text>
            </Pressable>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Voeding / Dieet</Text>
            <PickerCard placeholder="Voeding?" options={RABBIT_DIETS} value={diet} onChange={setDiet}/>
          </View>

          <View style={[styles.infoRow]}>
            <Text style={styles.label}>Conditiescore</Text>
            <PickerCard placeholder="Conditie?" options={RABBIT_CONDITION_SCORES} value={conditionScore} onChange={setConditionScore}/>
          </View>

          <View style={[styles.infoRow, styles.lastRow]}>
            <Text style={styles.label}>Gevoeligheid</Text>
            <PickerCard placeholder="Conditie?" options={RABBIT_SENSITIVE_TUMMIES} value={sensitiveTummy} onChange={setSensitiveTummy}/>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recente updates</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Laatste controle</Text>
            <Text style={styles.value}>
              {item.medical?.vaccinations?.[0]?.administered_date ?? "-"}
            </Text>
          </View>

          <View style={[styles.infoRow, styles.lastRow]}>
            <Text style={styles.label}>Laatste vaccinatie</Text>
            <Text style={styles.value}>
              {item.medical?.vaccinations?.[0]?.vaccination ?? "-"}
            </Text>
          </View>
        </View>

        <Pressable
          style={[styles.saveButton, updating && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={updating}
        >
          <Text style={styles.saveButtonText}>
            {updating ? "Opslaan..." : "Wijzigingen opslaan"}
          </Text>
        </Pressable>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FBF8F3",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "transparent",
  },
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: "#FBF8F3",
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#6E5D4F",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 4,
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    backgroundColor: "#EFECE6",
  },
  headerInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#3B281E",
  },
  genderSymbol: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#B85D43",
  },
  subText: {
    fontSize: 15,
    color: "#5C4938",
    marginBottom: 2,
  },
  metaText: {
    fontSize: 12,
    color: "#8C7A6B",
    marginTop: 2,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E8DFD3",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3B281E",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E8DFD3",
  },
  lastRow: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  label: {
    fontSize: 14,
    color: "#6E5D4F",
  },
  value: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3B281E",
  },
  toggleButton: {
    height: 36,
    justifyContent: "center",
    paddingHorizontal: 12,
    backgroundColor: "#FBF8F3",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E8DFD3",
  },
  saveButton: {
    backgroundColor: "#3F7A56",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});

export default Home;