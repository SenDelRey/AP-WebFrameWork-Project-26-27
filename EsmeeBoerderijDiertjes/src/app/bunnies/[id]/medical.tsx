import { DataContext } from "@/Context/DataContext";
import { useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, View, Text } from "react-native";

const Medical = () => {
  return (
    <View style={styles.container}>
        <Text>Medical page</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Medical;