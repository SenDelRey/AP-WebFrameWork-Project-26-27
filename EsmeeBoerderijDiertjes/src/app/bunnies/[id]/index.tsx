import { DataContext } from "@/Context/DataContext";
import { useGlobalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, View, Text, Image, ScrollView, ActivityIndicator } from "react-native";

const Home = () => {
  const { id } = useGlobalSearchParams<{ id: string }>();
  const { items, loading } = useContext(DataContext);

  const item = items.find((bunny) => String(bunny.id) === String(id));

  if (!item && loading) {
    return (
      <View style={styles.emptyContainer}>
        <ActivityIndicator size="large" color="#3F7A56" />
      </View>
    );
  }

  if (!item) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Niet gevonden.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Image
          source={
            item.image_url
              ? { uri: item.image_url }
              : require("@/assets/images/placeholder.jpg")
          }
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.genderSymbol}>
              {item.gender === "Male" ? "♂" : "♀"}
            </Text>
          </View>
          <Text style={styles.subText}>{item.race}</Text>
          <Text style={styles.subText}>{item.age} jaar</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Algemene Informatie</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Geboortedatum</Text>
          <Text style={styles.value}>{/* insert function */}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Geslacht</Text>
          <Text style={styles.value}>
            {item.gender === "Male" ? "Mannetje" : "Vrouwtje"}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Ras</Text>
          <Text style={styles.value}>{item.race}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Kleur</Text>
          <Text style={styles.value}>{item.color || "-"}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Gewicht</Text>
          <Text style={styles.value}>{/* insert function */}</Text>
        </View>

        <View style={[styles.infoRow, styles.lastRow]}>
          <Text style={styles.label}>Adoptiedag</Text>
          <Text style={styles.value}>{item.adoption_day || "-"}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Kenmerken</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Karakter</Text>
          <Text style={styles.value}>{/* insert function */}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Gecastreerd / Gesteriliseerd</Text>
          <Text style={styles.value}>{/* insert function */}</Text>
        </View>

        <View style={[styles.infoRow]}>
          <Text style={styles.label}>Voeding / Dieet</Text>
          <Text style={styles.value}>{/* insert function */}</Text>
        </View>

        <View style={[styles.infoRow]}>
          <Text style={styles.label}>Conditiescore</Text>
          <Text style={styles.value}>{/* insert function */}</Text>
        </View>

        <View style={[styles.infoRow, styles.lastRow]}>
          <Text style={styles.label}>Gevoeligheid</Text>
          <Text style={styles.value}>{/* insert function */}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recente updates</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Laatste controle</Text>
          <Text style={styles.value}>{/* insert function */}</Text>
        </View>

        <View style={[styles.infoRow, styles.lastRow]}>
          <Text style={styles.label}>Laatste vaccinatie</Text>
          <Text style={styles.value}>{/* insert function */}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FBF8F3",
  },
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: "#FBF8F3",
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#6E5D4F",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 4,
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    backgroundColor: "#EFECE6",
  },
  headerInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#3B281E",
  },
  genderSymbol: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#B85D43",
  },
  subText: {
    fontSize: 15,
    color: "#5C4938",
    marginBottom: 2,
  },
  metaText: {
    fontSize: 12,
    color: "#8C7A6B",
    marginTop: 2,
  },
  card: {
    backgroundColor: "#F5EFE6",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E8DFD3",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3B281E",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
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
  },
  value: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3B281E",
  },
});

export default Home;