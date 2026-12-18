import { VACCINATION_CATALOG, VaccinationType } from "@/types/Vaccination";
import { Picker } from "@react-native-picker/picker";
import { Dispatch, SetStateAction, useState } from "react";
import { StyleSheet } from "react-native"

interface VaxPickerProps {
    vax: VaccinationType | null;
    setVax: Dispatch<SetStateAction<VaccinationType | null>>;
}

const VaxPicker = ({vax, setVax} : VaxPickerProps) => {
    return (
    <Picker
        selectedValue={vax}
        onValueChange={(value) => setVax(value)}
        style={styles.picker}
    >
        <Picker.Item label="Kies een vaccin..." value={null} />
        {(Object.keys(VACCINATION_CATALOG) as VaccinationType[]).map((med) => (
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

export default VaxPicker;