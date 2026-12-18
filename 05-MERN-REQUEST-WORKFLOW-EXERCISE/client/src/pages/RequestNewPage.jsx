import { useState } from "react";
import { useNavigate } from "react-router";
import { createRequest } from "../api/requestApi";
import Message from "../components/Message";
import { validateRequest, errorMessage } from "../utils/validators";
const initial = { loanType: "EDUCATION", amount: "", tenureMonths: "12", purpose: "" };
export default function RequestNewPage() {
  const [form, setForm] = useState(initial); const [errors, setErrors] = useState([]);
  const [serverError, setServerError] = useState(""); const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); const issues = validateRequest(form); setErrors(issues); setServerError(""); if (issues.length) return; setBusy(true); try { const { data } = await createRequest({ ...form, amount: Number(form.amount), tenureMonths: Number(form.tenureMonths) }); navigate(`/requests/${data.data._id}`, { state: { message: "Draft saved. Submit it when you are ready." } }); } catch(err) { setServerError(errorMessage(err)); if (err.response?.data?.errors) setErrors(err.response.data.errors); } finally { setBusy(false); } };
  return <section className="panel narrow"><h1>New loan request</h1><Message type="error">{serverError}</Message>{errors.map((x,i)=><Message key={i} type="error">{x}</Message>)}<form onSubmit={submit}><label>Loan type<select name="loanType" value={form.loanType} onChange={change}>{["HOME","PERSONAL","EDUCATION","VEHICLE"].map(x=><option key={x}>{x}</option>)}</select></label><label>Amount (₹)<input name="amount" type="number" value={form.amount} onChange={change} min="10000" max="10000000" required /></label><label>Tenure (months)<input name="tenureMonths" type="number" value={form.tenureMonths} onChange={change} min="6" max="360" required /></label><label>Purpose<textarea name="purpose" value={form.purpose} onChange={change} minLength="10" maxLength="200" rows="4" required /></label><button disabled={busy}>{busy ? "Saving…" : "Save as draft"}</button></form></section>;
}
