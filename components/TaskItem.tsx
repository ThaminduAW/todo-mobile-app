import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import type { Task } from "../utils/storage";

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          shadowColor: "#000",
        },
      ]}
    >
      <TouchableOpacity
        accessibilityRole="button"
        onPress={() => onToggle(task.id)}
        style={[
          styles.checkbox,
          {
            borderColor: colors.primary,
            backgroundColor: task.done ? colors.primary : "transparent",
          },
        ]}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        {task.done ? <Ionicons name="checkmark" size={16} color="#fff" /> : null}
      </TouchableOpacity>

      <Text
        style={[
          styles.title,
          { color: colors.text },
          task.done && { textDecorationLine: "line-through", color: "#9CA3AF" },
        ]}
        numberOfLines={3}
      >
        {task.title}
      </Text>

      <TouchableOpacity
        accessibilityRole="button"
        onPress={() => onDelete(task.id)}
        style={styles.deleteBtn}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons name="trash-outline" size={20} color={colors.text} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    elevation: 1,
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  title: { flex: 1, fontSize: 16, lineHeight: 22 },
  deleteBtn: { padding: 6, marginLeft: 6 },
});
