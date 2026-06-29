import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../constants/appTheme";

type Props = {
  title?: string;
  showBack?: boolean;
  showHome?: boolean;
};

export default function TopBar({ title, showBack = true, showHome = true }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.side}>
        {showBack && (
          <TouchableOpacity style={styles.iconButton} onPress={() => router.back()}>
            <Text style={styles.icon}>‹</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.title}>{title || "Skin AI"}</Text>

      <View style={styles.side}>
        {showHome && (
          <TouchableOpacity style={styles.iconButton} onPress={() => router.replace("/")}>
            <Text style={styles.home}>⌂</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  side: {
    width: 52,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 34,
    color: COLORS.text,
    marginTop: -3,
  },
  home: {
    fontSize: 24,
    color: COLORS.text,
    marginTop: -3,
  },
  title: {
    fontSize: 17,
    fontWeight: "900",
    color: COLORS.text,
  },
});