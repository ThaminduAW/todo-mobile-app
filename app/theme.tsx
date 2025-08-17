import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useAppTheme } from "../utils/theme";
import { useTheme } from "@react-navigation/native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

function Row({
  label,
  active,
  onPress,
  leftIcon,
}: {
  label: "System" | "Light" | "Dark";
  active: boolean;
  onPress: () => void;
  leftIcon: keyof typeof Ionicons.glyphMap;
}) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.row,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Ionicons name={leftIcon} size={18} color={colors.text} />
        <Text style={{ color: colors.text, fontSize: 16 }}>{label}</Text>
      </View>

      <Ionicons
        name={active ? "radio-button-on" : "radio-button-off"}
        size={20}
        color={active ? colors.primary : colors.border}
      />
    </Pressable>
  );
}

export default function ThemeScreen() {
  const { pref, setPref } = useAppTheme();
  const { colors } = useTheme();

  const choose = (p: "system" | "light" | "dark") => {
    setPref(p);
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Row
        label="System"
        active={pref === "system"}
        onPress={() => choose("system")}
        leftIcon="phone-portrait-outline"
      />
      <Row
        label="Light"
        active={pref === "light"}
        onPress={() => choose("light")}
        leftIcon="sunny-outline"
      />
      <Row
        label="Dark"
        active={pref === "dark"}
        onPress={() => choose("dark")}
        leftIcon="moon-outline"
      />

      <Text style={[styles.note, { color: colors.border }]}>
        Your choice is saved locally and will override the device appearance
        unless you select “System”.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  row: {
    paddingHorizontal: 14,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  note: { marginTop: 8, fontSize: 12 },
});
