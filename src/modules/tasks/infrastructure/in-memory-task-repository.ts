import type { TaskRepository } from "../domain/task-repository.js";
import type { Task } from "../domain/task.js";

/** Development/test adapter. Replace with a PostgreSQL adapter in a later lesson. */
export class InMemoryTaskRepository implements TaskRepository {
  private readonly records = new Map<string, Task>();

  async save(task: Task): Promise<void> {
    this.records.set(task.id, task);
  }

  async findById(id: string): Promise<Task | null> {
    return this.records.get(id) ?? null;
  }
}
