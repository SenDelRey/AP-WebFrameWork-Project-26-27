import { Bunny, ModalType } from "@/types/types"
import { Dispatch, SetStateAction } from "react"
import { Modal, Pressable, StyleSheet, View, Text } from "react-native"

export interface ModalVetProps {
  activeModal: ModalType
  setActiveModal: Dispatch<SetStateAction<ModalType>>
  item: Bunny | undefined
}

const ModalTreatment = ({activeModal, setActiveModal, item} : ModalVetProps) => {

  return (
    <Modal
      visible={activeModal === "treatment"}
      animationType="slide"
      onRequestClose={() => setActiveModal(false)}
    >
      <View>
        <View>
          <Text>Meds</Text>
        </View>
        <Pressable onPress={() => setActiveModal(false)}><Text>Close here</Text></Pressable>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
});

export default ModalTreatment;