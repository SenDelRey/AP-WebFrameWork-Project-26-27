import { Link } from "expo-router";
import { Text, View, StyleSheet, Image, ImageBackground, Pressable, ScrollView } from "react-native";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "@/Context/AuthContext";
import { DataContext } from "@/Context/DataContext";

export default function Index() {
  const { session } = useContext(AuthContext);
  const { profile, loading } = useContext(DataContext);

  const [profileName, setProfileName] = useState<string>("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (loading) return;
    setProfileName(profile?.full_name ?? "");
    setAvatarUrl(profile?.avatar_url ?? null);
  }, [profile, loading]);

  const displayName = profileName || session?.user.email?.split("@")[0] || "gebruiker";

  return (
    <ImageBackground
      source={require("@/assets/images/backgroundOne.png")}
      style={styles.screen}
      resizeMode="cover"
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

      <View style={styles.header}>
        <View style={styles.headerTextGroup}>
          <Text style={styles.welcomeTitle}>Welkom, {displayName}!</Text>
          <Text style={styles.welcomeSubtitle}>Wat wil je doen?</Text>
        </View>
        <Image
          source={
            avatarUrl
              ? { uri: avatarUrl }
              : require("@/assets/images/placeholder.jpg")
          }
          style={styles.ProfileImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.bannerWrapper}>
        <Image
          source={require("@/assets/images/banner.png")}
          style={styles.ProfileBanner}
          resizeMode="cover"
        />
      </View>

      <Link href="/bunnies" asChild>
        <Pressable style={styles.CardStyle}>
          <Image
            source={require("@/assets/images/konijnen.png")}
            style={styles.CardImage}
            resizeMode="cover"
          />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Mijn Konijnen</Text>
            <Text style={styles.cardSubtitle}>Bekijk je dieren of voeg er toe</Text>
          </View>
          <View style={styles.chevronBadge}>
            <Text style={styles.chevronText}>{"›"}</Text>
          </View>
        </Pressable>
      </Link>

      <Link href="/notes" style={styles.cardLink}>
        <View style={styles.CardStyle}>
          <Image
            source={require("@/assets/images/notities.png")}
            style={styles.CardImage}
            resizeMode="cover"
          />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Notities</Text>
            <Text style={styles.cardSubtitle}>Medicatie, voeding en meer</Text>
          </View>
          <View style={styles.chevronBadge}>
            <Text style={styles.chevronText}>{"›"}</Text>
          </View>
        </View>
      </Link>

      <Link href="/profile" style={styles.cardLink}>
        <View style={styles.CardStyle}>
          <Image
            source={
              avatarUrl
                ? { uri: avatarUrl }
                : require("@/assets/images/placeholder.jpg")
            }
            style={styles.CardImage}
            resizeMode="cover"
          />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Mijn Profiel</Text>
            <Text style={styles.cardSubtitle}>Gegevens bekijken of aanpassen</Text>
          </View>
          <View style={styles.chevronBadge}>
            <Text style={styles.chevronText}>{"›"}</Text>
          </View>
        </View>
      </Link>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F8F6",
  },
  scroll: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 22,
    paddingTop: 32,
    paddingBottom: 36,
    gap: 14,
  },
  header: {
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    marginBottom: 4,
  },
  headerTextGroup: {
    flex: 1,
    paddingRight: 12,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1B2A21",
    letterSpacing: -0.4,
  },
  welcomeSubtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64746B",
    marginTop: 2,
  },
  ProfileImage: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2.5,
    borderColor: "#4F8A65",
  },
  bannerWrapper: {
    width: "100%",
    borderRadius: 22,
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 4,
  },
  ProfileBanner: {
    width: "100%",
    height: 135,
    borderRadius: 22,
  },
  cardLink: {
    width: "100%",
  },
  CardStyle: {
    width: "100%",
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
  CardImage: {
    width: 62,
    height: 62,
    borderRadius: 14,
    backgroundColor: "#EDF3EF",
  },
  cardTextContainer: {
    flex: 1,
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E2923",
    letterSpacing: -0.2,
  },
  cardSubtitle: {
    fontSize: 13,
    color: "#6B7C72",
    marginTop: 3,
    lineHeight: 18,
  },
  chevronBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F0F5F2",
    alignItems: "center",
    justifyContent: "center",
  },
  chevronText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#3F7A56",
    lineHeight: 22,
  },
  CardRemindStyle: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF9EE",
    padding: 12,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "#F3D9A4",
    shadowColor: "#8C6218",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    gap: 14,
    marginTop: 2,
  },
  ReminderImage: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 2,
    borderColor: "#E5A93C",
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4A3208",
    letterSpacing: -0.2,
  },
  reminderSubtitle: {
    fontSize: 13,
    color: "#85642B",
    marginTop: 3,
    lineHeight: 18,
  },
  reminderChevronBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FDEECC",
    alignItems: "center",
    justifyContent: "center",
  },
  reminderChevronText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#B47814",
    lineHeight: 22,
  },
});
