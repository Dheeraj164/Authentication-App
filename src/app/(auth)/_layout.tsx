import { Stack } from "expo-router";

export default function _layout() {
  return (
    <Stack screenOptions={{}}>
      <Stack.Screen name="page" options={{ title: "Authentication App" }} />
      <Stack.Screen name="signup" options={{ headerShown: false }} />
    </Stack>
  );
}
