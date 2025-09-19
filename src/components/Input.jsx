export default function Input({ label, type = "text", ...props }) {
    return (
      <label className="input-group">
        {label && <span className="input-label">{label}</span>}
        {type === "textarea" ? (
          <textarea className="input" {...props} />
        ) : (
          <input type={type} className="input" {...props} />
        )}
      </label>
    );
  }
  