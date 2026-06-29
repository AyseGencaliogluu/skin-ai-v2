import { router } from "expo-router";
import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS, SHADOW } from "../constants/appTheme";

const slides = [
  {
    icon: "✦",
    title: "Skin AI’ye Hoş Geldiniz",
    text: "Yapay zekâ destekli cilt analizi ile cilt tipinizi öğrenin ve bakım yolculuğunuzu takip edin.",
  },
  {
    icon: "◌",
    title: "Fotoğrafla Akıllı Analiz",
    text: "Kamera veya galeriden yüklenen yüz fotoğrafı YOLO ve derin öğrenme modeli ile analiz edilir.",
  },
  {
    icon: "◇",
    title: "Kişisel Bakım Planı",
    text: "Yaş, cinsiyet, hassasiyet ve cilt hedeflerinize göre size özel bakım rutini oluşturulur.",
  },
];

export default function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const next = () => {
    if (index < slides.length - 1) setIndex(index + 1);
    else router.push("/auth");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Skin AI</Text>
      <Text style={styles.brandSub}>Personalized Skin Intelligence</Text>

      <View style={styles.heroCard}>
        <Text style={styles.icon}>{slide.icon}</Text>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.text}>{slide.text}</Text>

        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.activeDot]} />
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={next}>
        <Text style={styles.primaryText}>
          {index === slides.length - 1 ? "Başlayalım" : "Devam Et"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/auth")}>
        <Text style={styles.skip}>Tanıtımı Atla</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 26,
    paddingTop: 72,
  },
  brand: {
    fontSize: 42,
    fontWeight: "900",
    color: COLORS.text,
    textAlign: "center",
    letterSpacing: -1,
  },
  brandSub: {
    textAlign: "center",
    color: COLORS.muted,
    marginTop: 8,
    fontSize: 14,
  },
  heroCard: {
    flex: 1,
    marginVertical: 42,
    borderRadius: 38,
    backgroundColor: COLORS.card,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  icon: {
    fontSize: 90,
    color: COLORS.accent,
    marginBottom: 26,
  },
  title: {
    fontSize: 29,
    fontWeight: "900",
    color: COLORS.text,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 25,
    color: COLORS.muted,
    textAlign: "center",
  },
  dots: {
    flexDirection: "row",
    gap: 8,
    marginTop: 38,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: COLORS.soft,
  },
  activeDot: {
    width: 30,
    backgroundColor: COLORS.primary,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 22,
    alignItems: "center",
  },
  primaryText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
  },
  skip: {
    textAlign: "center",
    marginTop: 18,
    color: COLORS.accent,
    fontWeight: "800",
  },
});