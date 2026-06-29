import { router } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS, SHADOW } from "../constants/appTheme";
import TopBar from "../components/TopBar";

export default function AuthScreen() {
  return (
    <View style={styles.container}>
      <TopBar title="Başlangıç" showBack={true} showHome={false} />

      <Text style={styles.title}>Cilt bakım yolculuğunuza başlayın</Text>
      <Text style={styles.subtitle}>
        Analizlerinizi kaydetmek, ilerlemenizi görmek ve kişisel bakım planı almak için devam edin.
      </Text>

      <View style={styles.card}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.primaryText}>Giriş Yap</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push("/register")}
        >
          <Text style={styles.secondaryText}>Kayıt Ol</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.ghostButton}
          onPress={() => router.push("/profile-age")}
        >
          <Text style={styles.ghostText}>Misafir Olarak Devam Et</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.note}>
        Bu uygulama medikal tanı koymaz; görsel analiz ve bakım önerisi sunar.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 24,
    paddingTop: 56,
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    color: COLORS.text,
    marginTop: 34,
    letterSpacing: -0.8,
  },
  subtitle: {
    marginTop: 14,
    marginBottom: 34,
    fontSize: 16,
    lineHeight: 25,
    color: COLORS.muted,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 32,
    padding: 22,
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
  },
  primaryText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: COLORS.soft,
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
  },
  secondaryText: {
    color: COLORS.text,
    fontWeight: "900",
    fontSize: 16,
  },
  ghostButton: {
    padding: 18,
    alignItems: "center",
  },
  ghostText: {
    color: COLORS.accent,
    fontWeight: "900",
  },
  note: {
    marginTop: 28,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 22,
  },
});