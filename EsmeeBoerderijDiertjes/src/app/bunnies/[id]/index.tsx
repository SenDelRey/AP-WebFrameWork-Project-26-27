import { DataContext } from "@/Context/DataContext";
import { useGlobalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, View, Text, Image, FlatList } from "react-native";

const Home = () => {
  const { id } = useGlobalSearchParams<{ id: string }>();
  const { items, loading, reload } = useContext(DataContext);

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
      <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
        <Image
        source={
          item.image_url
            ? { uri: item.image_url }
            : require("@/assets/images/placeholder.jpg")
        }
        style={styles.image}
        resizeMode="cover"
        />
        <View style={{ flex: 1 }}>
          <View style={{flexDirection: "row"}}>
            <Text style={styles.title}>{item.name}</Text>
            <Text>{item.gender === "Male" ? "♂" : "♀"}</Text>
          </View>
          <Text>Leeftijd: {item.age} jaar</Text> 
        </View>
      </View>

      <View>
        <Text>Algemene Informatie</Text>

        <Text>Geboortedatum: {item.age}</Text>
        <Text>Geslacht: {item.gender}</Text>
        <Text>Adoptiedag: {item.adoption_day}</Text>
      </View>

      <View>
        <Text>Kenmerken</Text>
      </View>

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
    width: 150,
    height: 150,
    borderRadius: 100,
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