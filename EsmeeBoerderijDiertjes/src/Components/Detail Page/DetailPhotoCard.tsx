import { useContext, useEffect } from "react";
import { usePickPhoto } from "@/Hooks/pickPhoto";
import { CameraView } from "expo-camera";
import { View, Pressable, Modal, Image, Text, StyleSheet, Alert } from "react-native";
import { DataContext } from "@/Context/DataContext";
import { Bunny } from "@/types/types";

interface PhotoCardProps {
  id: string
  onImageChange?: (data: {
    uri: string | null;
    base64: string | null;
    ext: string;
  }) => void;
}

const DetailPhotoCard = ({ onImageChange, id }: PhotoCardProps) => {
  const { items, loading } = useContext(DataContext);
  const item = items.find((bunny : Bunny) => String(bunny.id) === String(id));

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
    onImageChange?.({
      uri: imageUri,
      base64: imageBase64,
      ext: imageExt,
    });
  }, [imageUri, imageBase64, imageExt]);

  const displayUri = imageUri ?? item?.image_url;

  const handlePhotoCardPress = () => {
    Alert.alert(
      "Foto wijzigen",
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
          <Image source={{ uri: displayUri }} style={styles.avatar} />
        ) : (
          <Image
            style={[styles.avatar, styles.placeholder]}
            source={require("@/assets/images/placeholder.jpg")}
          />
        )}
        <Text style={styles.subtitle}>Wijzigen</Text>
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

export default DetailPhotoCard;

const styles = StyleSheet.create({
  photoCard: {
    alignItems: "center",
    gap: 4,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    backgroundColor: "#EFECE6",
  },
  placeholder: {
    borderStyle: "dashed",
    borderColor: "#A8C6B3",
  },
  subtitle: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7C72",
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
});