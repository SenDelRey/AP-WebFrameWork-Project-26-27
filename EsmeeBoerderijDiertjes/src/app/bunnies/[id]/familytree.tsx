import ParentCard from "@/Components/Detail Page/ParentCard";
import { DataContext } from "@/Context/DataContext";
import { useBunnyParents } from "@/Hooks/fetchParents";
import { useGlobalSearchParams } from "expo-router";
import { useContext } from "react";
import { ActivityIndicator, Image, ImageBackground, ScrollView, StyleSheet, Text, View } from "react-native";

const FamilyTree = () => {
  const { id } = useGlobalSearchParams<{ id: string }>();
  const { items } = useContext(DataContext);
  const item = items.find((bunny) => String(bunny.id) === String(id));

  const { dad, mom, loading, error } = useBunnyParents(id);

  if (loading) {
    return (
      <View style={styles.centerState}>
        <ActivityIndicator size="large" color="#3F7A56" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={require("@/assets/images/backgroundOne.png")}
      style={styles.screen}
      resizeMode="cover"
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Stamboom</Text>
          <Text style={styles.subtitle}>
            Stamboom van {item?.name ?? "konijn"}
          </Text>
        </View>

        <View style={styles.childSection}>
          <View style={styles.childAvatarWrapper}>
            <Image
              source={
                item?.image_url
                  ? { uri: item.image_url }
                  : require("@/assets/images/placeholder.jpg")
              }
              style={styles.avatar}
            />
            {item?.gender ? (
              <View style={styles.genderBadge}>
                <Text style={styles.genderSymbol}>
                  {item.gender.toLowerCase() === "voedster" ? "♀" : "♂"}
                </Text>
              </View>
            ) : null}
          </View>

          <View style={styles.childCard}>
            <Text style={styles.childName}>{item?.name ?? "Onbekend"}</Text>
            {item?.color ? (
              <Text style={styles.childColor}>{item.color}</Text>
            ) : null}
          </View>
        </View>

        {/* Connecting lines */}
        <View style={styles.connectorContainer}>
          <View style={styles.verticalStem} />
          <View style={styles.horizontalBranch}>
            <View style={styles.branchDropLeft} />
            <View style={styles.branchDropRight} />
          </View>
        </View>

        <View style={styles.parentsRow}>
          <ParentCard role="VADER" parent={dad} isMale />
          <ParentCard role="MOEDER" parent={mom} isMale={false} />
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FBF8F3",
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  centerState: {
    flex: 1,
    backgroundColor: "#FBF8F3",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    color: "#B44C43",
    fontSize: 14,
    textAlign: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#22201D",
  },
  subtitle: {
    fontSize: 13,
    color: "#6B675E",
    marginTop: 2,
  },

  /* Child Node */
  childSection: {
    alignItems: "center",
  },
  childAvatarWrapper: {
    zIndex: 2,
    marginBottom: -42,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    backgroundColor: "#EFECE6",
  },
  childCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E4DDD0",
    paddingTop: 50,
    paddingBottom: 14,
    paddingHorizontal: 28,
    alignItems: "center",
    minWidth: 180,
  },
  childName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#22201D",
  },
  childColor: {
    fontSize: 13,
    color: "#6B675E",
    marginTop: 2,
  },

  /* Tree Connectors */
  connectorContainer: {
    alignItems: "center",
    marginBottom: 8,
  },
  verticalStem: {
    width: 2,
    height: 20,
    backgroundColor: "#9AB8A5",
  },
  horizontalBranch: {
    width: "52%",
    height: 16,
    borderTopWidth: 2,
    borderColor: "#9AB8A5",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  branchDropLeft: {
    width: 2,
    height: 16,
    backgroundColor: "#9AB8A5",
  },
  branchDropRight: {
    width: 2,
    height: 16,
    backgroundColor: "#9AB8A5",
  },
  parentsRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  genderBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#C47A53",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  genderSymbol: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 15,
  },
});

export default FamilyTree;