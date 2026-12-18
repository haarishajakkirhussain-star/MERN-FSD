import { Link } from "react-router";
export function NotAllowedPage(){return <section className="panel"><h1>Not allowed</h1><p>You do not have permission to view this page.</p><Link to="/dashboard">Return to dashboard</Link></section>}
export function NotFoundPage(){return <section className="panel"><h1>Page not found</h1><Link to="/">Return home</Link></section>}
