import { loginApi } from "../../api/mockApi";
import { loginFailure, loginStart, loginSuccess, logout } from "./authSlice";

export const loginUser = (email, password) => async (dispatch) => {
  dispatch(loginStart());

  try {
    const response = await loginApi(email, password);

    localStorage.setItem("accessToken", response.accessToken);
    localStorage.setItem("user", JSON.stringify(response.user));

    dispatch(loginSuccess(response));

    return response;
  } catch (error) {
    dispatch(loginFailure(error));
    throw error;
  }
};

export const logoutUser = () => (dispatch) => {
  localStorage.removeItem("user");
  localStorage.removeItem("accessToken");

  dispatch(logout());
}