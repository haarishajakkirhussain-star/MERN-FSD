import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <section className="auth-card">
      <h1>Page not found</h1>
      <p className="muted">The page you requested does not exist.</p>
      <Link className="button-link" to="/">Go to home</Link>
    </section>
  );
}