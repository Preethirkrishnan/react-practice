import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import userReducer from "../features/users/userSlice";

const accessToken = localStorage.getItem("accessToken");

const user = localStorage.getItem("user");

export const appStore = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
  },
  preloadedState: {
    auth: {
      user,
      accessToken,
      isAuthenticated: !!accessToken,
      error: null,
      loading: false,
    },
  },
});
