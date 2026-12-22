import { Picker } from "@react-native-picker/picker";
import { View, StyleSheet } from "react-native";

type PickerCardProps<T extends string> = {
  value: T | null;
  onChange: (value: T | null) => void;
  options: readonly T[];
  placeholder: string;
};

const PickerCard = <T extends string>({
  value,
  onChange,
  options,
  placeholder,
}: PickerCardProps<T>) => {
  return (
    <View style={styles.pickerContainer}>
      <Picker
        selectedValue={value}
        onValueChange={(itemValue) => onChange(itemValue)}
        style={styles.picker}
        dropdownIconColor="#6E5D4F"
      >
        <Picker.Item
          label={placeholder}
          value={null}
          color="#8C7A6B"
          style={styles.pickerItem}
        />
        {options.map((item) => (
          <Picker.Item
            key={item}
            label={item}
            value={item}
            color="#3B281E"
            style={styles.pickerItem}
          />
        ))}
      </Picker>
    </View>
  );
};

export default PickerCard;

const styles = StyleSheet.create({
infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    gap: 12, // prevents the label and picker from touching
    borderBottomWidth: 1,
    borderBottomColor: "#E8DFD3",
  },
  label: {
    fontSize: 14,
    color: "#6E5D4F",
    flexShrink: 0, // keeps the label on one line
  },
  pickerContainer: {
    flex: 1,
    maxWidth: 200, // keeps it aligned nicely to the right side of the row
    height: 36,
    justifyContent: "center",
    backgroundColor: "#FBF8F3",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E8DFD3",
    overflow: "hidden",
  },
  picker: {
    width: "100%",
    height: 50, // Android needs a slightly taller picker internally so text isn't clipped
    color: "#3B281E",
  },
  pickerItem: {
    fontSize: 14,
    fontWeight: "600",
  },
});