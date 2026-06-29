import { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { router } from "expo-router";
import { COLORS, SHADOW } from "../constants/appTheme";
import TopBar from "../components/TopBar";
import { getCurrentUserId } from "../constants/userStore";

type AnalysisItem = {
  id: number;
  skin_type: string;
  confidence: number | null;
  assistant_comment: string;
  created_at: string;
};

export default function HistoryScreen() {
  const [analyses, setAnalyses] = useState<AnalysisItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const userId = getCurrentUserId();

    try {
      const url = userId
        ? `http://10.0.2.2:5000/analyses?user_id=${userId}`
        : "http://10.0.2.2:5000/analyses";

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setAnalyses(data.analyses);
      }
    } catch (error) {
      console.log(error);
      alert("Geçmiş analizler alınamadı.");
    }

    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TopBar title="Geçmiş" />

      <Text style={styles.title}>Geçmiş Analizler</Text>
      <Text style={styles.subtitle}>
        Önceki analizlerinizi ve cilt durumunuzdaki değişimi buradan takip edebilirsiniz.
      </Text>

      {loading && <Text style={styles.info}>Yükleniyor...</Text>}

      {!loading && analyses.length === 0 && (
        <View style={styles.emptyCard}>
          <Text style={styles.icon}>◌</Text>
          <Text style={styles.emptyTitle}>Henüz kayıtlı analiz yok</Text>
          <Text style={styles.emptyText}>
            Bir analiz tamamlandığında sonuçlar burada görünecek.
          </Text>
        </View>
      )}

      {analyses.map((item) => (
        <View key={item.id} style={styles.analysisCard}>
          <Text style={styles.date}>{item.created_at}</Text>
          <Text style={styles.skinType}>
            Cilt Tipi: {item.skin_type || "Belirlenemedi"}
          </Text>

          {item.confidence !== null && (
            <Text style={styles.confidence}>
              Güven skoru: %{Math.round(item.confidence * 100)}
            </Text>
          )}

          <Text numberOfLines={4} style={styles.comment}>
            {item.assistant_comment}
          </Text>
        </View>
      ))}

      <TouchableOpacity style={styles.button} onPress={() => router.push("/upload")}>
        <Text style={styles.buttonText}>Yeni Analiz Yap</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    padding: 24,
    paddingTop: 56,
    flexGrow: 1,
    gap: 16,
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    color: COLORS.text,
    marginTop: 28,
  },
  subtitle: {
    color: COLORS.muted,
    lineHeight: 23,
  },
  info: {
    color: COLORS.muted,
    fontWeight: "800",
  },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: 34,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  icon: {
    fontSize: 80,
    color: COLORS.secondary,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: COLORS.text,
    textAlign: "center",
  },
  emptyText: {
    color: COLORS.muted,
    textAlign: "center",
    marginTop: 12,
    lineHeight: 23,
  },
  analysisCard: {
    backgroundColor: COLORS.card,
    borderRadius: 28,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  date: {
    color: COLORS.accent,
    fontWeight: "900",
    marginBottom: 8,
  },
  skinType: {
    fontSize: 20,
    fontWeight: "900",
    color: COLORS.text,
    textTransform: "capitalize",
  },
  confidence: {
    color: COLORS.muted,
    marginTop: 6,
    fontWeight: "700",
  },
  comment: {
    color: "#4B5563",
    lineHeight: 22,
    marginTop: 12,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 22,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
  },
});