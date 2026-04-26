// Configurable API base URL via Vite env var (VITE_API_BASE_URL).
// Falls back to localhost:8000 for local dev.
export const BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "http://localhost:8000";

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${res.status}: ${text || res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  list: () => fetch(`${BASE_URL}/tasks`).then(handle<Task[]>),
  create: (title: string) =>
    fetch(`${BASE_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    }).then(handle<Task>),
  toggle: (id: number, completed: boolean) =>
    fetch(`${BASE_URL}/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    }).then(handle<Task>),
  remove: (id: number) =>
    fetch(`${BASE_URL}/tasks/${id}`, { method: "DELETE" }).then((r) => {
      if (!r.ok) throw new Error(`API ${r.status}`);
    }),
};
