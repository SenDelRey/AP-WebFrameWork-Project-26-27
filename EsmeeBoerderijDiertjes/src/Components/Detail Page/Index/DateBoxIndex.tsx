import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Dispatch, SetStateAction } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface DateBoxProps {
  date: Date | null;
  setDate: Dispatch<SetStateAction<Date | null>>;
  titleLabel?: string;
  placeholderLabel?: string;
  show: boolean;
  setShow: Dispatch<SetStateAction<boolean>>;
  lastRow?: boolean;
}

const DateBoxIndex = ({
  date,
  setDate,
  titleLabel,
  placeholderLabel,
  show,
  setShow,
  lastRow,
}: DateBoxProps) => {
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
    : placeholderLabel;

  return (
    <View style={[styles.infoRow, lastRow && styles.lastRow]}>
      <Text style={styles.label}>{titleLabel}</Text>

      <Pressable
        style={styles.dateButton}
        onPress={() => setShow(true)}
      >
        <Text style={[styles.selectText, !date && styles.selectPlaceholderText]}>
          {formattedBirth}
        </Text>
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
  );
};

const styles = StyleSheet.create({
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E8DFD3",
  },
  lastRow: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  label: {
    fontSize: 14,
    color: "#6E5D4F",
    flexShrink: 0,
  },
dateButton: {
    flex: 1,
    maxWidth: 145,
    height: 36,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FBF8F3",
    borderWidth: 1,
    borderColor: "#E8DFD3",
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  selectText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3B281E",
  },
  selectPlaceholderText: {
    fontWeight: "400",
    color: "#8C7A6B",
  },
  dateIcon: {
    fontSize: 14,
  },
});

export default DateBoxIndex;