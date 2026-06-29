import { router } from "expo-router";
import { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { COLORS, SHADOW } from "../constants/appTheme";
import TopBar from "../components/TopBar";
import { setSelectedImageUri } from "@/constants/analysisStore";

export default function UploadScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Kamera izni gerekli.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) setSelectedImage(result.assets[0].uri);
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Galeri izni gerekli.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) setSelectedImage(result.assets[0].uri);
  };

  const goAnalyze = () => {
    if (!selectedImage) {
      alert("Lütfen önce fotoğraf seçin veya kamera ile çekin.");
      return;
    }

    setSelectedImageUri(selectedImage);
    router.push("/analyzing");
  };

  return (
    <View style={styles.container}>
      <TopBar title="Analiz" />

      <Text style={styles.step}>Fotoğraf Analizi</Text>
      <Text style={styles.title}>Cilt fotoğrafınızı yükleyin</Text>
      <Text style={styles.subtitle}>
        Net ışıkta, makyajsız ve yüzünüzün tamamı görünecek şekilde fotoğraf seçin.
      </Text>

      <View style={styles.previewBox}>
        {selectedImage ? (
          <Image source={{ uri: selectedImage }} style={styles.image} />
        ) : (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>◌</Text>
            <Text style={styles.emptyText}>Henüz fotoğraf seçilmedi</Text>
          </View>
        )}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={takePhoto}>
          <Text style={styles.secondaryText}>Kamera Aç</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={pickImage}>
          <Text style={styles.secondaryText}>Galeriden Seç</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={goAnalyze}>
        <Text style={styles.primaryText}>AI Analizini Başlat</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 24, paddingTop: 56 },
  step: { color: COLORS.accent, fontWeight: "900", marginTop: 28, marginBottom: 10 },
  title: { fontSize: 32, fontWeight: "900", color: COLORS.text, letterSpacing: -0.7 },
  subtitle: { color: COLORS.muted, marginTop: 12, marginBottom: 24, lineHeight: 23 },
  previewBox: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 34,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  image: { width: "100%", height: "100%" },
  emptyBox: { alignItems: "center" },
  emptyIcon: { fontSize: 70, color: COLORS.secondary },
  emptyText: { color: COLORS.muted, fontWeight: "800", marginTop: 10 },
  buttonRow: { flexDirection: "row", gap: 12, marginTop: 20 },
  secondaryButton: {
    flex: 1,
    backgroundColor: COLORS.soft,
    padding: 17,
    borderRadius: 20,
    alignItems: "center",
  },
  secondaryText: { color: COLORS.text, fontWeight: "900" },
  primaryButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 22,
    alignItems: "center",
    marginTop: 14,
  },
  primaryText: { color: "#FFFFFF", fontWeight: "900", fontSize: 16 },
});