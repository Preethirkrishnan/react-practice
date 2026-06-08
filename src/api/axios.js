import axios from "axios";
import { appStore } from "../app/store";
import { logout } from "../features/auth/authSlice";

const api = axios.create({
  baseURL: "https://fakeapi.com",
});

api.interceptors.request.use(
  (config) => {
    const token = appStore.getState().auth.accessToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      appStore.dispatch(logout());
      console.log("Session expired. User logged out.");
    }
    return Promise.reject(error);
  },
);

export default api;