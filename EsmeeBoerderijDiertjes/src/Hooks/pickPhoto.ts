import { useRef, useState } from "react";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { CameraView, useCameraPermissions } from "expo-camera";

export function usePickPhoto() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageExt, setImageExt] = useState<string>("jpeg");

  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  const pickFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled && result.assets[0].base64) {
      setImageUri(result.assets[0].uri);
      setImageBase64(result.assets[0].base64);
      const ext = result.assets[0].uri.split(".").pop()?.toLowerCase() || "jpeg";
      setImageExt(ext);
    }
  };

  const openCamera = async () => {
    if (!permission?.granted) {
      const permissionResult = await requestPermission();
      if (!permissionResult.granted) {
        Alert.alert("Geen toegang", "Cameratoegang is vereist om foto's te maken.");
        return;
      }
    }
    setShowCamera(true);
  };

  const closeCamera = () => {
    setShowCamera(false);
  };

  const takePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: true,
      });

      if (photo?.base64) {
        setImageUri(photo.uri);
        setImageBase64(photo.base64);
        setImageExt("jpg");
        setShowCamera(false);
      }
    } catch (err: any) {
      Alert.alert("Fout", "Kon geen foto nemen: " + err.message);
    }
  };

  const resetPhoto = () => {
    setImageUri(null);
    setImageBase64(null);
    setImageExt("jpeg");
  };

  return {
    imageUri,
    imageBase64,
    imageExt,
    showCamera,
    cameraRef,
    pickFromGallery,
    openCamera,
    closeCamera,
    takePhoto,
    resetPhoto,
  };
}
