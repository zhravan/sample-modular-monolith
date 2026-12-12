import type { Task } from "./task.js";

/** Owned by Tasks; implemented by an infrastructure adapter. */
export interface TaskRepository {
  save(task: Task): Promise<void>;
  findById(id: string): Promise<Task | null>;
}
