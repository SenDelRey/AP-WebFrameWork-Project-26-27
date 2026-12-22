import { NoteCardList, ProfileImage } from "@/Components/NoteCardList";
import { useState } from "react";
import { Text, View, StyleSheet, ScrollView, Image, Pressable, Alert, ImageBackground } from "react-native";


export default function Notes() {
  const [singleBunny, setSingleBunny] = useState<string>("")

  return (
    <ImageBackground
      source={require("@/assets/images/backgroundOne.png")}
      style={styles.screen}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.TitleAndImage}>
            <Text style={styles.title}>Notities</Text>
            <Pressable>
              <Image
                source={require("@/assets/images/lookingGlass.jpg")}
                style={styles.SearchImage}
              />
            </Pressable>
          </View>
          <Text style={styles.subtitle}>Zorg en herinneringen voor je beestjes</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.animalScroll}
          contentContainerStyle={styles.AnimalContainer}
        >
          <ProfileImage setSingleBunny={setSingleBunny}/>
        </ScrollView>
        <NoteCardList singleBunny={singleBunny}/>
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
    justifyContent: "flex-start",
    paddingTop: 28,
    gap: 20,
  },
  header: {
    width: "100%",
    paddingHorizontal: 22,
    gap: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1B2A21",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64746B",
    lineHeight: 20,
  },
  animalScroll: {
    flexGrow: 0,
    width: "100%",
    overflow: "visible", // helps on iOS so shadows aren't clipped
  },
  AnimalContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 22,
    paddingTop: 6,
    paddingBottom: 14, // extra room for the bunny name + shadow
    gap: 16,
  },
  ProfileImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2.5,
    borderColor: "#4F8A65",
    backgroundColor: "#FFFFFF",
    shadowColor: "#1B2A21",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  SearchImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  TitleAndImage: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bunnyItem: {
    alignItems: "center",
    gap: 6,
    minWidth: 72,
  },
});
