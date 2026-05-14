export const WORKFLOWS = {
  TODO: "TO DO",
  IN_PROGRESS: "IN PROGRESS",
  DONE: "DONE",
} as const;

export type Workflow = (typeof WORKFLOWS)[keyof typeof WORKFLOWS];

export const WORKFLOW_LIST: Workflow[] = [
  WORKFLOWS.TODO,
  WORKFLOWS.IN_PROGRESS,
  WORKFLOWS.DONE,
];