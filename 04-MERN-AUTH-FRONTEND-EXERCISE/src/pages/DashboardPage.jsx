import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/validators";

export default function DashboardPage() {
  const { user, logout, reloadProfile } = useAuth();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const role = String(user?.role || "USER").toUpperCase();

  async function handleReload() {
    setMessage("");
    setLoading(true);
    try {
      await reloadProfile();
      setMessage("Profile reloaded successfully.");
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="dashboard-card">
      <div className="dashboard-top">
        <div>
          <p className="eyebrow">AUTHENTICATED USER</p>
          <h1>{role === "ADMIN" ? "Admin Dashboard" : "Customer Dashboard"}</h1>
          <p className="muted">Your profile details from the backend.</p>
        </div>
        <span className="role-pill">{role}</span>
      </div>
      {message && <p className="alert info" role="status">{message}</p>}
      <div className="profile-list">
        <div><span>Name</span><strong>{user?.name || "—"}</strong></div>
        <div><span>Email</span><strong>{user?.email || "—"}</strong></div>
        <div><span>Age</span><strong>{user?.age ?? "—"}</strong></div>
        <div><span>Role</span><strong>{role}</strong></div>
      </div>
      <div className="button-row">
        <button type="button" className="secondary" onClick={handleReload} disabled={loading}>
          {loading ? "Please wait..." : "Reload profile"}
        </button>
        <button type="button" className="danger" onClick={logout}>Logout</button>
      </div>
    </section>
  );
}