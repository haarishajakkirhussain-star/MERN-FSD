export default function ConfirmInline({ prompt, onConfirm, onCancel, busy }) {
  return <div className="confirm"><span>{prompt}</span><button disabled={busy} onClick={onConfirm}>Yes, confirm</button><button className="secondary" disabled={busy} onClick={onCancel}>No</button></div>;
}
