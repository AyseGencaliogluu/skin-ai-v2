import { router } from "expo-router";
import { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS, SHADOW } from "../constants/appTheme";
import TopBar from "../components/TopBar";
import { setCurrentUser } from "../constants/userStore";


export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const login = async () => {
  if (!email || !password) {
    alert("Lütfen e-posta ve şifre girin.");
    return;
  }

  try {
    const response = await fetch("http://10.0.2.2:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!data.success) {
      alert(data.message || "Giriş başarısız.");
      return;
    }

    setCurrentUser(data.user.id, data.user.name);
    alert("Giriş başarılı.");
    router.replace("/profile-age");
  } catch (error) {
    console.log(error);
    alert("Backend bağlantı hatası.");
  }
};

  return (
    <View style={styles.container}>
      <TopBar title="Giriş Yap" />

      <Text style={styles.title}>Tekrar hoş geldiniz</Text>
      <Text style={styles.subtitle}>Analizlerinize devam etmek için giriş yapın.</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="E-posta"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Şifre"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={login}>
          <Text style={styles.buttonText}>Giriş Yap</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 24, paddingTop: 56 },
  title: { fontSize: 34, fontWeight: "900", color: COLORS.text, marginTop: 34 },
  subtitle: { color: COLORS.muted, marginTop: 10, marginBottom: 28, lineHeight: 23 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 30,
    padding: 22,
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  input: {
    backgroundColor: COLORS.soft,
    borderRadius: 18,
    padding: 17,
    fontSize: 16,
    color: COLORS.text,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 6,
  },
  buttonText: { color: "#FFFFFF", fontWeight: "900", fontSize: 16 },
});