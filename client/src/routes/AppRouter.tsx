import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "../components/AppLayout/AppLayout";
import { BoardsPage } from "../pages/BoardsPage";
import { BoardTasksPage } from "../pages/BoardTasksPage";
import { CreateTaskPage } from "../pages/CreateTaskPage";
import { EditTaskPage } from "../pages/EditTaskPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { SignInPage } from "../pages/SignInPage";
import { SignUpPage } from "../pages/SignUpPage";
import { TaskDetailsPage } from "../pages/TaskDetailsPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { CreateBoardPage } from "../pages/CreateBoardPage";
import { EditBoardPage } from "../pages/EditBoardPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/boards" replace />,
  },
  {
    path: "/sign-in",
    element: <SignInPage />,
  },
  {
    path: "/sign-up",
    element: <SignUpPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: "/boards/create",
            element: <CreateBoardPage />,
          },
          {
            path: "/boards/:boardId/edit",
            element: <EditBoardPage />,
          },
          {
            path: "/boards",
            element: <BoardsPage />,
          },
          {
            path: "/boards/:boardId/tasks",
            element: <BoardTasksPage />,
          },
          {
            path: "/boards/:boardId/tasks/create",
            element: <CreateTaskPage />,
          },
          {
            path: "/boards/:boardId/tasks/:taskId",
            element: <TaskDetailsPage />,
          },
          {
            path: "/boards/:boardId/tasks/:taskId/edit",
            element: <EditTaskPage />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);