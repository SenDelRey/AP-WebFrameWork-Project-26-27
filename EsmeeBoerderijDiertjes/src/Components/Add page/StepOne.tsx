import { usePickPhoto } from "@/Hooks/pickPhoto";
import { Gender } from "@/types/types";
import { CameraView } from "expo-camera";
import { Dispatch, SetStateAction, useState } from "react";
import { View, Text, Image, TextInput, StyleSheet, Pressable, Alert, Modal } from "react-native";
import PhotoCard from "./StepOnePhoto";

interface StepOneProps {
  setStep: Dispatch<SetStateAction<number>>;
  onImageChange: (data: {
    uri: string | null;
    base64: string | null;
    ext: string;
  }) => void;

  name: string;
  setName: Dispatch<SetStateAction<string>>;
  gender: Gender;
  setGender: Dispatch<SetStateAction<Gender>>
}

const StepOne = ({setStep, onImageChange, gender, name, setGender, setName} : StepOneProps) => {

  const nextStepHandle = () => {
    if (!name.trim() || !gender) {
      Alert.alert("Ontbrekende gegevens", "Gelieve een naam en geslacht aan te duiden.");
      return;
    }
    setStep(2);
  };

  return (
    <View style={styles.stepContainer}>
      <View style={styles.progressRow}>
        <View style={styles.progressBarActive}/>
          <Text style={styles.progressLabel}>Stap 1 van 2</Text>
        <View style={styles.progressBarInactive}/>
      </View>

      <PhotoCard onImageChange={onImageChange} />

      <View style={styles.formCard}>
        <Text style={styles.fieldLabel}>
          Naam
        </Text>
        <TextInput style={styles.input} placeholder="Naam van je konijn..." value={name} onChangeText={(e) => setName(e)}/>
          
        <Text style={styles.fieldLabel}>Geslacht</Text>
        <View style={styles.genderRow}>
          <Pressable
            style={[styles.genderButton, gender === "Female" && styles.genderButtonSelected]}
            onPress={() => setGender("Female")}
          >
            <Image source={require("@/assets/images/voedster.png")} style={styles.genderPhoto} />
          </Pressable>

          <Pressable
            style={[styles.genderButton, gender === "Male" && styles.genderButtonSelected]}
            onPress={() => setGender("Male")}
          >
            <Image source={require("@/assets/images/ram.png")} style={styles.genderPhoto} />
          </Pressable>
        </View>
      </View>

      <Pressable style={styles.nextButton} onPress={nextStepHandle}>
        <Text style={styles.nextButtonText}>Volgende Stap</Text>
        <Text style={styles.nextButtonArrow}>{"->"}</Text>
      </Pressable>
    </View>
  )
}

export default StepOne;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    gap: 14,
  },
  stepContainer: {
    backgroundColor: "#F6F8F6",
    padding: 20,
    gap: 18,
    minHeight: "100%",
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 4,
  },
  progressBarActive: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4F8A65",
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#3F7A56",
  },
  progressBarInactive: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#DCE4DF",
  },
  photoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E6ECE8",
    padding: 20,
    alignItems: "center",
    gap: 6,
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  photoPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#EDF3EF",
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#A8C6B3",
    marginBottom: 6,
  },
  photoTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B2A21",
  },
  photoSubtitle: {
    fontSize: 13,
    color: "#6B7C72",
    textAlign: "center",
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E6ECE8",
    padding: 18,
    gap: 10,
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#36493E",
    marginTop: 4,
  },
  input: {
    width: "100%",
    backgroundColor: "#F9FBF9",
    borderWidth: 1,
    borderColor: "#DCE4DF",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#1B2A21",
    marginBottom: 6,
  },
  genderRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  genderButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F6F8F6",
    borderWidth: 1.5,
    borderColor: "#DCE4DF",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
    genderButtonSelected: {
    backgroundColor: "#D9EAD3",
    borderColor: "#4A6B4E",
  },
  genderPhoto: {
    width: 96,
    height: 96,
    resizeMode: "contain",
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#3F7A56",
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 20,
    shadowColor: "#264D35",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
    marginTop: 4,
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  nextButtonArrow: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1B2A21",
    marginBottom: 2,
  },
  optionalLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7C72",
    marginTop: 4,
  },
  selectButton: {
    width: "100%",
    backgroundColor: "#F9FBF9",
    borderWidth: 1,
    borderColor: "#DCE4DF",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  dateButton: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FBF9",
    borderWidth: 1,
    borderColor: "#DCE4DF",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  selectText: {
    fontSize: 15,
    color: "#1B2A21",
  },
  selectPlaceholderText: {
    color: "#8A9990",
  },
  dateIcon: {
    fontSize: 16,
  },
  actionRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  backButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#DCE4DF",
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  backButtonText: {
    color: "#36493E",
    fontSize: 16,
    fontWeight: "700",
  },
  saveButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3F7A56",
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 20,
    shadowColor: "#264D35",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: "black",
  },
  camera: {
    flex: 1,
  },
  cameraControls: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  cancelButton: {
    width: 70,
    alignItems: "center",
  },
  controlText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  shutterButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  shutterInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "white",
  },
  selectedPhoto: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 8,
  },
});