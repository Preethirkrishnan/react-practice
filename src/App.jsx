import { createBrowserRouter } from "react-router";
import "./App.css";
import { RouterProvider } from "react-router/dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { ProtectedRoutes } from "./routes/ProtectedRoutes";
import { mockRefreshApi } from "./api/mockRefreshApi";
import { useDispatch } from "react-redux";
import { loginSuccess } from "./features/auth/authSlice";
import Users from "./pages/Users";

function App() {
  const dispatch = useDispatch();

  const route = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      element: <ProtectedRoutes />,
      children: [
        {
          path: "/dashboard",
          element: <Dashboard />,
        },
        {
          path: "/users",
          element: <Users />,
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={route}></RouterProvider>
    </>
  );
}

export default App;
