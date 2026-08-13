// import { Stack } from "expo-router";
// import { useEffect, useState } from "react";
// import { supabase } from "../../lib/supabase";

// export default function RootLayout() {
//   const [user, setUser] = useState<boolean>(false);

//   useEffect(() => {
//     supabase.auth.onAuthStateChange((event, session) => {
//       if (event === "INITIAL_SESSION" || event === "SIGNED_IN") {
//         setUser(true);
//       } else {
//         setUser(false);
//       }
//     });
//   }, [user, supabase]);
//   return (
//     <Stack>
//       <Stack.Protected guard={!user}>
//         <Stack.Screen name="(auth)" />
//       </Stack.Protected>
//       <Stack.Protected guard={!!user}>
//         <Stack.Screen name="(root)" />
//       </Stack.Protected>
//     </Stack>
//   );
// }

import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function RootLayout() {
  const [user, setUser] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        console.error("Error getting session:", error);
      }

      if (mounted) {
        setUser(!!session);
        setLoading(false);
      }
    };

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(!!session);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={user}>
        <Stack.Screen name="(root)" />
      </Stack.Protected>
    </Stack>
  );
}
