import { baseApi } from "../../../services/api/baseApi";
import type {
  CreateTaskRequest,
  MoveTaskRequest,
  Task,
  UpdateTaskRequest,
} from "../model/types";

export const tasksApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTasksByBoardId: builder.query<Task[], string>({
      query: (boardId) => `/boards/${boardId}/tasks`,
      providesTags: ["Tasks"],
    }),

    getTaskById: builder.query<Task, string>({
      query: (taskId) => `/tasks/${taskId}`,
      providesTags: ["Tasks"],
    }),

    createTask: builder.mutation<Task, CreateTaskRequest>({
      query: (body) => ({
        url: "/tasks",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Tasks"],
    }),

    updateTask: builder.mutation<Task, UpdateTaskRequest>({
      query: ({ taskId, ...body }) => ({
        url: `/tasks/${taskId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Tasks"],
    }),

    deleteTask: builder.mutation<void, string>({
      query: (taskId) => ({
        url: `/tasks/${taskId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Tasks"],
    }),

    moveTaskByWorkflow: builder.mutation<Task, MoveTaskRequest>({
      query: ({ taskId, workflow }) => ({
        url: `/tasks/${taskId}/workflow`,
        method: "PUT",
        body: { workflow },
      }),
      invalidatesTags: ["Tasks"],
    }),
  }),
});

export const {
  useGetTasksByBoardIdQuery,
  useGetTaskByIdQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  useMoveTaskByWorkflowMutation,
} = tasksApi;