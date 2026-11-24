import { DataContext } from "@/Context/DataContext";
import { useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, View, Text } from "react-native";

const FamilyTree = () => {
  return (
    <View style={styles.container}>
        <Text>Family Tree</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default FamilyTree;