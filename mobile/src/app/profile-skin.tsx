import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../constants/appTheme";
import TopBar from "../components/TopBar";

const sensitivityOptions = ["Hassas", "Hassas değil", "Emin değilim"];
const pregnancyOptions = ["Hamile değilim", "Hamileyim", "Belirtmek istemiyorum"];

export default function ProfileSkinScreen() {
  const [sensitivity, setSensitivity] = useState("");
  const [pregnancy, setPregnancy] = useState("");

  const ready = sensitivity && pregnancy;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TopBar title="Profil" />

      <Text style={styles.step}>3 / 4</Text>
      <Text style={styles.title}>Cildiniz hakkında bilgi verin</Text>

      <Text style={styles.question}>Cildiniz hassas mı?</Text>
      {sensitivityOptions.map((item) => (
        <TouchableOpacity
          key={item}
          style={[styles.option, sensitivity === item && styles.selected]}
          onPress={() => setSensitivity(item)}
        >
          <Text style={[styles.optionText, sensitivity === item && styles.selectedText]}>
            {item}
          </Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.question}>Hamilelik durumu</Text>
      {pregnancyOptions.map((item) => (
        <TouchableOpacity
          key={item}
          style={[styles.option, pregnancy === item && styles.selected]}
          onPress={() => setPregnancy(item)}
        >
          <Text style={[styles.optionText, pregnancy === item && styles.selectedText]}>
            {item}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={[styles.button, !ready && styles.disabled]}
        disabled={!ready}
        onPress={() => router.push("/profile-goals")}
      >
        <Text style={styles.buttonText}>Devam Et</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: COLORS.background, padding: 24, paddingTop: 56, flexGrow: 1 },
  step: { color: COLORS.accent, fontWeight: "900", marginTop: 32, marginBottom: 10 },
  title: { fontSize: 31, fontWeight: "900", color: COLORS.text, marginBottom: 24 },
  question: { marginTop: 14, marginBottom: 12, color: COLORS.muted, fontWeight: "900" },
  option: {
    backgroundColor: COLORS.card,
    padding: 18,
    borderRadius: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  optionText: { fontSize: 16, fontWeight: "900", color: COLORS.text },
  selectedText: { color: "#FFFFFF" },
  button: { backgroundColor: COLORS.primary, padding: 18, borderRadius: 22, alignItems: "center", marginTop: 24 },
  disabled: { opacity: 0.35 },
  buttonText: { color: "#FFFFFF", fontWeight: "900", fontSize: 16 },
});