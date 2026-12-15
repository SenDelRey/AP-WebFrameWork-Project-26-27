import { ModalType } from "@/types/types"
import { Dispatch, SetStateAction } from "react"
import { Modal, StyleSheet, View } from "react-native"

interface ModalVetProps {
  activeModal: ModalType
  setActiveModal: Dispatch<SetStateAction<ModalType>>
}

const ModalRemoveItem = () => {

  return (
    <View>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
});

export default ModalRemoveItem;