/**
 * Public Tasks module surface.
 * Other modules may import contracts from here, never from internal folders.
 */
export { createTask } from "./application/create-task.js";
export type { CreateTaskInput, CreateTaskDependencies } from "./application/create-task.js";
export type { TaskRepository } from "./domain/task-repository.js";
export type { TaskStatus } from "./domain/task.js";
