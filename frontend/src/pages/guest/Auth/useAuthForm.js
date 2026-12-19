import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSession } from "@/hooks/useSession";
import { auth } from "@/services/auth.service";
export function useAuthForm(mode) {
  const { setUser } = useSession();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const register = mode === "register",
    forgot = mode === "forgot",
    patient = mode === "patient";
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      if (forgot) {
        await auth.requestPasswordReset(data);
        setDone(true);
      } else if (register) {
        await auth.register(data);
        setDone(true);
      } else {
        setUser(await auth.login(data, patient));
        navigate("/", { replace: true });
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return { error, busy, done, submit, register, forgot, patient };
}
