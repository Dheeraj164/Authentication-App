import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { supabase } from "../../../lib/supabase";
import { appStyles } from "../../../styles/styles";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const styles = appStyles;

  async function signUpWithEmail() {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      Alert.alert("Sign up failed", error.message);
      return;
    }

    Alert.alert(
      "Success",
      "Your account has been created. Please check your email to verify your account.",
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          top: -5,
        },
      ]}>
      {/* Title */}
      <View style={[styles.verticallySpaced, styles.mt20]}>
        <Text style={styles.label}>Create Account</Text>
      </View>

      {/* Email */}
      <View style={styles.verticallySpaced}>
        <Text style={styles.label}>Email</Text>

        <TextInput
          onChangeText={setEmail}
          value={email}
          placeholder="email@address.com"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          style={styles.input}
        />
      </View>

      {/* Password */}
      <View style={styles.verticallySpaced}>
        <Text style={styles.label}>Password</Text>

        <TextInput
          onChangeText={setPassword}
          value={password}
          secureTextEntry
          placeholder="Password"
          autoCapitalize="none"
          autoCorrect={false}
          style={styles.input}
        />
      </View>

      {/* Confirm Password */}
      <View style={styles.verticallySpaced}>
        <Text style={styles.label}>Confirm Password</Text>

        <TextInput
          onChangeText={setConfirmPassword}
          value={confirmPassword}
          secureTextEntry
          placeholder="Confirm Password"
          autoCapitalize="none"
          autoCorrect={false}
          style={styles.input}
        />
      </View>

      {/* Sign Up Button */}
      <View style={[styles.verticallySpaced, styles.mt20]}>
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={signUpWithEmail}
          disabled={loading}>
          <Text style={styles.buttonText}>
            {loading ? "Creating account..." : "Sign up"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
