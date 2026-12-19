import { Outlet } from "react-router-dom";
import { Brand } from "@/components/atoms";
export default function AuthLayout({ mode }) {
  const employee = mode === "employee",
    patient = ["patient", "register"].includes(mode);
  return (
    <div className="auth">
      <aside>
        <Brand />
        <div className="intro">
          <strong>
            {employee
              ? "Hospital employee workspace"
              : patient
                ? "Patient portal"
                : "Secure hospital access"}
          </strong>
          <p>
            {employee
              ? "Use your hospital account to access the tools assigned to your role."
              : patient
                ? "Use your personal account to access your portal."
                : "Authorized users only"}
          </p>
        </div>
        <footer>
          {employee && (
            <div>
              <b>Using a shared workstation?</b>Sign out when your shift ends.
            </div>
          )}
          Authorized access only
        </footer>
      </aside>
      <main id="main">
        <section>
          <Outlet />
        </section>
      </main>
    </div>
  );
}
