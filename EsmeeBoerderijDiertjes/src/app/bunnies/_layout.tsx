import { Stack } from "expo-router";

const BunniesLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ title: "Mijn Konijnen" }} />
      <Stack.Screen name="[id]" options={{ headerShown: true, title: "Mijn Konijn" }} />
    </Stack>
  );
};

export default BunniesLayout;