export const ROUTES = {
  HOME: "/",
  SIGN_IN: "/sign-in",
  SIGN_UP: "/sign-up",
  BOARDS: "/boards",
  BOARD_TASKS: "/boards/:boardId/tasks",
  CREATE_TASK: "/boards/:boardId/tasks/create",
  TASK_DETAILS: "/boards/:boardId/tasks/:taskId",
  EDIT_TASK: "/boards/:boardId/tasks/:taskId/edit",
} as const;