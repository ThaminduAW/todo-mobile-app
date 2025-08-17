import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Alert,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import TaskInput from "../components/TaskInput";
import TaskItem from "../components/TaskItem";
import FilterBar, { Filter } from "../components/FilterBar";
import { api, Task } from "../utils/api";

export default function Home() {
  const { colors } = useTheme();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const data = await api.list();
      setTasks(data);
    } catch (e: any) {
      Alert.alert("Load failed", e.message);
    } finally {
      setLoading(false);
      setHydrated(true);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addTask = async (title: string) => {
    try {
      const created = await api.create(title);
      setTasks((prev) => [created, ...prev]);
    } catch (e: any) {
      Alert.alert("Create failed", e.message);
    }
  };

  const toggleTask = async (id: string) => {
    try {
      const current = tasks.find((t) => t._id === id);
      if (!current) return;
      const updated = await api.update(id, { done: !current.done });
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (e: any) {
      Alert.alert("Update failed", e.message);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await api.remove(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (e: any) {
      Alert.alert("Delete failed", e.message);
    }
  };

  const pendingCount = tasks.filter((t) => !t.done).length;
  const doneCount = tasks.length - pendingCount;

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter((t) => !t.done);
      case "done":
        return tasks.filter((t) => t.done);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  if (!hydrated) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>To-Do List 🚀</Text>
        <Text style={[styles.subtitle, { color: colors.border }]}>
          {pendingCount} pending • {doneCount} done
        </Text>
      </View>

      <FilterBar
        value={filter}
        onChange={setFilter}
        counts={{ all: tasks.length, active: pendingCount, done: doneCount }}
      />

      <TaskInput onAdd={addTask} />

      {loading && (
        <View style={{ paddingVertical: 10 }}>
          <ActivityIndicator color={colors.primary} />
        </View>
      )}

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ paddingTop: 14, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <TaskItem
            task={{ id: item._id, title: item.title, done: item.done, createdAt: Date.parse(item.createdAt) }}
            onToggle={(id) => toggleTask(id)}
            onDelete={(id) => deleteTask(id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyText, { color: colors.border }]}>
              No {filter === "all" ? "" : filter} tasks. Add your first one!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { marginTop: 12, marginBottom: 8 },
  title: { fontSize: 20, fontWeight: "800" },
  subtitle: { marginTop: 4, fontSize: 13 },
  empty: { paddingTop: 36, alignItems: "center" },
  emptyText: { fontSize: 14, opacity: 0.7 },
});
