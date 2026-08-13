import { Stack } from "expo-router";
import { Pressable, Text } from "react-native";
import { supabase } from "../../../lib/supabase";

export default function _layout() {
  return (
    <Stack>
      <Stack.Screen
        name="page"
        options={{
          title: "Home Page",
          headerRight: () => {
            return (
              <Pressable onPress={() => supabase.auth.signOut()}>
                <Text style={{ color: "red" }}>Signout</Text>
              </Pressable>
            );
          },
        }}
      />
    </Stack>
  );
}
