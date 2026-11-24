import { DataContext } from "@/Context/DataContext";
import { useGlobalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, View, Text } from "react-native";

const Home = () => {
  const { id } = useGlobalSearchParams<{ id: string }>();
  const { items } = useContext(DataContext);

  const item = items.find((bunny) => String(bunny.id) === String(id));

  if (!item) {
    return (
      <View style={styles.container}>
        <Text>Niet gevonden.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.name}</Text>
      <Text>Geslacht: {item.gender}</Text>
      <Text>Leeftijd: {item.age} jaar</Text>
      <Text>Ras: {item.race}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
});

export default Home;