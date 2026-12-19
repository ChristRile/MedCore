import { Navigate, Outlet } from "react-router-dom";
import { useSession } from "@/hooks/useSession";
export default function Protected({ category }) {
  const { user } = useSession();
  if (!user)
    return (
      <Navigate replace to={category === "patient" ? "/patient" : "/login"} />
    );
  return user.category === category ? (
    <Outlet />
  ) : (
    <Navigate replace to="/unauthorized" />
  );
}
