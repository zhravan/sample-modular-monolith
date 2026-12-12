import type { TaskRepository } from "../domain/task-repository.js";
import { Task } from "../domain/task.js";

export interface CreateTaskInput {
  readonly id: string;
  readonly organizationId: string;
  readonly projectId: string;
  readonly title: string;
}

export interface CreateTaskDependencies {
  readonly tasks: TaskRepository;
  readonly clock?: () => Date;
}

/**
 * Application use case: coordinates the operation, while the Task entity
 * protects domain invariants and the repository port abstracts persistence.
 */
export function createTask(dependencies: CreateTaskDependencies) {
  return async (input: CreateTaskInput): Promise<Task> => {
    const task = Task.create({
      ...input,
      now: dependencies.clock?.(),
    });
    await dependencies.tasks.save(task);
    return task;
  };
}
