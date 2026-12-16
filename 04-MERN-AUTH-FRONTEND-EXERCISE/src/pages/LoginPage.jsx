import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage, validateLogin } from "../utils/validators";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, sessionMessage, setSessionMessage } = useAuth();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setValues((old) => ({ ...old, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");
    const validation = validateLogin(values);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    setSubmitting(true);
    try {
      await login({ email: values.email.trim(), password: values.password });
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setServerError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  const note = location.state?.message || sessionMessage;

  return (
    <section className="auth-card">
      <h1>Login</h1>
      <p className="muted">Sign in to your T.I.M.E Loan System account.</p>
      {note && <p className="alert success">{note}</p>}
      {serverError && <p className="alert error" role="alert">{serverError}</p>}
      <form onSubmit={handleSubmit} noValidate>
        <label>Email
          <input name="email" type="email" value={values.email} onChange={updateField} autoComplete="email" />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>
        <label>Password
          <input name="password" type="password" value={values.password} onChange={updateField} autoComplete="current-password" />
          {errors.password && <small className="field-error">{errors.password}</small>}
        </label>
        <button type="submit" disabled={submitting}>{submitting ? "Please wait..." : "Login"}</button>
      </form>
      <p className="switch-link">New user? <Link to="/register">Register</Link></p>
    </section>
  );
}