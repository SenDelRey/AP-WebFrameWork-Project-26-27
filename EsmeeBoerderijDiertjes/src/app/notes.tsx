import { Text, View, StyleSheet, ScrollView, Image, Pressable } from "react-native";

const Bunnies = [
  { id: "1", name: "LeChonk" },
  { id: "2", name: "Bram" },
  { id: "3", name: "Snuffel" },
  { id: "4", name: "Pluis" },
];

const ProfileImage = () => {
  return (
    <>
      {Bunnies.map((bunny) => (
        <Pressable key={bunny.id} style={styles.bunnyItem}>
          <Image
            source={require("@/assets/images/placeholder.jpg")}
            style={styles.ProfileImage}
            resizeMode="cover"
          />
          <Text>{bunny.name}</Text>
        </Pressable>
      ))}
    </>
  );
};

export default function Notes() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.TitleAndImage}>
          <Text style={styles.title}>Notities</Text>
          <Pressable><Image source={require("@/assets/images/lookingGlass.jpg")} style={styles.SearchImage}></Image></Pressable>
        </View>
        <Text style={styles.subtitle}>Zorg en herinneringen voor je beestjes</Text>
      </View>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.animalScroll}
        contentContainerStyle={styles.AnimalContainer}
      >
        <ProfileImage />
      </ScrollView>

      

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    backgroundColor: "#F6F8F6",
    paddingTop: 28,
    gap: 16,
  },
  header: {
    width: "100%",
    paddingHorizontal: 22,
    gap: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1B2A21",
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64746B",
  },
  animalScroll: {
    flexGrow: 0,
    width: "100%",
  },
  AnimalContainer: {
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 22,
    gap: 14,
  },
  ProfileImage: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2.5,
    borderColor: "#4F8A65",
    backgroundColor: "#FFFFFF",
  },
  SearchImage: {
    width: 35,
    height: 35,
  },
  TitleAndImage: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  bunnyItem: {
    alignItems: "center",
    gap: 6,
  },
});