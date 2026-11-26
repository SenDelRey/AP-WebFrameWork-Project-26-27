import { DataContext } from "@/Context/DataContext";
import { useGlobalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, View, Text, Image } from "react-native";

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
      <Image
        source={
          item.image_url
            ? { uri: item.image_url }
            : require("@/assets/images/placeholder.jpg")
        }
        style={styles.image}
        resizeMode="cover"
      />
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
    alignItems: "center", // centers the image and text
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 16,
    marginBottom: 16,
    backgroundColor: "#EDF3EF",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
});

export default Home;