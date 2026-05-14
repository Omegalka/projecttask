import { Router } from "express";
import {
  createBoard,
  deleteBoard,
  getBoardById,
  getBoards,
  updateBoard,
} from "../controllers/boards.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const boardsRouter = Router();

boardsRouter.use(authMiddleware);

boardsRouter.get("/", getBoards);
boardsRouter.get("/:boardId", getBoardById);
boardsRouter.post("/", createBoard);
boardsRouter.put("/:boardId", updateBoard);
boardsRouter.delete("/:boardId", deleteBoard);