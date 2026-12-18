import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { getAllRequests, getMyRequests } from "../api/requestApi";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import Message from "../components/Message";
import { errorMessage } from "../utils/validators";
export default function RequestsPage() {
  const { user } = useAuth(); const location = useLocation();
  const [items, setItems] = useState([]); const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const load = async () => { setLoading(true); setError(""); try { const { data } = user.role === "ADMIN" ? await getAllRequests() : await getMyRequests(); setItems(data.data || []); } catch(e) { setError(errorMessage(e)); } finally { setLoading(false); } };
  useEffect(() => { load(); }, [user.role]);
  const statuses = user.role === "ADMIN" ? ["ALL","PENDING","APPROVED","REJECTED","CANCELLED"] : ["ALL","DRAFT","PENDING","APPROVED","REJECTED","CANCELLED"];
  const shown = useMemo(() => filter === "ALL" ? items : items.filter(x => x.status === filter), [items, filter]);
  return <section className="panel"><div className="page-heading"><h1>{user.role === "ADMIN" ? "All requests" : "My requests"}</h1>{user.role === "USER" && <Link className="button-link" to="/requests/new">New request</Link>}</div><Message>{location.state?.message}</Message><Message type="error">{error}</Message><div className="toolbar"><label>Filter status <select value={filter} onChange={e => setFilter(e.target.value)}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label><button className="secondary" onClick={load}>Reload</button></div>{loading ? <p>Loading requests…</p> : shown.length === 0 ? <p>No requests yet.</p> : <div className="table-wrap"><table><thead><tr><th>Loan type</th><th>Amount</th><th>Tenure</th><th>Status</th>{user.role === "ADMIN" && <th>Requester</th>}<th>Created</th></tr></thead><tbody>{shown.map(r => <tr key={r._id}><td><Link to={`/requests/${r._id}`}>{r.loanType}</Link></td><td>₹{Number(r.amount).toLocaleString("en-IN")}</td><td>{r.tenureMonths} months</td><td><StatusBadge status={r.status} /></td>{user.role === "ADMIN" && <td>{r.user?.name}<br/><small>{r.user?.email}</small></td>}<td>{new Date(r.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}</section>;
}
