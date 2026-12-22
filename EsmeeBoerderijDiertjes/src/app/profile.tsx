import { useContext, useEffect, useState } from "react";
import { Text, View, StyleSheet, Image, Pressable, TextInput, Switch, ScrollView, Alert, ActivityIndicator, ImageBackground } from "react-native";
import { AuthContext } from "@/Context/AuthContext";
import { supabase } from "@/lib/supabase";
import { DataContext } from "@/Context/DataContext";
import ProfilePictureCard from "@/Components/Profile/ProfilePictureCard";

export default function Profile() {
  const { session, signOut } = useContext(AuthContext);
  const userId = session?.user.id;
  const userEmail = session?.user.email ?? "";

  const { profile, error, loading, reload } = useContext(DataContext);

  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarBase64, setAvatarBase64] = useState<string | null>(null);
  const [avatarExt, setAvatarExt] = useState<string>("jpeg");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [vaccineReminders, setVaccineReminders] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setFullName(profile.full_name ?? "");
    setPhone(profile.phone ?? "");
    setCompanyName(profile.company_name ?? "");
    setVaccineReminders(profile.vaccine_reminders ?? false);
    setAvatarUrl(profile.avatar_url ?? null);
  }, [profile]);

  const handleSave = async () => {
    if (!userId) return;

    setSaving(true);
    try {
      const updates = {
        id: userId,
        full_name: fullName.trim(),
        phone: phone.trim(),
        company_name: companyName.trim(),
        vaccine_reminders: vaccineReminders,
        avatar_url: avatarUrl,
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase.from("profiles").upsert(updates);

      if (error) throw error;
      reload();
      Alert.alert("Opgeslagen", "Je profielgegevens zijn bijgewerkt!");
    } catch (e: any) {
      Alert.alert("Fout", e.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.screen, styles.center]}>
        <ActivityIndicator size="large" color="#3F7A56" />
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
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>Mijn Profiel</Text>

        <ProfilePictureCard
          initialImageUrl={avatarUrl}
          onImageChange={({ uri, base64, ext }) => {
            if (uri) setAvatarUrl(uri);
            setAvatarBase64(base64);
            if (ext) setAvatarExt(ext);
          }}
        />

        <View style={styles.formCard}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Naam</Text>
            <TextInput
              style={styles.input}
              placeholder="voor- achternaam"
              placeholderTextColor="#94A39B"
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mailadres</Text>
            <TextInput
              style={[styles.input, styles.disabledInput]}
              value={userEmail}
              editable={false}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Telefoon</Text>
            <TextInput
              style={styles.input}
              placeholder="+32 4xx xx xx xx"
              placeholderTextColor="#94A39B"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Naam bedrijf</Text>
            <TextInput
              style={styles.input}
              placeholder="Esmée's Boerderij Diertjes"
              placeholderTextColor="#94A39B"
              value={companyName}
              onChangeText={setCompanyName}
            />
          </View>
        </View>

        <View style={styles.switchCard}>
          <Text style={styles.switchLabel}>Herinneringen voor vaccinaties</Text>
          <Switch
            trackColor={{ false: "#D5DFD9", true: "#4F8A65" }}
            thumbColor="#FFFFFF"
            value={vaccineReminders}
            onValueChange={setVaccineReminders}
          />
        </View>

        <View style={styles.actionsContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.saveBttn,
              pressed && styles.pressed,
            ]}
            onPress={handleSave}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveBttnText}>Opslaan</Text>
            )}
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.logoutBttn,
              pressed && styles.pressed,
            ]}
            onPress={signOut}
          >
            <Text style={styles.logoutBttnText}>Uitloggen</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F8F6",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "transparent",
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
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
  disabledInput: {
    backgroundColor: "#EEF2EF",
    color: "#6B7C72",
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
