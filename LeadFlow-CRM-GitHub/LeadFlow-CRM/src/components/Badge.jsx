import { STATUS_COLORS } from "../constants";

/**
 * Badge component — shows a colored pill for each lead status.
 * Clicking it advances the status (handled by the parent via onClick prop).
 */
function Badge({ status, onClick }) {
  const c = STATUS_COLORS[status];

  return (
    <button
      onClick={onClick}
      title="Click to advance status"
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 0,
      }}
    >
      <span
        style={{
          background: c.bg,
          color: c.text,
          padding: "3px 10px",
          borderRadius: 999,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1,
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          border: `1px solid ${c.dot}44`,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: c.dot,
            display: "inline-block",
          }}
        />
        {status.toUpperCase()}
      </span>
    </button>
  );
}

export default Badge;
