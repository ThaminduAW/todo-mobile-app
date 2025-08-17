export type Task = {
    _id: string;
    title: string;
    done: boolean;
    createdAt: string;
  };
  
  // Read once at module load
  const RAW = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, ""); // trim trailing /
  const BASE_URL = RAW || "http://localhost:8500"; // fallback for web dev
  
  if (!RAW) {
    // Optional warning in dev
    console.warn(
      "EXPO_PUBLIC_API_URL is not set. Using http://localhost:8500. " +
        "On a real device this will fail; set .env accordingly."
    );
  }
  
  async function http<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...init,
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status}: ${txt || res.statusText}`);
    }
    return res.json();
  }
  
  export const api = {
    list: () => http<Task[]>("/api/tasks"),
    create: (title: string) =>
      http<Task>("/api/tasks", { method: "POST", body: JSON.stringify({ title }) }),
    update: (id: string, patch: Partial<Pick<Task, "title" | "done">>) =>
      http<Task>(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),
    remove: (id: string) => http<{ ok: true }>(`/api/tasks/${id}`, { method: "DELETE" }),
  };
  