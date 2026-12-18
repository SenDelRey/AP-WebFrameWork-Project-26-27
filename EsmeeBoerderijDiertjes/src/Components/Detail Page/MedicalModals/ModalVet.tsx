import DateBox from "@/Components/DateBox";
import { useMedicalRecords } from "@/Hooks/addMedical";
import { supabase } from "@/lib/supabase";
import { BunnyMedicine, MEDICINE_CATALOG } from "@/types/Medicine";
import { Bunny, ModalType, VisitStatus } from "@/types/types";
import { Picker } from "@react-native-picker/picker";
import { Dispatch, SetStateAction, useState } from "react";
import { Modal, StyleSheet, View, Text, Pressable, TextInput, Switch, ScrollView } from "react-native";
import VaxPicker from "./VaxPicker";
import MedPicker from "./MedPicker";
import { VaccinationType } from "@/types/Vaccination";

export interface ModalVetProps {
  activeModal: ModalType;
  setActiveModal: Dispatch<SetStateAction<ModalType>>;
  item: Bunny | undefined;
}

const ModalVet = ({ activeModal, setActiveModal, item }: ModalVetProps) => {
  const [clinicName, setClinicName] = useState<string>("");
  const [vetName, setVetName] = useState<string>("");
  const [vetDate, setVetDate] = useState<Date | null>(null);
  const [reason, setReason] = useState<string | false>(false);
  const [annualCheck, setAnnualCheck] = useState<boolean>(false);
  const [extraNote, setExtraNote] = useState<string>("");

  const [show, setShow] = useState(false);
  const [medicine, setMedicine] = useState<BunnyMedicine | null>(null);
  const [vax, setVax] = useState<VaccinationType | null>(null);

  const { addRecord, saving } = useMedicalRecords("veterinarian_visits");

  const handleSave = async () => {
    if (!item?.id) return;

    // 1. Get existing medical_id or create one via upsert (without overwriting weight_kg)
    const { data: medicalRow, error: medicalError } = await supabase
      .from("medical")
      .upsert(
        { bunny_id: item.id },
        { onConflict: "bunny_id" }
      )
      .select("id")
      .single();

    if (medicalError) {
      alert(medicalError.message);
      return;
    }

    const formattedDate = (vetDate ?? new Date()).toLocaleDateString("en-CA");

    // 2. Use addRecord for veterinarian_visits and destructure data as visitRow
    const { data: visitRow, error: visitError } = await addRecord({
      bunny_id: item.id,
      medical_id: medicalRow.id,
      clinic_name: clinicName,
      vet_name: vetName || null,
      visit_date: formattedDate,
      reason: reason || "Controle",
      is_annual_checkup: annualCheck,
      notes: extraNote || null,
      status: "completed",
    });

    if (visitError || !visitRow) {
      alert(visitError ?? "Kon dierenartsbezoek niet opslaan");
      return;
    }

    // 3. If a medicine was chosen, link it to this vet visit via vet_id
    if (reason === "med" && medicine) {
      const { error: medError } = await supabase.from("medications").insert({
        bunny_id: item.id,
        medical_id: medicalRow.id,
        vet_id: visitRow.id,
        medicine: medicine,
        notes: extraNote || null,
        start_date: formattedDate,
      });

      if (medError) {
        alert(medError.message);
        return;
      }
    }

    // 4. If a vaccination was chosen, link it to this vet visit via vet_id
    if (reason === "vax" && vax) {
      const validUntilDate = new Date(vetDate ?? new Date());
      validUntilDate.setFullYear(validUntilDate.getFullYear() + 1);

      const { error: vaxError } = await supabase.from("vaccinations").insert({
        bunny_id: item.id,
        medical_id: medicalRow.id,
        vet_id: visitRow.id,
        vaccination: vax, // <-- match your column name
        administered_date: formattedDate, // <-- match your Supabase column name
        valid_until: validUntilDate.toLocaleDateString("en-CA"),
        notes: extraNote || null,
      });

      if (vaxError) {
        alert(vaxError.message);
        return;
      }
    }

    setActiveModal(false);
  };

  return (
    <Modal
      visible={activeModal === "vet"}
      animationType="slide"
      transparent={true}
      onRequestClose={() => {
        setActiveModal(false);
      }}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Fixed header */}
          <View style={styles.topRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.title}>Dierenartsbezoek</Text>
              <Text style={styles.subtitle}>{item?.name} - Cliniekgegevens</Text>
            </View>
            <Pressable style={styles.closeButton} onPress={() => setActiveModal(false)}>
              <Text style={styles.closeText}>X</Text>
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Klinieknaam</Text>
              <TextInput
                style={styles.input}
                placeholder="Vul klinieknaam in..."
                placeholderTextColor="#9CA3AF"
                onChangeText={(e) => setClinicName(e)}
                value={clinicName}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Naam dierenarts</Text>
              <TextInput
                style={styles.input}
                placeholder="Naam van dierenarts..."
                placeholderTextColor="#9CA3AF"
                onChangeText={(e) => setVetName(e)}
                value={vetName}
              />
            </View>

            <DateBox
              date={vetDate}
              setDate={setVetDate}
              titleLabel="Bezoekdatum"
              placeholderLabel="Selecteer datum"
              show={show}
              setShow={setShow}
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Reden van bezoek</Text>
              <View style={styles.reasonRow}>
                <Pressable
                  style={[styles.reasonButton, reason === "vax" && styles.reasonButtonActive]}
                  onPress={() => setReason("vax")}
                >
                  <Text style={[styles.reasonText, reason === "vax" && styles.reasonTextActive]}>
                    Vaccinatie
                  </Text>
                </Pressable>
                <Pressable
                  style={[styles.reasonButton, reason === "med" && styles.reasonButtonActive]}
                  onPress={() => setReason("med")}
                >
                  <Text style={[styles.reasonText, reason === "med" && styles.reasonTextActive]}>
                    Medicatie
                  </Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.label}>Jaarlijke controle?</Text>
              <Switch onValueChange={() => setAnnualCheck((prev) => !prev)} value={annualCheck} />
            </View>

            {reason === "med" ? (
              <MedPicker medicine={medicine} setMedicine={setMedicine} />
            ) : reason === "vax" ? (
              <VaxPicker vax={vax} setVax={setVax}/>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Opmerkingen</Text>
              <TextInput
                style={styles.textArea}
                placeholder="Voer hier extra opmerkingen of bijzonderheden in..."
                placeholderTextColor="#9CA3AF"
                onChangeText={(e) => setExtraNote(e)}
                value={extraNote}
              />
            </View>

            <Pressable style={styles.saveButton} onPress={handleSave} disabled={saving}>
              <Text style={styles.saveButtonText}>{saving ? "Opslaan..." : "Opslaan"}</Text>
            </Pressable>
            <Pressable style={styles.cancelButton} onPress={() => setActiveModal("treatment")}>
              <Text style={styles.cancelButtonText}>Terug gaan?</Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "flex-end",
  },
container: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    maxHeight: "88%",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  scrollContent: {
    gap: 14,
    paddingBottom: 40,
  },
  titleBlock: {
    gap: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4B5563",
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },
  reasonRow: {
    flexDirection: "row",
    gap: 10,
  },
  reasonButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  reasonButtonActive: {
    backgroundColor: "#EFF6FF",
    borderColor: "#2563EB",
  },
  reasonText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  reasonTextActive: {
    color: "#2563EB",
    fontWeight: "600",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 12,
    minHeight: 76,
    textAlignVertical: "top",
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },
  saveButton: {
    backgroundColor: "#1A73E8",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  cancelButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#111827",
    fontSize: 15,
    fontWeight: "500",
  },
});

export default ModalVet;