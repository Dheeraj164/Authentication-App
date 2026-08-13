import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { supabase } from "../../../lib/supabase";
import { appStyles } from "../../../styles/styles";

export default function page() {
  const [user, setUser] = useState<String | null>(null);

  useEffect(() => {
    (async () => {
      const user = await supabase.auth.getUser();
      setUser(user.data.user?.email ?? "");
    })();
  }, [user]);
  return (
    <View
      style={[
        appStyles.container,
        { justifyContent: "center", alignItems: "center" },
      ]}>
      <Text style={{ fontSize: 25, fontWeight: "500" }}>Welcome {user}</Text>
    </View>
  );
}
