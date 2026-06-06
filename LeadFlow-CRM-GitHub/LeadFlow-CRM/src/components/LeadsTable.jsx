import Badge from "./Badge";

/**
 * LeadsTable component — renders the main data table.
 * Props:
 *   leads         → filtered array of lead objects to display
 *   onCycleStatus → callback to advance a lead's status
 *   onEdit        → callback to open edit modal for a lead
 *   onDelete      → callback to trigger delete confirm for a lead
 */
function LeadsTable({ leads, onCycleStatus, onEdit, onDelete }) {
  return (
    <div
      style={{
        background: "#0f172a",
        border: "1px solid #1e293b",
        borderRadius: 16,
        overflow: "hidden",
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #1e293b" }}>
            {["Name & Email", "Source", "Status", "Notes", "Date", "Actions"].map((h) => (
              <th
                key={h}
                style={{
                  padding: "14px 20px",
                  textAlign: "left",
                  color: "#475569",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
              >
                {h.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {leads.length === 0 && (
            <tr>
              <td
                colSpan={6}
                style={{ padding: 48, textAlign: "center", color: "#475569" }}
              >
                No leads found. Try adding one!
              </td>
            </tr>
          )}

          {leads.map((lead) => (
            <tr
              key={lead.id}
              className="lead-row"
              style={{ borderBottom: "1px solid #1e293b22" }}
            >
              {/* Name + Email */}
              <td style={{ padding: "16px 20px" }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{lead.name}</div>
                <div style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>
                  {lead.email}
                </div>
              </td>

              {/* Source */}
              <td style={{ padding: "16px 20px", color: "#94a3b8", fontSize: 13 }}>
                {lead.source}
              </td>

              {/* Status badge — click to advance */}
              <td style={{ padding: "16px 20px" }}>
                <Badge status={lead.status} onClick={() => onCycleStatus(lead)} />
              </td>

              {/* Notes */}
              <td style={{ padding: "16px 20px", color: "#94a3b8", fontSize: 13, maxWidth: 180 }}>
                <span
                  style={{
                    display: "block",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {lead.notes || "—"}
                </span>
              </td>

              {/* Date */}
              <td style={{ padding: "16px 20px", color: "#64748b", fontSize: 12 }}>
                {lead.createdAt}
              </td>

              {/* Edit / Delete actions */}
              <td style={{ padding: "16px 20px" }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="btn-action"
                    onClick={() => onEdit(lead)}
                    style={editBtnStyle}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-action"
                    onClick={() => onDelete(lead.id)}
                    style={deleteBtnStyle}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const editBtnStyle = {
  padding: "6px 14px",
  borderRadius: 7,
  border: "1px solid #334155",
  background: "#1e293b",
  color: "#94a3b8",
  cursor: "pointer",
  fontSize: 12,
};

const deleteBtnStyle = {
  padding: "6px 14px",
  borderRadius: 7,
  border: "1px solid #7f1d1d55",
  background: "#450a0a33",
  color: "#f87171",
  cursor: "pointer",
  fontSize: 12,
};

export default LeadsTable;
