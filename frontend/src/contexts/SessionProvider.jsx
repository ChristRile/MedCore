import { Button } from "@/components/atoms";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "@/services/auth.service";
import { Session } from "./Session";
export function SessionProvider({ children }) {
  const [user, setUser] = useState();
  const [failed, setFailed] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    async function refresh() {
      try {
        const next = await auth.getCurrentUser();
        if (!active) return;
        if (user && !next) navigate("/expired", { replace: true });
        setUser(next);
      } catch {
        if (active && user === undefined) setFailed(true);
      }
    }
    if (user === undefined) refresh();
    if (user === undefined)
      return () => {
        active = false;
      };
    const timer = setInterval(refresh, 60000);
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, [navigate, user]);
  if (failed)
    return (
      <main role="alert">
        Medcore is unavailable.{" "}
        <Button variant="text" onClick={() => location.reload()}>
          Retry
        </Button>
      </main>
    );
  if (user === undefined) return <main role="status">Checking session…</main>;
  return (
    <Session.Provider value={{ user, setUser }}>{children}</Session.Provider>
  );
}
