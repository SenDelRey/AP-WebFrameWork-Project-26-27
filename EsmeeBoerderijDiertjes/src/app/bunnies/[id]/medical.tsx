import HeaderMedical from "@/Components/Detail Page/HeaderMedical";
import ModalMeds from "@/Components/Detail Page/MedicalModals/ModalMeds";
import ModalTreatment from "@/Components/Detail Page/MedicalModals/ModalTreatment";

import ModalVet from "@/Components/Detail Page/MedicalModals/ModalVet";
import { NoteCardList } from "@/Components/NoteCardList";
import { DataContext } from "@/Context/DataContext";
import { ModalType } from "@/types/types";
import { useGlobalSearchParams } from "expo-router";
import { useContext, useState } from "react";
import { StyleSheet, View, Text, Image, ScrollView, ActivityIndicator, Pressable, ImageBackground } from "react-native";

const Medical = () => {
  const { id } = useGlobalSearchParams<{ id: string }>();
  const { items, loading } = useContext(DataContext);
  const item = items.find((bunny) => String(bunny.id) === String(id));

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

  const [activeModal, setActiveModal] = useState<ModalType>(false)

  return (
    <ImageBackground
      source={require("@/assets/images/backgroundOne.png")}
      style={styles.screen}
      resizeMode="cover"
    >
      <View style={styles.container}>
          <View>
            <HeaderMedical id={id}/>        
            <Text style={styles.TitleText}>Medische Gegevens</Text>
          </View>

          <View>
            <Pressable onPress={() => setActiveModal("treatment")}>
              <View style={styles.card}>
                <View style={styles.imageContainer}>
                  <Image
                    style={styles.image}
                    resizeMode="contain"
                    source={require("@/assets/images/dierenartsbezoek.png")}
                  />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.TitleText}>Nieuwe Diagnose</Text>
                  <Text>Eigen- of Dierenarts behandeling</Text>
                </View>
                <View style={styles.cardActions}>
                  <Text style={styles.chevronText}>{"›"}</Text>
                </View>
              </View>
            </Pressable>
          </View>

          <View style={{ flex: 1, marginHorizontal: -20 }}>
            <NoteCardList singleBunny={id} />
          </View>

          <ModalTreatment activeModal={activeModal} setActiveModal={setActiveModal} item={item}/>
          <ModalVet activeModal={activeModal} setActiveModal={setActiveModal} item={item}/>
          <ModalMeds activeModal={activeModal} setActiveModal={setActiveModal} item={item}/>        
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F8F6",
  },
  container: {
    flex: 1,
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
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E6ECE8",
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    gap: 14,
  },
  imageContainer: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: "#EDF3EF",
    padding: 10, // increase to 12–16 if you want more space around the icon
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  cardInfo: {
    flex: 1,
    justifyContent: "center",
    gap: 2,
  },
  cardActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  chevronText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#3F7A56",
    lineHeight: 24,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  TitleText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E2923",
    letterSpacing: -0.2,
  },
});

export default Medical;