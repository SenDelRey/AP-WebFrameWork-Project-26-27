import { Link } from "expo-router";
import { useState } from "react";
import { View, StyleSheet, Pressable, ScrollView, Text, Image, TextInput } from "react-native";

export default function Notes() {

  return (
    <View style={styles.container}>
        <Text>Adding page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 28,
  },
});