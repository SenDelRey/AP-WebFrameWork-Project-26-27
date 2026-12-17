import { BunnyMedicine, MEDICINE_CATALOG } from "@/types/Medicine"
import { Bunny, ModalType } from "@/types/types"
import { Picker } from "@react-native-picker/picker"
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Dispatch, SetStateAction, useState } from "react"
import { Modal, Pressable, StyleSheet, View, Text, Image, TextInput } from "react-native"
import { useMedicalRecords } from "@/Hooks/addMedical";
import { supabase } from "@/lib/supabase";


export interface ModalVetProps {
  activeModal: ModalType
  setActiveModal: Dispatch<SetStateAction<ModalType>>
  item: Bunny | undefined
}

const ModalMeds = ({ activeModal, setActiveModal, item }: ModalVetProps) => {

  const { addRecord, saving } = useMedicalRecords("medications");

  const handleSave = async () => {
    if (!item?.id) return;

    // 1. Upsert on bunny_id: updates weight_kg if the row exists, inserts if it doesn't, and returns the id
    const { data: medicalRow, error: medicalError } = await supabase
      .from("medical")
      .upsert(
        { bunny_id: item.id, weight_kg: weight },
        { onConflict: "bunny_id" }
      )
      .select("id")
      .single();

    if (medicalError) {
      alert(medicalError.message);
      return;
    }

    // 2. Insert into medications using the returned medicalRow.id
    const { error: medError } = await addRecord({
      bunny_id: item.id,
      medical_id: medicalRow.id,
      medicine: medicine,
      notes: note,
      start_date: (startDate ?? new Date()).toLocaleDateString("en-CA"),
      end_date: endDate ? endDate.toLocaleDateString("en-CA") : null,
    });

    if (medError) {
      alert(medError);
      return;
    }

    setActiveModal(false);
  };

  const [medicine, setMedicine] = useState<BunnyMedicine | null>(null);
  const [weight, setWeight] = useState<number>(Number(item?.medical?.weight_kg))
  const [note, setNote] = useState<string>("")

  if (!weight) {
    setWeight(5)
  }

const [activePicker, setActivePicker] = useState<"start" | "end" | null>(null);
const [startDate, setStartDate] = useState<Date | null>(null);
const [endDate, setEndDate] = useState<Date | null>(null);

const handleChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
  const currentField = activePicker;
  setActivePicker(null);

  if (event.type === "set" && selectedDate) {
    if (currentField === "start") {
      setStartDate(selectedDate);

      if (endDate && selectedDate > endDate) {
        setEndDate(null);
      }
    } else if (currentField === "end") {
      setEndDate(selectedDate);
    }
  }
};

const formatDate = (d: Date | null, fallback: string) =>
  d
    ? d.toLocaleDateString("nl-BE", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : fallback;

  return (
    <Modal
      visible={activeModal === "med"}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setActiveModal(false)}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.topRow}>
            <View style={styles.badge}>
              <Image style={styles.badgeIcon} />
              <Text style={styles.badgeText}>Eigen Controle</Text>
            </View>
            <Pressable style={styles.closeButton} onPress={() => setActiveModal(false)}>
              <Text style={styles.closeText}>X</Text>
            </Pressable>
          </View>

          <View style={styles.titleBlock}>
            <Text style={styles.title}>Eigen Controle</Text>
            <Text style={styles.subtitle}>Nieuwe gezondheidscontrole toevoegen</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Gewicht:</Text>
              <View style={styles.weightRow}>
                <Text style={styles.weightUnit}>Gewicht (kg)</Text>
                <View style={styles.stepper}>
                  <Pressable
                    style={styles.stepButton}
                    onPress={() => setWeight((prev) => Math.max(0, Math.round((prev - 0.1) * 10) / 10))}
                  >
                    <Text style={styles.stepButtonText}>-</Text>
                  </Pressable>

                  <Text style={styles.weightValue}>{weight.toFixed(1)} kg</Text>

                  <Pressable
                    style={styles.stepButton}
                    onPress={() => setWeight((prev) => Math.round((prev + 0.1) * 10) / 10)}
                  >
                    <Text style={styles.stepButtonText}>+</Text>
                  </Pressable>
                </View>
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Medicatie:</Text>
              <View style={styles.pickerWrapper}>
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
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Bijzonderheden en aandachtspunten</Text>
              <TextInput
                style={styles.textArea}
                value={note}
                onChangeText={(e) => setNote(e)}
                placeholder="Voer hier opmerkingen of bijzonderheden in..."
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.dateRow}>
              <Pressable
                style={[styles.dateButton, { flex: 1 }]}
                onPress={() => setActivePicker("start")}
              >
                <Text style={styles.dateText}>{formatDate(startDate, "Startdatum")}</Text>
                <Text style={styles.dateIcon}>📅</Text>
              </Pressable>

              <Pressable
                style={[styles.dateButton, { flex: 1 }]}
                onPress={() => setActivePicker("end")}
              >
                <Text style={styles.dateText}>{formatDate(endDate, "Einddatum")}</Text>
                <Text style={styles.dateIcon}>📅</Text>
              </Pressable>
            </View>

            {activePicker && (
              <DateTimePicker
                value={
                  activePicker === "start"
                    ? startDate ?? new Date()
                    : endDate ?? startDate ?? new Date()
                }
                mode="date"
                minimumDate={activePicker === "end" && startDate ? startDate : undefined}
                onChange={handleChange}
              />
            )}
          </View>

          <Pressable style={styles.saveButton} onPress={handleSave} disabled={saving}>
            <Text style={styles.saveButtonText}>{saving ? "Opslaan..." : "Opslaan"}</Text>
          </Pressable>
          <Pressable style={styles.cancelButton} onPress={() => setActiveModal(false)}>
            <Text style={styles.cancelButtonText}>Close here</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}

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
    padding: 20,
    paddingBottom: 40,
    gap: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFF6FF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    gap: 6,
  },
  badgeIcon: {
    width: 16,
    height: 16,
    backgroundColor: "#2563EB",
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2563EB",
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
  form: {
    gap: 14,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  chipsList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
  chipSelected: {
    backgroundColor: "#ECFDF5",
    borderColor: "#10B981",
  },
  chipText: {
    fontSize: 13,
    color: "#374151",
  },
  chipTextSelected: {
    color: "#065F46",
    fontWeight: "600",
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
  picker: {
    color: "#111827",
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
  dateButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
  },
  dateText: {
    fontSize: 14,
    color: "#111827",
  },
  dateIcon: {
    fontSize: 16,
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
  weightRow: {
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
weightUnit: {
  fontSize: 14,
  color: "#111827",
},
stepper: {
  flexDirection: "row",
  alignItems: "center",
  gap: 12,
},
stepButton: {
  width: 30,
  height: 30,
  borderRadius: 15,
  backgroundColor: "#F3F4F6",
  alignItems: "center",
  justifyContent: "center",
},
stepButtonText: {
  fontSize: 18,
  fontWeight: "600",
  color: "#111827",
},
weightValue: {
  fontSize: 15,
  fontWeight: "600",
  color: "#111827",
  minWidth: 52,
  textAlign: "center",
},
dateRow: {
    flexDirection: "row",
    gap: 10,
  },
});

export default ModalMeds;