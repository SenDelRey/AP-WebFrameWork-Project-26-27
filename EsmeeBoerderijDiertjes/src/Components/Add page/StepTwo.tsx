import { Dispatch, SetStateAction, useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, Alert } from "react-native";
import type { RabbitColor, Race } from "@/types/types";
import { Picker } from "@react-native-picker/picker";

import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { colors, races } from "../../../Data/Add/StepTwo";

interface StepTwoProps {
  setStep: Dispatch<SetStateAction<number>>;
  race: Race | null;
  setRace: Dispatch<SetStateAction<Race | null>>;
  color: RabbitColor | null;
  setColor: Dispatch<SetStateAction<RabbitColor | null>>;
  birth: Date | null;
  setBirth: Dispatch<SetStateAction<Date | null>>;
  registrationNumber: string
  setRegistrationNumber: Dispatch<SetStateAction<string>>
  onSave: () => void;
  uploading: boolean;
}

const StepTwo = ({setStep, birth, color, race, registrationNumber, setBirth, setColor, setRace, setRegistrationNumber, onSave, uploading} : StepTwoProps) => {

  const [show, setShow] = useState(false);  

  const nextStepHandle = () => {
    if (!race || !birth || registrationNumber === null) {
      Alert.alert("Ontbrekende gegevens", "Gelieve het ras, geboortedatum en volgnummer in te geven.");
      return;
    } else {
      onSave()
    }    
  };

  const handleChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShow(false);
    if (event.type === 'set' && selectedDate) {
      setBirth(selectedDate);
    }
  };

  const formattedBirth = birth
    ? birth.toLocaleDateString('nl-BE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : "Geboortedatum";

  return (
    <View style={styles.stepContainer}>
      <View style={styles.progressRow}>
        <View style={styles.progressBarActive} />
        <Text style={styles.progressLabel}>Stap 2 van 2</Text>
        <View style={styles.progressBarActive} />
      </View>

      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>Uiterlijk & Ras</Text>
        <View style={styles.selectButton}>
          <Picker
            selectedValue={race}
            onValueChange={(value) => setRace(value)}
          >
            <Picker.Item label="Kies een ras..." value={null} />
            {races.map((r) => (
              <Picker.Item key={r} label={r} value={r} />
            ))}
          </Picker>
        </View>

        <Text style={styles.optionalLabel}>Optioneel</Text>
        <View style={styles.selectButton}>
          <Picker
            selectedValue={color}
            onValueChange={(value) => setColor(value)}
          >
            <Picker.Item label="Kleur/Patroon..." value={null} />
            {colors.map((c) => (
              <Picker.Item key={c} label={c} value={c} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>Belangrijke datums</Text>
        <Pressable
          style={styles.dateButton}
          onPress={() => setShow(true)}
        >
          <Text style={[styles.selectText, !birth && styles.selectPlaceholderText]}>{formattedBirth}</Text>
          <Text style={styles.dateIcon}>📅</Text>
        </Pressable>

        {show && (
          <DateTimePicker
            value={birth ?? new Date()}
            mode="date"
            maximumDate={new Date()}
            onChange={handleChange}
          />
        )}
      </View>

      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>Identificatie</Text>
        <TextInput
          style={styles.input}
          placeholder="Volgnummer..."
          keyboardType="numeric"
          value={registrationNumber}
          onChangeText={(text) => {
            const cleaned = text.replace(/[^0-9]/g, "");
            setRegistrationNumber(cleaned);
          }}
        />
      </View>

      <View style={styles.actionRow}>
        <Pressable style={styles.backButton} onPress={() => setStep(1)}>
          <Text style={styles.backButtonText}>Vorige</Text>
        </Pressable>
        <Pressable style={styles.saveButton} onPress={nextStepHandle} disabled={uploading}>
          <Text style={styles.nextButtonText}>{uploading ? "Bezig..." : "Opslaan!"}</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default StepTwo;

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
});