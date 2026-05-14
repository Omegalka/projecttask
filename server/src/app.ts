import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth.routes";
import { boardsRouter } from "./routes/boards.routes";
import { boardTasksRouter, tasksRouter } from "./routes/tasks.routes";
import { docsRouter } from "./routes/docs.routes";

export const app = express();

app.disable("etag");

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

app.get("/", (req, res) => {
  res.json({
    message: "Tasks Manager API is running",
  });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/boards", boardsRouter);
app.use("/api/v1/boards", boardTasksRouter);
app.use("/api/v1/tasks", tasksRouter);
app.use("/api-docs", docsRouter);