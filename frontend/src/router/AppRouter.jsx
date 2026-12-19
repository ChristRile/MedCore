import { Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "@/templates/AuthLayout";
import Auth from "@/pages/guest/Auth/Auth";
import Workspace from "@/pages/authenticated/Workspace";
import { useSession } from "@/hooks/useSession";
import { HOME_PATHS } from "@/constants/paths";
import Protected from "./Protected";
import administration from "./administration";
import employees from "./employees";
import patients from "./patients";

const GUEST_ROUTES = {
  employee: "/login",
  patient: "/patient",
  register: "/register",
  forgot: "/forgot",
  expired: "/expired",
  unauthorized: "/unauthorized",
};
const WORKSPACES = [administration, employees, patients];
export default function AppRouter() {
  const { user } = useSession();
  const redirect = (
    <Navigate replace to={user ? HOME_PATHS[user.category] : "/login"} />
  );
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Routes>
        {Object.entries(GUEST_ROUTES).map(([mode, path]) => (
          <Route
            key={mode}
            path={path}
            element={
              user && mode !== "unauthorized" ? (
                redirect
              ) : (
                <AuthLayout mode={mode} />
              )
            }
          >
            <Route index element={<Auth key={mode} mode={mode} />} />
          </Route>
        ))}
        {WORKSPACES.map(({ category, items, Layout }) => (
          <Route key={category} element={<Protected category={category} />}>
            <Route element={<Layout items={items} />}>
              {items.map(([path, title]) => (
                <Route
                  key={path}
                  path={path}
                  element={<Workspace title={title} />}
                />
              ))}
            </Route>
          </Route>
        ))}
        <Route path="*" element={redirect} />
      </Routes>
    </>
  );
}
