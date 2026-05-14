import { Response } from "express";
import mongoose from "mongoose";
import { Board } from "../models/Board";
import { Task } from "../models/Task";
import { AuthRequest } from "../middlewares/auth.middleware";

const formatBoard = (board: any) => ({
  id: board.id,
  name: board.name,
  description: board.description,
  authorId: board.authorId.toString(),
});

export const getBoards = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const boards = await Board.find({ authorId: req.userId }).sort({
      createdAt: -1,
    });

    res.json(boards.map(formatBoard));
  } catch {
    res.status(500).json({ message: "Server error while loading boards" });
  }
};

export const getBoardById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const boardId = String(req.params.boardId);

    if (!mongoose.Types.ObjectId.isValid(boardId)) {
      res.status(404).json({ message: "Board not found" });
      return;
    }

    const board = await Board.findOne({
      _id: boardId,
      authorId: req.userId,
    });

    if (!board) {
      res.status(404).json({ message: "Board not found" });
      return;
    }

    res.json(formatBoard(board));
  } catch {
    res.status(500).json({ message: "Server error while loading board" });
  }
};

export const createBoard = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { name, description } = req.body;

    if (!name) {
      res.status(400).json({ message: "Board name is required" });
      return;
    }

    const board = await Board.create({
      name,
      description: description || "",
      authorId: req.userId,
    });

    res.status(201).json(formatBoard(board));
  } catch {
    res.status(500).json({ message: "Server error while creating board" });
  }
};

export const updateBoard = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const boardId = String(req.params.boardId);
    const { name, description } = req.body;

    if (!mongoose.Types.ObjectId.isValid(boardId)) {
      res.status(404).json({ message: "Board not found" });
      return;
    }

    const board = await Board.findOneAndUpdate(
      {
        _id: boardId,
        authorId: req.userId,
      },
      {
        name,
        description,
      },
      {
        new: true,
      }
    );

    if (!board) {
      res.status(404).json({ message: "Board not found" });
      return;
    }

    res.json(formatBoard(board));
  } catch {
    res.status(500).json({ message: "Server error while updating board" });
  }
};

export const deleteBoard = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const boardId = req.params.boardId as string;

    if (!mongoose.Types.ObjectId.isValid(boardId)) {
      res.status(404).json({ message: "Board not found" });
      return;
    }

    const board = await Board.findOneAndDelete({
      _id: boardId,
      authorId: req.userId,
    });

    if (!board) {
      res.status(404).json({ message: "Board not found" });
      return;
    }

    await Task.deleteMany({ boardId });

    res.status(204).send();
  } catch {
    res.status(500).json({ message: "Server error while deleting board" });
  }
};