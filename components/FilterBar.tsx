import React from "react";
import { View, Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export type Filter = "all" | "active" | "done";

type Props = {
  value: Filter;
  onChange: (f: Filter) => void;
  counts?: { all: number; active: number; done: number };
};

export default function FilterBar({ value, onChange, counts }: Props) {
  const { colors } = useTheme();

  const Chip = ({
    label,
    icon,
    active,
    onPress,
    count,
  }: {
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    active: boolean;
    onPress: () => void;
    count?: number;
  }) => (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: active ? colors.primary : colors.card,
          borderColor: active ? colors.primary : colors.border,
        },
      ]}
    >
      <Ionicons
        name={icon}
        size={14}
        color={active ? "#fff" : colors.text}
        style={{ marginRight: 6 }}
      />
      <Text
        style={[
          styles.chipText,
          { color: active ? "#fff" : colors.text },
        ]}
      >
        {label}
        {typeof count === "number" ? ` (${count})` : ""}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.row}>
      <Chip
        label="All"
        icon="list"
        active={value === "all"}
        onPress={() => onChange("all")}
        count={counts?.all}
      />
      <Chip
        label="Active"
        icon="ellipse-outline"
        active={value === "active"}
        onPress={() => onChange("active")}
        count={counts?.active}
      />
      <Chip
        label="Done"
        icon="checkmark-done-outline"
        active={value === "done"}
        onPress={() => onChange("done")}
        count={counts?.done}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: { fontSize: 13, fontWeight: "600" },
});
