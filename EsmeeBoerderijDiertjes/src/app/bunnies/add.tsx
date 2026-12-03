import { useState } from "react";
import { View, Alert, } from "react-native";
import { useRouter } from "expo-router";
import { useAddBunny } from "@/Hooks/addBunny";

import StepOne from "@/Components/Add page/StepOne";
import StepTwo from "@/Components/Add page/StepTwo";
import { Gender, RabbitColor, Race } from "@/types/types";

export default function AddBunny() {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);

  const [name, setName] = useState("");
  const [gender, setGender] = useState<Gender>("Female"); 
  const [imageBase64, setImage64] = useState<string | null>(null);
  const [imageExt, setImageExt] = useState<string | undefined>(undefined);

  const [race, setRace] = useState<Race | null>(null);
  const [color, setColor] = useState<RabbitColor | null>(null);
  const [birth, setBirth] = useState<Date | null>(null);
  const [registrationNumber, setRegistrationNumber] = useState<number | null>(null)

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
    <View>
      {
        step === 1 ? <StepOne setStep={setStep} onImageChange={({ base64, ext }) => {setImage64(base64); setImageExt(base64 ? ext : undefined);}}
          gender={gender} name={name} setGender={setGender} setName={setName}
        /> : <StepTwo setStep={setStep} birth={birth} color={color} race={race} registrationNumber={registrationNumber} setBirth={setBirth} setColor={setColor} setRace={setRace} setRegistrationNumber={setRegistrationNumber}/>
      }
    </View>
  )
}