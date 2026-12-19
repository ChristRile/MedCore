import { Outlet } from "react-router-dom";
import { useState } from "react";
import {
  Header,
  Sidebar,
} from "@/components/organisms/Authenticated/Navigation";
import { useSession } from "@/hooks/useSession";
import { auth } from "@/services/auth.service";
export function Dashboard({ items, variant = "" }) {
  const { user, setUser } = useSession();
  const [error, setError] = useState("");
  async function logout() {
    try {
      await auth.logout();
      setUser(null);
    } catch (e) {
      if (e.status === 403) setUser(null);
      else setError("Sign out failed. Try again.");
    }
  }
  return (
    <div className={"workspace " + variant}>
      <Sidebar category={user.category} items={items} />
      <div>
        <Header items={items} user={user} onLogout={logout} />
        <main id="main">
          {error && <p role="alert">{error}</p>}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
export function PatientPortal(props) {
  return <Dashboard {...props} variant="portal" />;
}
