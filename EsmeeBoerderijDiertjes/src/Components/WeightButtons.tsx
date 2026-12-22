import { Dispatch, SetStateAction } from "react";
import { Pressable, Text, StyleSheet } from "react-native";

interface WeightButtonsProps {
  weight: number;
  setWeight: Dispatch<SetStateAction<number>>;
}

// I will prob forget this, this component is shared in [id]/index and modalmeds

const WeightButtons = ({setWeight, weight} : WeightButtonsProps) => {
  return (
    <>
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
    </>
  )
}

const styles = StyleSheet.create({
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
});

export default WeightButtons;