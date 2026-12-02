import { useState } from "react";
import { View, Text, Button, Image, TextInput, StyleSheet, Alert, ActivityIndicator, ScrollView, Modal, Pressable } from "react-native";
import { CameraView } from "expo-camera";
import { useRouter } from "expo-router";
import { useAddBunny } from "@/Hooks/addBunny";
import { usePickPhoto } from "@/Hooks/pickPhoto";
import type { Gender, Race } from "@/types/types";

export default function AddBunny() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<Gender>("Female");
  const [race, setRace] = useState<Race>("Kleurdwerg");

  const {
    imageUri, imageBase64, imageExt, showCamera, cameraRef,
    pickFromGallery, openCamera, closeCamera, takePhoto } = usePickPhoto();

  const { saveBunny, uploading } = useAddBunny();

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Naam ontbreekt", "Vul een naam in voor het konijn.");
      return;
    }

    const errorMessage = await saveBunny({
      name,
      age,
      gender,
      race,
      imageBase64,
      imageExt,
    });

    if (errorMessage) {
      Alert.alert("Fout bij opslaan", errorMessage);
    } else {
      Alert.alert("Succes", `${name} is toegevoegd!`);
      router.back();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Konijn toevoegen</Text>

      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.preview} />
      ) : (
        <View style={[styles.preview, styles.placeholder]}>
          <Text style={{ color: "#888" }}>Geen foto</Text>
        </View>
      )}

      <View style={styles.buttonRow}>
        <Button title="📷 Neem foto" onPress={openCamera} />
        <Button title="🖼️ Kies uit galerij" onPress={pickFromGallery} />
      </View>

      <TextInput
        style={styles.input}
        placeholder="Naam"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Leeftijd (jaren)"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      {uploading ? (
        <ActivityIndicator size="small" color="#4F8A65" />
      ) : (
        <Button title="Opslaan" onPress={handleSave} />
      )}

      <Modal visible={showCamera} animationType="slide">
        <View style={styles.cameraContainer}>
          <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back">
            <View style={styles.cameraOverlay}>
              <Pressable style={styles.closeBtn} onPress={closeCamera}>
                <Text style={styles.btnText}>Annuleren</Text>
              </Pressable>

              <Pressable style={styles.snapBtn} onPress={takePhoto}>
                <View style={styles.snapInner} />
              </Pressable>
            </View>
          </CameraView>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    gap: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 8,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#CCC",
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#FFF",
  },
  preview: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  placeholder: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: "#000",
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: 30,
  },
  closeBtn: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 20,
  },
  btnText: {
    color: "#FFF",
    fontWeight: "600",
  },
  snapBtn: {
    alignSelf: "center",
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  snapInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FFF",
  },
});
