import { Stack } from "expo-router";

const BunniesLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Mijn Konijnen" }} />
      <Stack.Screen name="add" options={{ title: "Konijn Toevoegen" }} />
      <Stack.Screen name="[id]" options={{ headerShown: true, title: "Mijn Konijn" }} />
    </Stack>
  );
};

export default BunniesLayout;