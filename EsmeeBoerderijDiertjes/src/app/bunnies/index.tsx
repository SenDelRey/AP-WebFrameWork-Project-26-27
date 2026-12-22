import { DataContext } from "@/Context/DataContext";
import { Link } from "expo-router";
import { useContext, useState } from "react";
import { View, StyleSheet, Pressable, Text, Image, TextInput, FlatList, ImageBackground } from "react-native";

export default function IndexBunnyPage() {
    const [filter, setFilter] = useState<string>("");
    const { items, error, loading, reload } = useContext(DataContext);

    const filteredItems = items.filter((item) => {
      const handle = filter.trim().toLowerCase();
      if (!handle) return true;
      return (
        item.name.toLowerCase().includes(handle)
      );
    });

  return (
    <ImageBackground
      source={require("@/assets/images/backgroundOne.png")}
      style={styles.screen}
      resizeMode="cover"
    >
      <View style={styles.container}>
          <View style={styles.header}>
              <Text style={styles.title}>Mijn Konijnen</Text>
              <Link href={"/bunnies/add"} asChild><Pressable style={styles.addButton}><Text style={styles.addButtonText}>Toevoegen</Text></Pressable></Link>
          </View>
          <View style={styles.searchContainer}>
              <Image source={require("@/assets/images/lookingGlass.jpg")}
                  style={styles.searchIcon}></Image>
              <TextInput style={styles.searchInput} placeholder="Zoek een konijn..." value={filter} onChangeText={(t) => setFilter(t)}></TextInput>
          </View>
        
          {
              error && <View style={styles.errorBox}><Text style={styles.errorText}>{error}</Text></View>
          }

          <FlatList
              style={styles.list}
              contentContainerStyle={styles.listContent}
              data={filteredItems}
              keyExtractor={(item) => item.id.toString()}
              refreshing={loading}
              onRefresh={reload}
              renderItem={({item}) => (
                <View>
                  <Link href={{ pathname: "/bunnies/[id]", params: { id: item.id } }} asChild>
                    <Pressable style={styles.card}>
                        <Image
                          source={
                            item.image_url
                              ? { uri: item.image_url }
                              : require("@/assets/images/placeholder.jpg")
                          }
                          style={styles.image}
                          resizeMode="cover"
                        />
                        <View style={styles.cardInfo}>
                            <View style={styles.nameRow}>
                                <Text style={styles.nameText}>{item.name}</Text>
                                <Text style={styles.genderText}>{item.gender === "Ram" ? "♂" : "♀"}</Text>
                            </View>                                
                            <Text style={styles.raceText}>{item.race}</Text>
                            <Text style={styles.ageText}>{item.age} jaar</Text>
                        </View>
                        <View style={styles.cardActions}>
                            <Pressable style={styles.actionPressable}>
                                <Text style={styles.favText}>Fav</Text>
                                <Text style={styles.chevronText}>{"›"}</Text>
                            </Pressable>
                        </View>
                    </Pressable>
                  </Link>              
                </View>
              )}
          />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F8F6",
  },
  container: {
    flex: 1,
    paddingTop: 28,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1B2A21",
    letterSpacing: -0.4,
  },
  addButton: {
    backgroundColor: "#4F8A65",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E6ECE8",
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
    gap: 10,
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  searchIcon: {
    width: 18,
    height: 18,
    opacity: 0.6,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#1E2923",
    paddingVertical: 0,
  },
  errorBox: {
    backgroundColor: "#FDECEC",
    borderWidth: 1,
    borderColor: "#F5C2C2",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    color: "#B42318",
    fontSize: 13,
    fontWeight: "600",
  },
  list: {
    flex: 1,
  },
  listContent: {
    gap: 12,
    paddingBottom: 24,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E6ECE8",
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    gap: 14,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: "#EDF3EF",
  },
  cardInfo: {
    flex: 1,
    justifyContent: "center",
    gap: 2,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  nameText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E2923",
    letterSpacing: -0.2,
  },
  genderText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4F8A65",
  },
  raceText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#6B7C72",
  },
  ageText: {
    fontSize: 12,
    color: "#8A9990",
    marginTop: 2,
  },
  cardActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionPressable: {
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
  },
  favText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#3F7A56",
    backgroundColor: "#F0F5F2",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    overflow: "hidden",
  },
  chevronText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#3F7A56",
    lineHeight: 24,
  },
});