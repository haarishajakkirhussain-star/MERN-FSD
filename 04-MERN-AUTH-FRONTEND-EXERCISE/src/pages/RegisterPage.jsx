import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { registerUser } from "../api/authApi";
import { getBackendErrors, getErrorMessage, validateRegister } from "../utils/validators";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "", age: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setValues((old) => ({ ...old, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");
    const validation = validateRegister(values);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    setSubmitting(true);
    try {
      await registerUser({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        age: Number(values.age)
      });
      navigate("/login", {
        replace: true,
        state: { message: "Registration successful. Please log in." }
      });
    } catch (error) {
      const details = getBackendErrors(error);
      setServerError([getErrorMessage(error), ...details].join("\n"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-card">
      <h1>Create account</h1>
      <p className="muted">Register for the T.I.M.E Loan System.</p>
      {serverError && <p className="alert error" role="alert">{serverError}</p>}
      <form onSubmit={handleSubmit} noValidate>
        <label>Full name
          <input name="name" value={values.name} onChange={updateField} autoComplete="name" />
          {errors.name && <small className="field-error">{errors.name}</small>}
        </label>
        <label>Email
          <input name="email" type="email" value={values.email} onChange={updateField} autoComplete="email" />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>
        <label>Password
          <input name="password" type="password" value={values.password} onChange={updateField} autoComplete="new-password" />
          {errors.password && <small className="field-error">{errors.password}</small>}
        </label>
        <label>Age
          <input name="age" type="number" min="18" step="1" value={values.age} onChange={updateField} />
          {errors.age && <small className="field-error">{errors.age}</small>}
        </label>
        <button type="submit" disabled={submitting}>{submitting ? "Please wait..." : "Register"}</button>
      </form>
      <p className="switch-link">Already registered? <Link to="/login">Login</Link></p>
    </section>
  );
}