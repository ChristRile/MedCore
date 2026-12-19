import { useAuthForm } from "./useAuthForm";
import { Link } from "react-router-dom";
import { UserRound, LockKeyhole, Mail, Stethoscope } from "lucide-react";
import { Field } from "@/components/molecules";
import { Heading, Icon } from "@/components/atoms";
import Form from "@/components/organisms/Form";
import { useSession } from "@/hooks/useSession";

const TITLES = {
  employee: "Sign in",
  patient: "Patient sign in",
  register: "Create patient account",
  forgot: "Forgot password",
  expired: "Session expired",
  unauthorized: "Access restricted",
};
export default function Auth({ mode }) {
  const { user } = useSession();
  const { error, busy, done, submit, register, forgot, patient } =
    useAuthForm(mode);
  if (done)
    return (
      <>
        <Heading>{forgot ? "Check your email" : "Account created"}</Heading>
        <p role="status">
          {forgot
            ? "If the address matches an account, you’ll receive a password reset link."
            : "You can now sign in to the patient portal."}
        </p>
        <Link to={register ? "/patient" : "/login"}>Return to sign in</Link>
      </>
    );
  if (["expired", "unauthorized"].includes(mode))
    return (
      <>
        <Heading>{TITLES[mode]}</Heading>
        <p>
          {user
            ? "Your account is not permitted to open this resource."
            : "For your security, you were signed out."}
        </p>
        <div className={user ? "notice restricted" : "notice"}>
          <b>{user ? "Insufficient permissions" : "Your session has ended"}</b>
          {user
            ? "Contact an administrator if you believe this is an error."
            : "Sign in again to continue. Unsaved changes may be lost."}
        </div>
        <Link to="/">{user ? "Return to workspace" : "Sign in again"}</Link>
      </>
    );
  return (
    <>
      <Heading>{TITLES[mode]}</Heading>
      <p>
        {forgot
          ? "Enter your account email to request a reset link."
          : register
            ? "Choose a username and password for your portal."
            : patient
              ? "Access your patient portal."
              : "Enter your hospital-issued credentials."}
      </p>
      <Form
        onSubmit={submit}
        error={error}
        busy={busy}
        action={
          forgot ? "Send reset link" : register ? "Create account" : "Sign in"
        }
      >
        {!forgot && (
          <Field
            label="Username"
            name="username"
            autoComplete="username"
            placeholder="Enter your username"
            icon={UserRound}
          />
        )}
        {(register || forgot) && (
          <Field
            label="Email address"
            name="email"
            autoComplete="email"
            type="email"
            icon={Mail}
          />
        )}
        {!forgot && (
          <Field
            label="Password"
            name="password"
            type="password"
            autoComplete={register ? "new-password" : "current-password"}
            placeholder={
              register ? "At least 8 characters" : "Enter your password"
            }
            icon={LockKeyhole}
          />
        )}
        {!forgot && !register && (
          <Link className="forgot" to="/forgot">
            Forgot password?
          </Link>
        )}
      </Form>
      {patient && (
        <p>
          New patient? <Link to="/register">Create an account</Link>
        </p>
      )}
      <Link
        className="switch"
        to={register || mode === "employee" ? "/patient" : "/login"}
      >
        <Icon
          symbol={register || mode === "employee" ? UserRound : Stethoscope}
        />
        {register
          ? "Patient sign in"
          : mode === "employee"
            ? "Go to patient portal"
            : "Employee sign in"}
      </Link>
      {forgot && <Link to="/patient">Patient sign in</Link>}
    </>
  );
}
