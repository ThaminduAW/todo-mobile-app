import AsyncStorage from "@react-native-async-storage/async-storage";

export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
}

const KEY = "TASKS_V1";

export async function loadTasks(): Promise<Task[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Task[]) : [];
  } catch (e) {
    console.error("loadTasks error", e);
    return [];
  }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error("saveTasks error", e);
  }
}

export function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
