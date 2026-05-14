import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  getTasksByBoardId,
  moveTaskByWorkflow,
  updateTask,
} from "../controllers/tasks.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const tasksRouter = Router();

tasksRouter.use(authMiddleware);

tasksRouter.get("/", getTasks);
tasksRouter.get("/:taskId", getTaskById);
tasksRouter.post("/", createTask);
tasksRouter.put("/:taskId", updateTask);
tasksRouter.put("/:taskId/workflow", moveTaskByWorkflow);
tasksRouter.delete("/:taskId", deleteTask);

export const boardTasksRouter = Router();

boardTasksRouter.use(authMiddleware);

boardTasksRouter.get("/:boardId/tasks", getTasksByBoardId);