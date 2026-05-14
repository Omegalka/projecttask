import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { tokenStorage } from "../../../services/storage/tokenStorage";
import type { AuthState, User } from "./types";

const initialState: AuthState = {
  user: null,
  token: tokenStorage.getToken(),
};

interface SetCredentialsPayload {
  user: User;
  token: string;
}

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<SetCredentialsPayload>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      tokenStorage.setToken(action.payload.token);
    },

    signOut: (state) => {
      state.user = null;
      state.token = null;
      tokenStorage.removeToken();
    },
  },
});

export const { setCredentials, signOut } = authSlice.actions;

export const authReducer = authSlice.reducer;