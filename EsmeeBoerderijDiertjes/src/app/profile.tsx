import { Text, View, StyleSheet, Image, Pressable, TextInput, Switch, ScrollView } from "react-native";

const ProfileImage = () => {
  return (
    <Image
      source={require("@/assets/images/placeholder.jpg")}
      style={styles.ProfileImage}
      resizeMode="cover"
    />
  );
};

export default function Profile() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>Mijn Profiel</Text>

      <View style={styles.avatarSection}>
        <View style={styles.avatarWrapper}>
          <ProfileImage />
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.changePhotoBttn,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.changePhotoText}>Foto Wijzigen</Text>
        </Pressable>
      </View>

      <View style={styles.formCard}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Naam</Text>
          <TextInput
            style={styles.input}
            placeholder="voor- achternaam"
            placeholderTextColor="#94A39B"
            keyboardType="default"
            autoCapitalize="words"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>E-mailadres</Text>
          <TextInput
            style={styles.input}
            placeholder="naam@voorbeeld.be"
            placeholderTextColor="#94A39B"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Telefoon</Text>
          <TextInput
            style={styles.input}
            placeholder="+32 4xx xx xx xx"
            placeholderTextColor="#94A39B"
            keyboardType="numeric"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Naam bedrijf</Text>
          <TextInput
            style={styles.input}
            placeholder="Esmée's Boerderij Diertjes"
            placeholderTextColor="#94A39B"
            keyboardType="email-address"
            autoCapitalize="words"
          />
        </View>
      </View>

      <View style={styles.switchCard}>
        <Text style={styles.switchLabel}>Herinneringen voor vaccinaties</Text>
        <Switch
          trackColor={{ false: "#D5DFD9", true: "#4F8A65" }}
          thumbColor="#FFFFFF"
        />
      </View>

      <View style={styles.actionsContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.saveBttn,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.saveBttnText}>Opslaan</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.logoutBttn,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.logoutBttnText}>Uitloggen</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F8F6",
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 36,
    gap: 16,
  },
  pageTitle: {
    width: "100%",
    fontSize: 24,
    fontWeight: "800",
    color: "#1B2A21",
    letterSpacing: -0.4,
    textAlign: "left",
  },
  avatarSection: {
    alignItems: "center",
    gap: 10,
    marginVertical: 4,
  },
  avatarWrapper: {
    borderRadius: 54,
    padding: 3,
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#4F8A65",
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  ProfileImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  changePhotoBttn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#E8F1EC",
  },
  changePhotoText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#3F7A56",
  },
  formCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E6ECE8",
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    gap: 14,
  },
  inputGroup: {
    width: "100%",
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#36493E",
    marginLeft: 2,
  },
  input: {
    width: "100%",
    height: 46,
    backgroundColor: "#F9FBF9",
    borderWidth: 1,
    borderColor: "#DCE4DF",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#1B2A21",
  },
  switchCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E6ECE8",
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  switchLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: "#1E2923",
    paddingRight: 12,
  },
  actionsContainer: {
    width: "100%",
    gap: 10,
    marginTop: 4,
  },
  saveBttn: {
    width: "100%",
    height: 48,
    backgroundColor: "#3F7A56",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#264D35",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  saveBttnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  logoutBttn: {
    width: "100%",
    height: 48,
    backgroundColor: "#FFF5F5",
    borderWidth: 1,
    borderColor: "#F5C6C6",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  logoutBttnText: {
    color: "#C53030",
    fontSize: 15,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
});