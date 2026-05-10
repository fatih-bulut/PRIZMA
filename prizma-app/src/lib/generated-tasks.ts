import { Task } from "@/types";

const GENERATED_TASKS_KEY = "prizma:generatedTasks";

const canUseStorage = () => typeof window !== "undefined";

export const loadGeneratedTasks = (): Task[] => {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const raw = localStorage.getItem(GENERATED_TASKS_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as Task[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveGeneratedTasks = (tasks: Task[]) => {
  if (!canUseStorage()) {
    return;
  }

  localStorage.setItem(GENERATED_TASKS_KEY, JSON.stringify(tasks));
};

export const appendGeneratedTasks = (tasks: Task[]) => {
  const existing = loadGeneratedTasks();
  const existingIds = new Set(existing.map((task) => task.id));
  const freshTasks = tasks.filter((task) => !existingIds.has(task.id));

  saveGeneratedTasks([...existing, ...freshTasks]);
};
