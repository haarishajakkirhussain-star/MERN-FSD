import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { registerApi } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import Message from "../components/Message";
import { errorMessage } from "../utils/validators";

export function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const { login, notice } = useAuth(); const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setBusy(true); setError(""); try { await login(form); navigate("/dashboard"); } catch(err) { setError(errorMessage(err)); } finally { setBusy(false); } };
  return <section className="panel narrow"><h1>Login</h1><Message>{notice}</Message><Message type="error">{error}</Message><form onSubmit={submit}><label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label><label>Password<input name="password" type="password" value={form.password} onChange={change} required /></label><button disabled={busy}>{busy ? "Signing in…" : "Login"}</button></form><p>New user? <Link to="/register">Create an account</Link></p></section>;
}

export function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", age: "" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setBusy(true); setError(""); try { await registerApi({ ...form, age: Number(form.age) }); navigate("/login", { state: { message: "User registered successfully. Please log in." } }); } catch(err) { setError(errorMessage(err)); } finally { setBusy(false); } };
  return <section className="panel narrow"><h1>Create account</h1><Message type="error">{error}</Message><form onSubmit={submit}><label>Name<input name="name" value={form.name} onChange={change} required minLength="2" /></label><label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label><label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength="8" /></label><small>Use uppercase, lowercase and a special character.</small><label>Age<input name="age" type="number" min="18" value={form.age} onChange={change} required /></label><button disabled={busy}>{busy ? "Creating…" : "Register"}</button></form><p>Already registered? <Link to="/login">Login</Link></p></section>;
}
