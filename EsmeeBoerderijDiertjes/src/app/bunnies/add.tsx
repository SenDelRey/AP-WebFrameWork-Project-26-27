import { useState } from "react";
import { View, Alert, ImageBackground, ScrollView, } from "react-native";
import { useRouter } from "expo-router";
import { useAddBunny } from "@/Hooks/addBunny";

import StepOne from "@/Components/Add page/StepOne";
import StepTwo from "@/Components/Add page/StepTwo";
import { Gender, RabbitColor, Race } from "@/types/types";

export default function AddBunny() {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);

  const [name, setName] = useState("");
  const [gender, setGender] = useState<Gender>("Voedster"); 
  const [imageBase64, setImage64] = useState<string | null>(null);
  const [imageExt, setImageExt] = useState<string | undefined>(undefined);

  const [race, setRace] = useState<Race | null>(null);
  const [color, setColor] = useState<RabbitColor | null>(null);
  const [birth, setBirth] = useState<Date | null>(null);
  const [registrationNumber, setRegistrationNumber] = useState<string>("");

  const { saveBunny, uploading } = useAddBunny();

  const handleSave = async () => {
    if (!gender || !race || !color || !birth) {
    Alert.alert("Ontbrekende gegevens", "Vul alle verplichte velden in.");
    return;
    }

    const { id, error } = await saveBunny({
      name,
      birth_date: birth,
      gender,
      race,
      color: color,
      registration_number: registrationNumber,
      imageBase64,
      imageExt,
    });

    if (error || !id) {
      Alert.alert("Fout bij opslaan", error ?? "Geen ID ontvangen van server.");
    } else {
      Alert.alert("Succes", `${name} is toegevoegd!`, [
        {
          text: "OK",
          onPress: () => {
            router.replace({
              pathname: "/bunnies/[id]",
              params: { id },
            });
          },
        },
      ]);
    }
  };

return (
    <ImageBackground
      source={require("@/assets/images/backgroundOne.png")}
      style={{ flex: 1, backgroundColor: "#F6F8F6" }}
      resizeMode="cover"
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {step === 1 ? (
          <StepOne
            setStep={setStep}
            onImageChange={({ base64, ext }) => {
              setImage64(base64);
              setImageExt(base64 ? ext : undefined);
            }}
            gender={gender}
            name={name}
            setGender={setGender}
            setName={setName}
          />
        ) : (
          <StepTwo
            setStep={setStep}
            birth={birth}
            color={color}
            race={race}
            registrationNumber={registrationNumber}
            setBirth={setBirth}
            setColor={setColor}
            setRace={setRace}
            setRegistrationNumber={setRegistrationNumber}
            onSave={handleSave}
            uploading={uploading}
          />
        )}
      </ScrollView>
    </ImageBackground>
  );
}