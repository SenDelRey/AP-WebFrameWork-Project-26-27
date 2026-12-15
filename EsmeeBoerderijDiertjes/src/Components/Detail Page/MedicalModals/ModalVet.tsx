import { Bunny, ModalType } from "@/types/types";
import { Dispatch, SetStateAction } from "react";
import { Modal, StyleSheet, View, Text, Pressable } from "react-native"

export interface ModalVetProps {
  activeModal: ModalType
  setActiveModal: Dispatch<SetStateAction<ModalType>>
  item: Bunny | undefined
}

const ModalVet = ({activeModal, setActiveModal, item} : ModalVetProps) => {

  return (
    <Modal
      visible={activeModal === "vet"}
      animationType="slide"
      onRequestClose={() => {
        setActiveModal(false)
      }}
      >
        <View style={styles.container}>
          <View style={{flexDirection: "row", gap: 100}}>
            <View>
              <Text>Dierenartsbezoek</Text>
              <Text>{item?.name} - Cliniekgegevens</Text>
            </View>
            <Pressable onPress={() => setActiveModal(false)}><Text>X</Text></Pressable>
          </View>
          <View style={{flexDirection: "row", gap: 50}}>
            <Text>Dierenartsbezoeken historie</Text>
            <Pressable><Text>+ Toevoegen</Text></Pressable>
          </View>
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

export default ModalVet;