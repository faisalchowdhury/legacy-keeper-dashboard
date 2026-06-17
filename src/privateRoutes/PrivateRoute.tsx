import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../redux/hooks";

const PrivateRoute = () => {
  const token = useAppSelector((state) => state.auth.token);
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
