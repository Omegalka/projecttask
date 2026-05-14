import { Response } from "express";
import mongoose from "mongoose";
import { Board } from "../models/Board";
import { Task, Workflow } from "../models/Task";
import { AuthRequest } from "../middlewares/auth.middleware";

const formatTask = (task: any) => ({
  id: task.id,
  title: task.title,
  description: task.description,
  workflow: task.workflow,
  attachments: task.attachments,
  boardId: task.boardId.toString(),
  authorId: task.authorId.toString(),
});

export const getTasks = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tasks = await Task.find({ authorId: req.userId }).sort({
      createdAt: -1,
    });

    res.json(tasks.map(formatTask));
  } catch {
    res.status(500).json({ message: "Server error while loading tasks" });
  }
};

export const getTasksByBoardId = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const boardId = req.params.boardId as string;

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

    const tasks = await Task.find({
      boardId,
      authorId: req.userId,
    }).sort({ createdAt: -1 });

    res.json(tasks.map(formatTask));
  } catch {
    res.status(500).json({ message: "Server error while loading board tasks" });
  }
};

export const getTaskById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const taskId = req.params.taskId as string;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    const task = await Task.findOne({
      _id: taskId,
      authorId: req.userId,
    });

    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json(formatTask(task));
  } catch {
    res.status(500).json({ message: "Server error while loading task" });
  }
};

export const createTask = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { title, description, workflow, boardId } = req.body;

    if (!title || !boardId) {
      res.status(400).json({ message: "Title and boardId are required" });
      return;
    }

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

    const task = await Task.create({
      title,
      description: description || "",
      workflow: workflow || "TO DO",
      attachments: [],
      boardId,
      authorId: req.userId,
    });

    res.status(201).json(formatTask(task));
  } catch {
    res.status(500).json({ message: "Server error while creating task" });
  }
};

export const updateTask = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const taskId = req.params.taskId as string;
    const { title, description, workflow } = req.body;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: taskId,
        authorId: req.userId,
      },
      {
        title,
        description,
        workflow,
      },
      {
        new: true,
      }
    );

    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json(formatTask(task));
  } catch {
    res.status(500).json({ message: "Server error while updating task" });
  }
};

export const moveTaskByWorkflow = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const taskId = req.params.taskId as string;
    const { workflow } = req.body as { workflow: Workflow };

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    if (!["TO DO", "IN PROGRESS", "DONE"].includes(workflow)) {
      res.status(400).json({ message: "Invalid workflow" });
      return;
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: taskId,
        authorId: req.userId,
      },
      {
        workflow,
      },
      {
        new: true,
      }
    );

    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json(formatTask(task));
  } catch {
    res.status(500).json({ message: "Server error while moving task" });
  }
};

export const deleteTask = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const taskId = req.params.taskId as string;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    const task = await Task.findOneAndDelete({
      _id: taskId,
      authorId: req.userId,
    });

    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.status(204).send();
  } catch {
    res.status(500).json({ message: "Server error while deleting task" });
  }
};