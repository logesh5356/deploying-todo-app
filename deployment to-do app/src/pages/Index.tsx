import { useEffect, useState, FormEvent } from "react";
import { api, BASE_URL, Task } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      setTasks(await api.list());
    } catch (e) {
      toast({
        title: "Failed to load tasks",
        description: `${(e as Error).message}. Is the API running at ${BASE_URL}?`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onAdd = async (e: FormEvent) => {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    try {
      setSubmitting(true);
      const created = await api.create(t);
      setTasks((prev) => [...prev, created]);
      setTitle("");
    } catch (e) {
      toast({ title: "Could not create task", description: (e as Error).message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const onToggle = async (task: Task) => {
    const next = !task.completed;
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: next } : t)));
    try {
      await api.toggle(task.id, next);
    } catch (e) {
      setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: !next } : t)));
      toast({ title: "Update failed", description: (e as Error).message, variant: "destructive" });
    }
  };

  const onDelete = async (id: number) => {
    const prev = tasks;
    setTasks((p) => p.filter((t) => t.id !== id));
    try {
      await api.remove(id);
    } catch (e) {
      setTasks(prev);
      toast({ title: "Delete failed", description: (e as Error).message, variant: "destructive" });
    }
  };

  return (
    <main className="min-h-screen bg-background py-12 px-4">
      <div className="mx-auto max-w-xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">To-Do</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Connected to <code className="font-mono">{BASE_URL}</code>
          </p>
        </header>

        <Card className="p-4">
          <form onSubmit={onAdd} className="flex gap-2">
            <Input
              placeholder="Add a new task…"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={submitting}
            />
            <Button type="submit" disabled={submitting || !title.trim()}>
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add"}
            </Button>
          </form>
        </Card>

        <section className="mt-6">
          {loading ? (
            <div className="flex items-center justify-center py-12 text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading…
            </div>
          ) : tasks.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">No tasks yet. Add one above.</p>
          ) : (
            <ul className="space-y-2">
              {tasks.map((t) => (
                <li key={t.id}>
                  <Card className="flex items-center gap-3 p-3">
                    <Checkbox
                      checked={t.completed}
                      onCheckedChange={() => onToggle(t)}
                      aria-label="Mark as done"
                    />
                    <span
                      className={`flex-1 text-sm ${
                        t.completed ? "text-muted-foreground line-through" : "text-foreground"
                      }`}
                    >
                      {t.title}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(t.id)}
                      aria-label="Delete task"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default Index;
