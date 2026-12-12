export type TaskStatus = "open" | "in_progress" | "done";

export interface TaskProps {
  readonly id: string;
  readonly organizationId: string;
  readonly projectId: string;
  readonly title: string;
  readonly status: TaskStatus;
  readonly createdAt: Date;
}

/**
 * Task is a domain entity. Its constructor is private so creation and
 * rehydration go through named methods with explicit invariants.
 */
export class Task {
  private constructor(private readonly props: TaskProps) {}

  static create(input: {
    id: string;
    organizationId: string;
    projectId: string;
    title: string;
    now?: Date;
  }): Task {
    const title = input.title.trim();
    if (title.length === 0) throw new Error("Task title cannot be empty");
    if (title.length > 160) throw new Error("Task title cannot exceed 160 characters");

    return new Task({
      id: input.id,
      organizationId: input.organizationId,
      projectId: input.projectId,
      title,
      status: "open",
      createdAt: input.now ?? new Date(),
    });
  }

  static rehydrate(props: TaskProps): Task {
    return new Task(props);
  }

  get id(): string { return this.props.id; }
  get organizationId(): string { return this.props.organizationId; }
  get projectId(): string { return this.props.projectId; }
  get title(): string { return this.props.title; }
  get status(): TaskStatus { return this.props.status; }
  get createdAt(): Date { return this.props.createdAt; }

  toJSON(): TaskProps {
    return { ...this.props };
  }
}
