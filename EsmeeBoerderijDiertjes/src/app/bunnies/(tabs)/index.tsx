import { AuthContext } from "@/Context/AuthContext";
import { DataContext } from "@/Context/DataContext";
import { Link } from "expo-router";
import { useContext, useState } from "react";
import { View, StyleSheet, Pressable, ScrollView, Text, Image, TextInput, FlatList } from "react-native";

export default function IndexBunnyPage() {
    const [filter, setFilter] = useState<string>("");
    const { items, error, loading, reload } = useContext(DataContext);

  return (
    <View style={styles.container}>
        <View>
            <Text>Mijn Konijnen</Text>
            <Link href={"/bunnies/add"}><Pressable><Text>Add</Text></Pressable></Link>
        </View>
        <View>
            <Image source={require("@/assets/images/lookingGlass.jpg")}
                style={styles.searchIcon}></Image>
            <TextInput placeholder="Zoek een konijn..." value={filter} onChangeText={(t) => setFilter(t)}></TextInput>
        </View>
      
        {
            error && <View><Text>{error}</Text></View>
        }

        <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            refreshing={loading}
            onRefresh={reload}
            renderItem={({item}) => (
                <View>
                    <Link href={{ pathname: "/bunnies/[id]", params: { id: item.id } }} asChild>
                        <Pressable>
                            <Text>{item.name}</Text>
                        </Pressable>
                    </Link>              
                </View>
            )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 28,
  },
  searchIcon: {
    width: 16,
    height: 16
  }
});