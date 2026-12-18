import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Dispatch, SetStateAction } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface DateBoxProps {
    date: Date | null;
    setDate: Dispatch<SetStateAction<Date | null>>;
    titleLabel: string;
    placeholderLabel: string;
    show: boolean;
    setShow: Dispatch<SetStateAction<boolean>>;
}

const DateBox = ({date, setDate, titleLabel, placeholderLabel, show, setShow} : DateBoxProps) => {

    const handleChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShow(false);
    if (event.type === 'set' && selectedDate) {
        setDate(selectedDate);
    }
    };

    const formattedBirth = date
    ? date.toLocaleDateString('nl-BE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        })
    : String(placeholderLabel);

    return (
      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>{titleLabel}</Text>
        <Pressable
          style={styles.dateButton}
          onPress={() => setShow(true)}
        >
          <Text style={[styles.selectText, !date && styles.selectPlaceholderText]}>{formattedBirth}</Text>
          <Text style={styles.dateIcon}>📅</Text>
        </Pressable>

        {show && (
          <DateTimePicker
            value={date ?? new Date()}
            mode="date"
            maximumDate={new Date()}
            onChange={handleChange}
          />
        )}
      </View>
    )
}

const styles = StyleSheet.create({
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
    sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1B2A21",
    marginBottom: 2,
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
});

 export default DateBox;