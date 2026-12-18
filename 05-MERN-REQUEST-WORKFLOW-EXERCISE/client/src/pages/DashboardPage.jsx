import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
export default function DashboardPage() {
  const { user, refresh } = useAuth();
  return <section className="panel"><h1>{user?.role === "ADMIN" ? "Admin Dashboard" : "Welcome to your Loan Dashboard"}</h1><p>Manage loan requests and track their progress.</p><dl className="profile"><dt>Name</dt><dd>{user?.name}</dd><dt>Email</dt><dd>{user?.email}</dd><dt>Age</dt><dd>{user?.age}</dd><dt>Role</dt><dd>{user?.role}</dd></dl><div className="actions"><Link className="button-link" to="/requests">View requests</Link><button className="secondary" onClick={refresh}>Reload profile</button></div></section>;
}
