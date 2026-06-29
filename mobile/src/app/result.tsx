import { router, useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from "react-native";
import { COLORS, SHADOW } from "../constants/appTheme";
import TopBar from "../components/TopBar";
import { getSelectedImageUri } from "@/constants/analysisStore";

type RoutineItem = {
  name: string;
};

export default function ResultScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();
  const result = data ? JSON.parse(data) : null;

  const imageUri = getSelectedImageUri();
  const skinType = result?.skin_analysis?.skin_type || "Belirlenemedi";
  const faceSuccess = result?.face_detection?.success ? "Başarılı" : "Başarısız";
  const comment = result?.assistant_comment || "AI yorumu oluşturulamadı.";
  const morning: RoutineItem[] = result?.routine_schedule?.morning || [];
  const evening: RoutineItem[] = result?.routine_schedule?.evening || [];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TopBar title="Sonuç" />

      <Text style={styles.header}>Analiz Sonucu</Text>
      <Text style={styles.subtitle}>
        Fotoğrafınız yapay zekâ destekli analiz sürecinden geçirildi.
      </Text>

      {imageUri && <Image source={{ uri: imageUri }} style={styles.resultImage} />}

      <View style={styles.summaryCard}>
        <Text style={styles.label}>Cilt Tipi</Text>
        <Text style={styles.skinType}>{skinType}</Text>
        <Text style={styles.smallText}>Yüz tespiti: {faceSuccess}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>AI Yorumu</Text>

        {comment.split("\n\n").map((section: string, index: number) => {
          const lines = section.split("\n");
          const title = lines[0];
          const body = lines.slice(1).join("\n");

          return (
            <View key={index} style={styles.aiBox}>
              <Text style={styles.aiBoxTitle}>{title}</Text>
              <Text style={styles.aiBoxText}>{body}</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sabah Rutini</Text>
        {morning.length > 0 ? (
          morning.map((item, index) => (
            <Text key={index} style={styles.routineText}>• {item.name}</Text>
          ))
        ) : (
          <Text style={styles.empty}>Rutin oluşturulamadı.</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Akşam Rutini</Text>
        {evening.length > 0 ? (
          evening.map((item, index) => (
            <Text key={index} style={styles.routineText}>• {item.name}</Text>
          ))
        ) : (
          <Text style={styles.empty}>Rutin oluşturulamadı.</Text>
        )}
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={() => router.push("/upload")}>
        <Text style={styles.primaryText}>Yeni Analiz Yap</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push("/history")}>
        <Text style={styles.secondaryText}>Geçmiş Analizleri Gör</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: COLORS.background, padding: 24, paddingTop: 56, gap: 16 },
  header: { fontSize: 34, fontWeight: "900", color: COLORS.text, letterSpacing: -0.8, marginTop: 22 },
  subtitle: { color: COLORS.muted, lineHeight: 23, marginBottom: 8 },
  resultImage: {
    width: "100%",
    height: 310,
    borderRadius: 32,
    marginBottom: 8,
  },
  summaryCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 32,
    padding: 24,
  },
  label: {
    color: COLORS.secondary,
    fontWeight: "900",
    marginBottom: 14,
  },
  skinType: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "900",
    textTransform: "capitalize",
  },
  smallText: {
    color: "#EDE7DE",
    marginTop: 8,
    fontWeight: "800",
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  cardTitle: { fontSize: 21, fontWeight: "900", color: COLORS.text, marginBottom: 12 },
  aiBox: {
    backgroundColor: COLORS.background,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  aiBoxTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: COLORS.text,
    marginBottom: 8,
  },

  aiBoxText: {
    color: "#4B5563",
    lineHeight: 23,
  },
  routineText: { color: "#4B5563", fontSize: 16, marginBottom: 9 },
  empty: { color: COLORS.muted },
  primaryButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 22,
    alignItems: "center",
    marginTop: 8,
  },
  primaryText: { color: "#FFFFFF", fontWeight: "900", fontSize: 16 },
  secondaryButton: {
    backgroundColor: COLORS.soft,
    padding: 18,
    borderRadius: 22,
    alignItems: "center",
    marginBottom: 30,
  },
  secondaryText: { color: COLORS.text, fontWeight: "900" },
});