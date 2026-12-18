import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { cancelRequest, decideRequest, discardRequest, getRequest, submitRequest, updateRequest } from "../api/requestApi";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import Message from "../components/Message";
import ConfirmInline from "../components/ConfirmInline";
import { validateRequest, errorMessage } from "../utils/validators";

export default function RequestDetailPage() {
  const { id } = useParams(); const { user } = useAuth(); const location = useLocation(); const navigate = useNavigate();
  const [item,setItem] = useState(null); const [loading,setLoading] = useState(true);
  const [error,setError] = useState(""); const [message,setMessage] = useState(location.state?.message || "");
  const [busy,setBusy] = useState(false); const [confirm,setConfirm] = useState("");
  const [editing,setEditing] = useState(false); const [remarks,setRemarks] = useState("");
  const [form,setForm] = useState({ loanType:"", amount:"", tenureMonths:"", purpose:"" });
  const load = async () => { setLoading(true); setError(""); try { const {data}=await getRequest(id); setItem(data.data); setForm({loanType:data.data.loanType,amount:data.data.amount,tenureMonths:data.data.tenureMonths,purpose:data.data.purpose}); } catch(e){setError(errorMessage(e));} finally{setLoading(false);} };
  useEffect(()=>{load();},[id]);
  const act = async (fn, successText) => { setBusy(true); setError(""); setMessage(""); try { const {data}=await fn(); setMessage(data.message || successText); setConfirm(""); setEditing(false); await load(); } catch(e) { setError(errorMessage(e)); if(e.response?.status===409) await load(); } finally {setBusy(false);} };
  const owner = user.role === "USER" && item?.user?._id === user._id;
  const isAdmin = user.role === "ADMIN";
  const saveEdit = async e => { e.preventDefault(); const issues=validateRequest(form); if(issues.length){setError(issues.join(". "));return;} await act(()=>updateRequest(id,{loanType:form.loanType,amount:Number(form.amount),tenureMonths:Number(form.tenureMonths),purpose:form.purpose}),"Draft updated successfully"); };
  const decide = status => {
    if(status==="REJECTED" && !remarks.trim()){setError("Remarks are required when rejecting a request");return;}
    setConfirm(status);
  };
  if(loading) return <p>Loading request…</p>;
  if(error && !item) return <section className="panel"><Message type="error">{error}</Message><Link to="/requests">Back to requests</Link></section>;
  if(!item) return null;
  return <section className="panel"><div className="page-heading"><h1>Loan request details</h1><StatusBadge status={item.status}/></div><Message>{message}</Message><Message type="error">{error}</Message>
    <dl className="details"><dt>Loan type</dt><dd>{item.loanType}</dd><dt>Amount</dt><dd>₹{Number(item.amount).toLocaleString("en-IN")}</dd><dt>Tenure</dt><dd>{item.tenureMonths} months</dd><dt>Purpose</dt><dd>{item.purpose}</dd><dt>Created</dt><dd>{new Date(item.createdAt).toLocaleString()}</dd><dt>Submitted</dt><dd>{item.submittedAt ? new Date(item.submittedAt).toLocaleString() : "—"}</dd><dt>Reviewed by</dt><dd>{item.reviewedBy?.name || "—"}</dd><dt>Reviewed at</dt><dd>{item.reviewedAt ? new Date(item.reviewedAt).toLocaleString() : "—"}</dd><dt>Remarks</dt><dd>{item.remarks || "—"}</dd></dl>
    {owner && item.status==="DRAFT" && <div className="action-area"><button className="secondary" onClick={()=>setEditing(!editing)}> {editing?"Stop editing":"Edit"} </button><button onClick={()=>setConfirm("SUBMIT")}>Submit</button><button className="danger" onClick={()=>setConfirm("DISCARD")}>Discard</button></div>}
    {owner && item.status==="PENDING" && <button className="danger" onClick={()=>setConfirm("CANCEL")}>Cancel request</button>}
    {isAdmin && item.status==="PENDING" && <div className="admin-actions"><label>Remarks (required for rejection)<textarea rows="3" maxLength="300" value={remarks} onChange={e=>setRemarks(e.target.value)} /></label><button onClick={()=>decide("APPROVED")}>Approve</button><button className="danger" onClick={()=>decide("REJECTED")}>Reject</button></div>}
    {editing && owner && item.status==="DRAFT" && <form className="edit-form" onSubmit={saveEdit}><h2>Edit draft</h2><label>Loan type<select name="loanType" value={form.loanType} onChange={e=>setForm({...form,loanType:e.target.value})}>{["HOME","PERSONAL","EDUCATION","VEHICLE"].map(x=><option key={x}>{x}</option>)}</select></label><label>Amount<input type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label><label>Tenure months<input type="number" value={form.tenureMonths} onChange={e=>setForm({...form,tenureMonths:e.target.value})}/></label><label>Purpose<textarea value={form.purpose} onChange={e=>setForm({...form,purpose:e.target.value})}/></label><button disabled={busy}>Save changes</button></form>}
    {confirm && <ConfirmInline busy={busy} prompt={confirm==="SUBMIT"?"After submitting you cannot edit. Continue?":confirm==="DISCARD"?"Discard this draft?":confirm==="CANCEL"?"Cancel this submitted request?":`Confirm ${confirm.toLowerCase()} this request?`} onCancel={()=>setConfirm("")} onConfirm={()=>{if(confirm==="SUBMIT")act(()=>submitRequest(id));else if(confirm==="DISCARD"){setBusy(true);discardRequest(id).then(({data})=>navigate("/requests",{state:{message:"Draft discarded."}})).catch(e=>setError(errorMessage(e))).finally(()=>setBusy(false));}else if(confirm==="CANCEL")act(()=>cancelRequest(id));else act(()=>decideRequest(id,{status:confirm,remarks}));}}/>}
    <p><Link to="/requests">← Back to requests</Link></p>
  </section>;
}
