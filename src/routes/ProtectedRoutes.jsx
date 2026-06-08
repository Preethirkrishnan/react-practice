import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

export const ProtectedRoutes = () => {
    const isAuthenticated = useSelector((store) => store.auth.isAuthenticated);

    if(!isAuthenticated){
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};