import { DataContext } from "@/Context/DataContext";
import { useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, View, Text } from "react-native";

const BunnyInfo = () => {
  return (
    <View style={styles.container}>
        <Text>Bunny Info</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default BunnyInfo;