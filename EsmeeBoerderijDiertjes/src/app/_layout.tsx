import { Stack } from "expo-router";
import { useContext } from "react";
import { ActivityIndicator, Button, View } from "react-native";
import AuthProvider, { AuthContext } from "../Context/AuthContext";
import DataProvider from "../Context/DataContext";

const RootNavigator = () => {
  const { session, loading, signOut } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Protected guard={session === null}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={session !== null}>
        <Stack.Screen
          name="index"
          options={{
            title: "Home",
            headerRight: () => <Button title="Uitloggen" onPress={signOut} />,
          }}
        />
        <Stack.Screen name="notes" options={{ title: "Notities" }} />
        <Stack.Screen name="profile" options={{ title: "Profiel" }} />
        <Stack.Screen name="bunnies" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
};

const RootLayout = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <RootNavigator />
      </DataProvider>
    </AuthProvider>
  );
};

export default RootLayout;