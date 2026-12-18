export default function Message({ children, type = "info" }) {
  if (!children) return null;
  return <div className={`message ${type}`} role="status">{children}</div>;
}
