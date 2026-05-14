import { baseApi } from "../../../services/api/baseApi";
import type {
  Board,
  CreateBoardRequest,
  UpdateBoardRequest,
} from "../model/types";

export const boardsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBoards: builder.query<Board[], void>({
      query: () => "/boards",
      providesTags: ["Boards"],
    }),

    getBoardById: builder.query<Board, string>({
      query: (boardId) => `/boards/${boardId}`,
      providesTags: ["Boards"],
    }),

    createBoard: builder.mutation<Board, CreateBoardRequest>({
      query: (body) => ({
        url: "/boards",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Boards"],
    }),

    updateBoard: builder.mutation<Board, UpdateBoardRequest>({
      query: ({ boardId, ...body }) => ({
        url: `/boards/${boardId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Boards"],
    }),

    deleteBoard: builder.mutation<void, string>({
      query: (boardId) => ({
        url: `/boards/${boardId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Boards"],
    }),
  }),
});

export const {
  useGetBoardsQuery,
  useGetBoardByIdQuery,
  useCreateBoardMutation,
  useUpdateBoardMutation,
  useDeleteBoardMutation,
} = boardsApi;