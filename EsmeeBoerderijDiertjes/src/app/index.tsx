import { Text, View, StyleSheet, Image, Pressable } from "react-native";

const ProfileImage = () => {
  return (
    <Image
      source={require("@/assets/images/placeholder.jpg")}
      style={styles.ProfileImage}
      resizeMode="cover"
    />
  );
};

const ProfileBanner = () => {
  return (
    <Image
      source={require("@/assets/images/placeholder.jpg")}
      style={styles.ProfileBanner}
      resizeMode="cover"
    />
  );
};

const CardImage = () => {
  return (
    <Image
      source={require("@/assets/images/placeholder.jpg")}
      style={styles.CardImage}
      resizeMode="cover"
    />
  );
};

const ReminderImage = () => {
  return (
    <Image
      source={require("@/assets/images/placeholder.jpg")}
      style={styles.ReminderImage}
      resizeMode="cover"
    />
  );
};

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTextGroup}>
          <Text style={styles.welcomeTitle}>Welkom, "insert name"!</Text>
          <Text style={styles.welcomeSubtitle}>Wat wil je doen?</Text>
        </View>
        <ProfileImage />
      </View>

      <View style={styles.bannerWrapper}>
        <ProfileBanner />
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.CardStyle,
          pressed && styles.cardPressed,
        ]}
      >
        <CardImage />
        <View style={styles.cardTextContainer}>
          <Text style={styles.cardTitle}>Mijn Konijnen</Text>
          <Text style={styles.cardSubtitle}>Bekijk he dieren of er toe</Text>
        </View>
        <View style={styles.chevronBadge}>
          <Text style={styles.chevronText}>{"›"}</Text>
        </View>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.CardStyle,
          pressed && styles.cardPressed,
        ]}
      >
        <CardImage />
        <View style={styles.cardTextContainer}>
          <Text style={styles.cardTitle}>Notities</Text>
          <Text style={styles.cardSubtitle}>Medicatie, voeding en meer</Text>
        </View>
        <View style={styles.chevronBadge}>
          <Text style={styles.chevronText}>{"›"}</Text>
        </View>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.CardStyle,
          pressed && styles.cardPressed,
        ]}
      >
        <CardImage />
        <View style={styles.cardTextContainer}>
          <Text style={styles.cardTitle}>Mijn Profiel</Text>
          <Text style={styles.cardSubtitle}>Gegevens bekijken of aanpassen</Text>
        </View>
        <View style={styles.chevronBadge}>
          <Text style={styles.chevronText}>{"›"}</Text>
        </View>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.CardRemindStyle,
          pressed && styles.cardPressed,
        ]}
      >
        <ReminderImage />
        <View style={styles.cardTextContainer}>
          <Text style={styles.reminderTitle}>Herinnering</Text>
          <Text style={styles.reminderSubtitle}>"Insert reminder"</Text>
        </View>
        <View style={styles.reminderChevronBadge}>
          <Text style={styles.reminderChevronText}>{"›"}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    backgroundColor: "#F6F8F6",
    paddingHorizontal: 22,
    paddingTop: 32,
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
  CardStyle: {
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
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
});