import { Router } from "express";

export const docsRouter = Router();

docsRouter.get("/", (_req, res) => {
  res.json({
    title: "Tasks Manager API Docs",
    baseUrl: "http://localhost:3000/api/v1",

    auth: [
      {
        method: "POST",
        url: "/api/v1/auth/sign-in",
        body: {
          email: "alex@gmail.com",
          password: "alex-12345",
        },
      },
      {
        method: "POST",
        url: "/api/v1/auth/sign-up",
        body: {
          name: "Alex",
          email: "alex@gmail.com",
          password: "alex-12345",
        },
      },
      {
        method: "POST",
        url: "/api/v1/auth/sign-out",
      },
    ],

    boards: [
      {
        method: "GET",
        url: "/api/v1/boards",
      },
      {
        method: "GET",
        url: "/api/v1/boards/:boardId",
      },
      {
        method: "POST",
        url: "/api/v1/boards",
        body: {
          name: "Frontend Final Project",
          description: "Tasks for frontend final project",
        },
      },
      {
        method: "PUT",
        url: "/api/v1/boards/:boardId",
        body: {
          name: "Updated board name",
          description: "Updated board description",
        },
      },
      {
        method: "DELETE",
        url: "/api/v1/boards/:boardId",
      },
    ],

    tasks: [
      {
        method: "GET",
        url: "/api/v1/boards/:boardId/tasks",
      },
      {
        method: "GET",
        url: "/api/v1/tasks",
      },
      {
        method: "GET",
        url: "/api/v1/tasks/:taskId",
      },
      {
        method: "POST",
        url: "/api/v1/tasks",
        body: {
          title: "Create React routes",
          description: "Prepare routes for the project",
          workflow: "TO DO",
          boardId: "board_id_here",
        },
      },
      {
        method: "PUT",
        url: "/api/v1/tasks/:taskId",
        body: {
          title: "Updated task title",
          description: "Updated task description",
          workflow: "IN PROGRESS",
        },
      },
      {
        method: "PUT",
        url: "/api/v1/tasks/:taskId/workflow",
        body: {
          workflow: "DONE",
        },
      },
      {
        method: "DELETE",
        url: "/api/v1/tasks/:taskId",
      },
    ],

    testUsers: [
      {
        name: "Alex",
        email: "alex@gmail.com",
        password: "alex-12345",
      },
      {
        name: "John",
        email: "john@gmail.com",
        password: "john-12345",
      },
      {
        name: "Robert",
        email: "robert@gmail.com",
        password: "robert-12345",
      },
      {
        name: "Margo",
        email: "margo@gmail.com",
        password: "margo-12345",
      },
    ],
  });
});