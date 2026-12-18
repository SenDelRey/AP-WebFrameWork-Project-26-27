import { BunnyMedicine, MEDICINE_CATALOG } from "@/types/Medicine";
import { Picker } from "@react-native-picker/picker";
import { Dispatch, SetStateAction, useState } from "react";
import { StyleSheet } from "react-native"

interface MedPickerProps {
  medicine: BunnyMedicine | null;
  setMedicine: Dispatch<SetStateAction<BunnyMedicine | null>>;
}

const MedPicker = ({medicine, setMedicine} : MedPickerProps) => {
    return (
        <Picker
        selectedValue={medicine}
        onValueChange={(value) => setMedicine(value)}
        style={styles.picker}
        >
        <Picker.Item label="Kies een medicijn..." value={null} />
        {(Object.keys(MEDICINE_CATALOG) as BunnyMedicine[]).map((med) => (
            <Picker.Item key={med} label={med} value={med} />
        ))}
        </Picker>
    )
}

const styles = StyleSheet.create({
    picker: {
        color: "#111827",
    },
});

export default MedPicker;