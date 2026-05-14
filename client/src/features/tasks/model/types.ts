import type { Workflow } from "../../../shared/constants/workflows";

export interface Task {
  id: string;
  title: string;
  description: string;
  workflow: Workflow;
  attachments?: string[];
  boardId: string;
  authorId: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  workflow: Workflow;
  boardId: string;
}

export interface UpdateTaskRequest {
  taskId: string;
  title: string;
  description: string;
  workflow: Workflow;
}

export interface MoveTaskRequest {
  taskId: string;
  workflow: Workflow;
}