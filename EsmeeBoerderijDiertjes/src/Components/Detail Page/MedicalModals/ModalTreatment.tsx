import { Bunny, ModalType } from "@/types/types"
import { Dispatch, SetStateAction } from "react"
import { Modal, Pressable, StyleSheet, View, Text, Image } from "react-native"
import { Ionicons } from "@expo/vector-icons"

export interface ModalVetProps {
  activeModal: ModalType
  setActiveModal: Dispatch<SetStateAction<ModalType>>
  item: Bunny | undefined
}

const ModalTreatment = ({ activeModal, setActiveModal, item }: ModalVetProps) => {
  return (
    <Modal
      visible={activeModal === "treatment"}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setActiveModal(false)}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.title}>Nieuwe Medische Informatie</Text>
              <Text style={styles.subtitle}>
                Kies welk type controle u wilt toevoegen:
              </Text>
            </View>
            <Pressable
              style={styles.closeButton}
              onPress={() => setActiveModal(false)}
            >
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>

          <View style={styles.optionsList}>
            <Pressable style={styles.card} onPress={() => setActiveModal("med")}>
              <Image style={[styles.icon, styles.blueIcon]} source={require("@/assets/images/medicatie.png")}/>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>Eigen Controle</Text>
                <Text style={styles.cardSubtitle}>
                  Zelf uitgevoerde gezondheidscheck
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </Pressable>

            <Pressable style={styles.card} onPress={() => setActiveModal("vet")}>
              <Image style={[styles.icon, styles.greenIcon]} source={require("@/assets/images/vaccinatie.png")}/>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>Dierenarts controle</Text>
                <Text style={styles.cardSubtitle}>Vaccinatie of varia</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </Pressable>
          </View>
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
    gap: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 20,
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
  optionsList: {
    gap: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 14,
    gap: 14,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  blueIcon: {
    backgroundColor: "#EFF6FF",
  },
  greenIcon: {
    backgroundColor: "#F0FDF4",
  },
  cardText: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  cardSubtitle: {
    fontSize: 13,
    color: "#6B7280",
  },
  chevron: {
    fontSize: 18,
    color: "#9CA3AF",
    fontWeight: "500",
  },
})

export default ModalTreatment