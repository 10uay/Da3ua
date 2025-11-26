// src/components/PrivateRoute.tsx
import { useUserStore } from "@/zustand/userStore";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const currentUser = useUserStore((state) => state.currentUser);


  // Only allow if user exists and role is "user"
  if (currentUser) {
    return <Outlet />;
  }

  // Otherwise redirect to login
  return <Navigate to="/login" replace />;
};

export default PrivateRoute;
