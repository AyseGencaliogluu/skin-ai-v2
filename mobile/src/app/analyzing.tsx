import { router } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import axios from "axios";
import { COLORS, SHADOW } from "../constants/appTheme";
import { getSelectedImageUri } from "@/constants/analysisStore";
import { getCurrentUserId } from "../constants/userStore";

export default function AnalyzingScreen() {
  const [status, setStatus] = useState("Fotoğraf hazırlanıyor...");

  useEffect(() => {
    analyze();
  }, []);

  const analyze = async () => {
    const imageUri = getSelectedImageUri();

    if (!imageUri) {
      alert("Fotoğraf bulunamadı.");
      router.replace("/upload");
      return;
    }

    try {
      setStatus("Yüz tespiti yapılıyor...");

      const formData = new FormData();

      formData.append("image", {
        uri: imageUri,
        name: "photo.jpg",
        type: "image/jpeg",
      } as any);

      const userId = getCurrentUserId();

      if (userId) {
        formData.append("user_id", String(userId));
      }

      formData.append("age", "24");
      formData.append("gender", "female");
      formData.append("skin_sensitivity", "yes");
      formData.append("pregnancy", "no");
      formData.append("main_goal", "acne and oil control");

      setStatus("Cilt tipi sınıflandırılıyor...");

      const response = await axios.post("http://10.0.2.2:5000/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatus("Kişisel bakım rutini hazırlanıyor...");

      router.replace({
        pathname: "/result",
        params: { data: JSON.stringify(response.data) },
      });
    } catch (error) {
      console.log("ANALYZE ERROR:", error);
      alert("Analiz sırasında hata oluştu.");
      router.replace("/upload");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.title}>AI Analizi Yapılıyor</Text>
        <Text style={styles.status}>{status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 24, justifyContent: "center" },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 34,
    padding: 34,
    alignItems: "center",
    gap: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  title: { fontSize: 25, fontWeight: "900", color: COLORS.text, textAlign: "center" },
  status: { color: COLORS.muted, textAlign: "center", lineHeight: 22 },
});