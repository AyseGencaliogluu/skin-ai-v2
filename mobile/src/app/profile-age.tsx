import { router } from "expo-router";
import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../constants/appTheme";
import TopBar from "../components/TopBar";

const options = ["18 altı", "18-24", "25-34", "35-44", "45+"];

export default function ProfileAgeScreen() {
  const [selected, setSelected] = useState("");

  return (
    <View style={styles.container}>
      <TopBar title="Profil" />

      <Text style={styles.step}>1 / 4</Text>
      <Text style={styles.title}>Yaş aralığınız nedir?</Text>
      <Text style={styles.subtitle}>
        Cilt bakım önerileri yaş aralığına göre daha güvenli şekilde kişiselleştirilir.
      </Text>

      <View style={styles.options}>
        {options.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.option, selected === item && styles.selected]}
            onPress={() => setSelected(item)}
          >
            <Text style={[styles.optionText, selected === item && styles.selectedText]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.button, !selected && styles.disabled]}
        disabled={!selected}
        onPress={() => router.push("/profile-gender")}
      >
        <Text style={styles.buttonText}>Devam Et</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 24, paddingTop: 56 },
  step: { color: COLORS.accent, fontWeight: "900", marginTop: 32, marginBottom: 10 },
  title: { fontSize: 32, fontWeight: "900", color: COLORS.text, letterSpacing: -0.7 },
  subtitle: { color: COLORS.muted, marginTop: 12, marginBottom: 28, lineHeight: 23 },
  options: { gap: 13, flex: 1 },
  option: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  optionText: { fontSize: 17, fontWeight: "900", color: COLORS.text },
  selectedText: { color: "#FFFFFF" },
  button: { backgroundColor: COLORS.primary, padding: 18, borderRadius: 22, alignItems: "center" },
  disabled: { opacity: 0.35 },
  buttonText: { color: "#FFFFFF", fontWeight: "900", fontSize: 16 },
});