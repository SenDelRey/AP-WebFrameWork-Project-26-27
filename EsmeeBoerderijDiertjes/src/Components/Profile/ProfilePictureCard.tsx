import { useEffect } from "react";
import { usePickPhoto } from "@/Hooks/pickPhoto";
import { CameraView } from "expo-camera";
import { View, Pressable, Modal, Image, Text, StyleSheet, Alert } from "react-native";

interface ProfilePictureCardProps {
  initialImageUrl?: string | null;
  onImageChange: (data: {
    uri: string | null;
    base64: string | null;
    ext: string;
  }) => void;
}

const ProfilePictureCard = ({ initialImageUrl, onImageChange }: ProfilePictureCardProps) => {
  const {
    imageUri,
    imageBase64,
    imageExt,
    showCamera,
    cameraRef,
    pickFromGallery,
    openCamera,
    closeCamera,
    takePhoto,
  } = usePickPhoto();

  useEffect(() => {
    if (!imageUri) return;
    onImageChange({
      uri: imageUri,
      base64: imageBase64,
      ext: imageExt,
    });
  }, [imageUri, imageBase64, imageExt]);

  const displayUri = imageUri ?? initialImageUrl;

  const handlePhotoCardPress = () => {
    Alert.alert(
      "Foto toevoegen",
      "Hoe wil je een foto van je konijn toevoegen?",
      [
        { text: "Camera openen", onPress: openCamera },
        { text: "Kies uit galerij", onPress: pickFromGallery },
        { text: "Annuleren", style: "cancel" },
      ]
    );
  };

  return (
    <View>
      <Pressable onPress={handlePhotoCardPress} style={styles.photoCard}>
        {displayUri ? (
          <>
            <Image source={{ uri: displayUri }} style={styles.selectedPhoto} />
            <Text style={styles.photoSubtitle}>Foto Wijzigen</Text>
          </>
        ) : (
          <>
            <Image style={styles.photoPlaceholder} source={require("@/assets/images/placeholder.jpg")} />
            <Text style={styles.photoTitle}>Foto Wijzigen</Text>
          </>
        )}
      </Pressable>

      <Modal visible={showCamera} animationType="slide" onRequestClose={closeCamera}>
        <View style={styles.cameraContainer}>
          <CameraView ref={cameraRef} style={styles.camera} facing="back" />

          <View style={styles.cameraControls}>
            <Pressable onPress={closeCamera} style={styles.cancelButton}>
              <Text style={styles.controlText}>Annuleren</Text>
            </Pressable>

            <Pressable onPress={takePhoto} style={styles.shutterButton}>
              <View style={styles.shutterInner} />
            </Pressable>

            <View style={{ width: 70 }} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ProfilePictureCard;

const styles = StyleSheet.create({
  photoCard: {
    padding: 20,
    alignItems: "center",
    gap: 6,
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
    fontSize: 14,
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