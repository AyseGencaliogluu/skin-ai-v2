import { router } from "expo-router";
import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../constants/appTheme";
import TopBar from "../components/TopBar";

const goals = [
  "Akne / sivilce",
  "Yağlanma",
  "Kızarıklık",
  "Leke görünümü",
  "Kuruluk",
  "Gözenek görünümü",
];

export default function ProfileGoalsScreen() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (item: string) => {
    if (selected.includes(item)) setSelected(selected.filter((x) => x !== item));
    else setSelected([...selected, item]);
  };

  return (
    <View style={styles.container}>
      <TopBar title="Profil" />

      <Text style={styles.step}>4 / 4</Text>
      <Text style={styles.title}>Cildinizde neyi iyileştirmek istiyorsunuz?</Text>
      <Text style={styles.subtitle}>
        Size özel bakım rutini oluşturabilmemiz için önceliklerinizi seçin.
      </Text>

      <View style={styles.grid}>
        {goals.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.goal, selected.includes(item) && styles.selected]}
            onPress={() => toggle(item)}
          >
            <Text style={[styles.goalText, selected.includes(item) && styles.selectedText]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.button, selected.length === 0 && styles.disabled]}
        disabled={selected.length === 0}
        onPress={() => router.push("/upload")}
      >
        <Text style={styles.buttonText}>Analize Geç</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 24, paddingTop: 56 },
  step: { color: COLORS.accent, fontWeight: "900", marginTop: 32, marginBottom: 10 },
  title: { fontSize: 30, fontWeight: "900", color: COLORS.text, letterSpacing: -0.6 },
  subtitle: { color: COLORS.muted, marginTop: 12, marginBottom: 28, lineHeight: 23 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, flex: 1 },
  goal: {
    width: "47%",
    backgroundColor: COLORS.card,
    paddingVertical: 24,
    paddingHorizontal: 12,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  goalText: { fontSize: 15, fontWeight: "900", color: COLORS.text, textAlign: "center" },
  selectedText: { color: "#FFFFFF" },
  button: { backgroundColor: COLORS.primary, padding: 18, borderRadius: 22, alignItems: "center" },
  disabled: { opacity: 0.35 },
  buttonText: { color: "#FFFFFF", fontWeight: "900", fontSize: 16 },
});