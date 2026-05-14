import { baseApi } from "../../../services/api/baseApi";
import type {
  AuthResponse,
  SignInRequest,
  SignUpRequest,
} from "../model/types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    signIn: builder.mutation<AuthResponse, SignInRequest>({
      query: (body) => ({
        url: "/auth/sign-in",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),

    signUp: builder.mutation<AuthResponse, SignUpRequest>({
      query: (body) => ({
        url: "/auth/sign-up",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),

    signOutRequest: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: "/auth/sign-out",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
  useSignInMutation,
  useSignUpMutation,
  useSignOutRequestMutation,
} = authApi;